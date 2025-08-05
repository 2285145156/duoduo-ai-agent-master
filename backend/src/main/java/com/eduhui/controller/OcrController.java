package com.eduhui.controller;

import com.eduhui.dto.OcrSolveRequest;
import com.eduhui.dto.OcrSolveResponse;
import com.eduhui.service.QwenVLService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;


@RestController
@RequestMapping("${api.path.ocr}")
@CrossOrigin(origins = "${cors.allowed-origins}")
public class OcrController {

    private static final Logger logger = LoggerFactory.getLogger(OcrController.class);

    @Autowired
    private QwenVLService qwenVLService;

    @Value("${app.base-url}")
    private String appBaseUrl;

    @Value("${file.upload-dir}")
    private String uploadDir;

    @Value("${file.base-path}")
    private String fileBasePath;

    @Value("${file.access-url-prefix}")
    private String fileAccessUrlPrefix;

    @PostMapping("${api.path.ocr.solve}")
    public ResponseEntity<OcrSolveResponse> solveQuestion(@ModelAttribute OcrSolveRequest request) {
        logger.info("收到OCR解答请求: subject={}, userId={}", request.getSubject(), request.getUserId());
        
        try {
            String imageUrl = request.getImageUrl();
            
            if (imageUrl != null && imageUrl.startsWith(fileBasePath)) {
                imageUrl = appBaseUrl + fileAccessUrlPrefix + imageUrl;
            }
            
            // 调用AI服务
            String aiResult = qwenVLService.analyzeImageWithQuestion(request.getImage(), request.getSubject());
            logger.info("AI服务返回结果: {}", aiResult);
            
            // 解析AI返回的结果
            OcrSolveResponse response = parseAiResponse(aiResult, request.getSubject(), imageUrl);
            
            logger.info("OCR解答完成，userId: {}", request.getUserId());
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("OCR解答失败: ", e);
            
            // 返回默认的错误响应
            OcrSolveResponse response = new OcrSolveResponse();
            response.setSuccess(false);
            response.setMessage("解答失败: " + e.getMessage());
            response.setSubject(request.getSubject());
            response.setImageUrl(request.getImageUrl());
            response.setQuestion("无法识别题目内容");
            response.setAnswer("无法生成答案");
            response.setExplanation("无法生成解析");
            
            return ResponseEntity.ok(response);
        }
    }

    private OcrSolveResponse parseAiResponse(String aiResult, String subject, String imageUrl) {
        OcrSolveResponse response = new OcrSolveResponse();
        response.setSuccess(true);
        response.setMessage("分析完成");
        response.setSubject(subject);
        response.setImageUrl(imageUrl);
        
        logger.info("开始解析AI响应，长度: {}", aiResult.length());
        
        // 🎯 简化的解析逻辑
        String question = "";
        String answer = "";
        String explanation = "";
        
        try {
            // 尝试从AI响应中提取内容
            if (aiResult.contains("\"question\":") && aiResult.contains("\"answer\":")) {
                // 提取question
                question = extractFieldValue(aiResult, "question");
                // 提取answer
                answer = extractFieldValue(aiResult, "answer");
                // 提取explanation
                explanation = extractFieldValue(aiResult, "explanation");
            } else {
                // 如果不是JSON格式，按行分析
                String[] lines = aiResult.split("\\n");
                StringBuilder questionBuilder = new StringBuilder();
                StringBuilder answerBuilder = new StringBuilder();
                StringBuilder explanationBuilder = new StringBuilder();
                
                boolean inExplanation = false;
                boolean foundAnswer = false;
                
                for (String line : lines) {
                    String trimmed = line.trim();
                    if (trimmed.isEmpty()) continue;
                    
                    // 检测解析部分
                    if (trimmed.contains("解析") || trimmed.contains("步骤") || trimmed.contains("思路")) {
                        inExplanation = true;
                        continue;
                    }
                    
                    // 检测答案部分
                    if (trimmed.matches(".*答案[:：].*[A-D].*") || trimmed.matches("^[A-D][、.].*")) {
                        if (!foundAnswer) {
                            answer = trimmed;
                            foundAnswer = true;
                        }
                        continue;
                    }
                    
                    // 收集内容
                    if (inExplanation) {
                        if (explanationBuilder.length() > 0) explanationBuilder.append("\n");
                        explanationBuilder.append(trimmed);
                    } else if (!foundAnswer && !trimmed.matches("^[A-D][、.].*")) {
                        if (questionBuilder.length() > 0) questionBuilder.append(" ");
                        questionBuilder.append(trimmed);
                    }
                }
                
                if (question.isEmpty()) question = questionBuilder.toString();
                if (answer.isEmpty()) answer = answerBuilder.toString();
                if (explanation.isEmpty()) explanation = explanationBuilder.toString();
            }
            
            // 🎯 清理和设置内容
            response.setQuestion(cleanQuestion(question));
            response.setAnswer(cleanAnswer(answer));
            response.setExplanation(cleanExplanation(explanation));
            
            logger.info("解析完成 - 题目: {}, 答案: {}, 解析: {}", 
                response.getQuestion().length() > 0 ? "已提取" : "未提取",
                response.getAnswer().length() > 0 ? "已提取" : "未提取",
                response.getExplanation().length() > 0 ? "已提取" : "未提取");
            
        } catch (Exception e) {
            logger.error("解析失败: {}", e.getMessage());
            response.setQuestion("解析失败");
            response.setAnswer("解析失败");
            response.setExplanation("解析失败：" + e.getMessage());
        }
        
        return response;
    }

    // 🎯 提取JSON字段值的辅助方法
    private String extractFieldValue(String jsonStr, String fieldName) {
        try {
            String pattern = "\"" + fieldName + "\"\\s*:\\s*\"([^\"]+)\"";
            java.util.regex.Pattern p = java.util.regex.Pattern.compile(pattern);
            java.util.regex.Matcher m = p.matcher(jsonStr);
            if (m.find()) {
                return m.group(1);
            }
        } catch (Exception e) {
            logger.warn("提取字段{}失败: {}", fieldName, e.getMessage());
        }
        return "";
    }

    // 🎯 清理题目内容
    private String cleanQuestion(String question) {
        if (question == null || question.isEmpty()) {
            return "无法识别题目内容";
        }
        
        // 移除选项部分
        String[] lines = question.split("\\n");
        StringBuilder result = new StringBuilder();
        
        for (String line : lines) {
            String trimmed = line.trim();
            // 跳过选项行
            if (trimmed.matches("^[A-D][、.].*")) {
                break;
            }
            if (!trimmed.isEmpty()) {
                if (result.length() > 0) result.append(" ");
                result.append(trimmed);
            }
        }
        
        String cleaned = result.toString().trim();
        
        // 移除末尾的选项标记
        cleaned = cleaned.replaceAll("\\s*（\\s*）\\s*$", "（）");
        
        return cleaned.isEmpty() ? "无法识别题目内容" : cleaned;
    }

    // 🎯 清理答案内容
    private String cleanAnswer(String answer) {
        if (answer == null || answer.isEmpty()) {
            return "请参考解析内容";
        }
        
        // 如果已经是正确格式
        if (answer.matches("^正确答案[:：]\\s*[A-D]$")) {
            return answer;
        }
        
        // 提取选项字母
        java.util.regex.Pattern pattern = java.util.regex.Pattern.compile("([A-D])");
        java.util.regex.Matcher matcher = pattern.matcher(answer);
        
        if (matcher.find()) {
            return "正确答案：" + matcher.group(1);
        }
        
        return answer.trim();
    }

    // 🎯 清理解析内容
    private String cleanExplanation(String explanation) {
        if (explanation == null || explanation.isEmpty()) {
            return "无法生成解析";
        }
        
        String cleaned = explanation.trim();
        
        // 移除markdown标记
        cleaned = cleaned.replaceAll("\\*\\*([^*]+)\\*\\*", "$1");
        
        // 处理换行符
        cleaned = cleaned.replaceAll("\\\\n", "\n");
        
        return cleaned.isEmpty() ? "无法生成解析" : cleaned;
    }
    
    private String extractJsonFromAiResponse(String aiResult) {
        try {
            // 寻找JSON开始和结束位置
            int jsonStart = aiResult.indexOf("{");
            int jsonEnd = aiResult.lastIndexOf("}");
            
            if (jsonStart != -1 && jsonEnd != -1 && jsonEnd > jsonStart) {
                return aiResult.substring(jsonStart, jsonEnd + 1);
            }
        } catch (Exception e) {
            logger.warn("提取JSON失败: {}", e.getMessage());
        }
        
        return null;
    }
    
    private OcrSolveResponse parseTextResponse(String aiResult, String subject, String imageUrl) {
        OcrSolveResponse response = new OcrSolveResponse();
        response.setSuccess(true);
        response.setMessage("分析完成");
        response.setSubject(subject);
        response.setImageUrl(imageUrl);
        
        logger.info("使用文本解析");
        
        try {
            // 简单的文本解析逻辑
            String[] lines = aiResult.split("\\n");
            StringBuilder questionBuilder = new StringBuilder();
            StringBuilder answerBuilder = new StringBuilder();
            StringBuilder explanationBuilder = new StringBuilder();
            
            boolean inQuestion = true;
            boolean inAnswer = false;
            boolean inExplanation = false;
            
            for (String line : lines) {
                String trimmed = line.trim();
                if (trimmed.isEmpty()) continue;
                
                // 检测选项开始
                if (trimmed.matches("^[A-D]、.*")) {
                    inQuestion = false;
                    continue;
                }
                
                // 检测解析开始
                if (trimmed.contains("解析") || trimmed.contains("步骤") || trimmed.contains("思路")) {
                    inQuestion = false;
                    inAnswer = false;
                    inExplanation = true;
                }
                
                // 分配内容
                if (inQuestion && !trimmed.matches(".*[解析答案].*")) {
                    if (questionBuilder.length() > 0) questionBuilder.append(" ");
                    questionBuilder.append(trimmed);
                } else if (inExplanation) {
                    if (explanationBuilder.length() > 0) explanationBuilder.append("\n");
                    explanationBuilder.append(trimmed);
                }
            }
            
            response.setQuestion(questionBuilder.toString().trim());
            response.setAnswer("请参考解析内容");
            response.setExplanation(explanationBuilder.toString().trim());
            
        } catch (Exception e) {
            logger.error("文本解析失败: {}", e.getMessage());
            response.setQuestion("无法识别题目内容");
            response.setAnswer("无法确定答案");
            response.setExplanation(aiResult);
        }
        
        return response;
    }
    
    private OcrSolveResponse parseAiResponseWithSmartTextAnalysis(String aiResult, String subject, String imageUrl) {
        OcrSolveResponse response = new OcrSolveResponse();
        response.setSuccess(true);
        response.setMessage("分析完成");
        response.setSubject(subject);
        response.setImageUrl(imageUrl);
        
        logger.info("使用智能文本解析");
        
        try {
            // 清理AI响应，移除markdown标记
            String cleanedResult = aiResult.replaceAll("```json|```", "").trim();
            
            // 分割内容
            String[] parts = cleanedResult.split("\\n");
            
            StringBuilder questionBuilder = new StringBuilder();
            StringBuilder answerBuilder = new StringBuilder();
            StringBuilder explanationBuilder = new StringBuilder();
            
            boolean foundOptions = false;
            boolean foundExplanation = false;
            String correctAnswer = "";
            
            for (int i = 0; i < parts.length; i++) {
                String line = parts[i].trim();
                
                if (line.isEmpty()) continue;
                
                // 检测选项开始
                if (line.matches("^[A-D]、.*")) {
                    foundOptions = true;
                    continue; // 跳过选项，不加入题目
                }
                
                // 检测解析开始的标志
                if (line.matches(".*[题目类型|解题思路|详细步骤|答案验证|知识点].*[:：].*") || 
                    line.matches("^[0-9]+[.、].*") ||
                    line.matches(".*[平均数|方差|计算|步骤|过程].*")) {
                    foundExplanation = true;
                }
                
                // 构建题目内容（在选项之前的内容）
                if (!foundOptions && !foundExplanation) {
                    if (questionBuilder.length() > 0) {
                        questionBuilder.append(" ");
                    }
                    questionBuilder.append(line);
                }
                
                // 构建解析内容（在解析标志之后的内容）
                if (foundExplanation) {
                    if (explanationBuilder.length() > 0) {
                        explanationBuilder.append("\n");
                    }
                    explanationBuilder.append(line);
                }
                
                // 提取正确答案（寻找验证或确认的语句）
                if (line.matches(".*选项\\s*[A-D]\\s*是正确的.*") || 
                    line.matches(".*因此\\s*[A-D].*") ||
                    line.matches(".*答案是\\s*[A-D].*")) {
                    java.util.regex.Pattern pattern = java.util.regex.Pattern.compile("[A-D]");
                    java.util.regex.Matcher matcher = pattern.matcher(line);
                    if (matcher.find()) {
                        correctAnswer = matcher.group();
                    }
                }
            }
            
            // 构建最终答案
            if (!correctAnswer.isEmpty()) {
                answerBuilder.append("正确答案：").append(correctAnswer);
            } else {
                // 如果没有找到明确的答案，尝试从内容中推断
                if (explanationBuilder.toString().contains("选项 A")) {
                    answerBuilder.append("正确答案：A");
                } else {
                    answerBuilder.append("请参考解析内容");
                }
            }
            
            // 处理结果
            String finalQuestion = questionBuilder.toString().trim();
            String finalAnswer = answerBuilder.toString().trim();
            String finalExplanation = explanationBuilder.toString().trim();
            
            // 如果题目为空，从完整内容中提取第一句
            if (finalQuestion.isEmpty()) {
                String[] sentences = cleanedResult.split("[。！？\\n]");
                for (String sentence : sentences) {
                    if (!sentence.trim().isEmpty() && 
                        !sentence.contains("解析") && 
                        !sentence.contains("步骤") && 
                        !sentence.contains("计算")) {
                        finalQuestion = sentence.trim();
                        break;
                    }
                }
            }
            
            // 确保解析不为空
            if (finalExplanation.isEmpty()) {
                // 提取包含解题过程的内容
                String[] lines = cleanedResult.split("\\n");
                StringBuilder fallbackExplanation = new StringBuilder();
                boolean inExplanation = false;
                
                for (String line : lines) {
                    if (line.contains("解题思路") || line.contains("详细步骤") || 
                        line.contains("平均数") || line.contains("方差") || 
                        line.matches("^[0-9]+[.、].*")) {
                        inExplanation = true;
                    }
                    
                    if (inExplanation && !line.trim().isEmpty()) {
                        fallbackExplanation.append(line).append("\n");
                    }
                }
                
                finalExplanation = fallbackExplanation.toString().trim();
            }
            
            // 设置最终结果
            response.setQuestion(finalQuestion.isEmpty() ? "无法识别题目内容" : finalQuestion);
            response.setAnswer(finalAnswer.isEmpty() ? "无法确定答案" : finalAnswer);
            response.setExplanation(finalExplanation.isEmpty() ? "无法生成解析" : finalExplanation);
            
            logger.info("智能文本解析完成 - 题目: {}, 答案: {}, 解析: {}", 
                finalQuestion.isEmpty() ? "未识别" : "已识别",
                finalAnswer.isEmpty() ? "未确定" : "已确定",
                finalExplanation.isEmpty() ? "未生成" : "已生成");
            
        } catch (Exception e) {
            logger.error("智能文本解析失败: {}", e.getMessage());
            
            // 最后的备用方案
            response.setQuestion("识别到的数学题目");
            response.setAnswer("请查看解析内容");
            response.setExplanation(aiResult);
        }
        
        return response;
    }
    
    private String extractContent(String line) {
        // 清理行内容，移除JSON标记和多余的符号
        String content = line.trim();
        
        // 移除JSON格式的标记
        content = content.replaceAll("^\"[^\"]*\"\\s*:\\s*\"?", "");
        content = content.replaceAll("\"?[,}]*$", "");
        
        // 移除常见的标记
        content = content.replaceAll("^[题目答案解析][:：]\\s*", "");
        content = content.replaceAll("^[0-9]+[.、]\\s*", "");
        
        return content.trim();
    }
    
    private OcrSolveResponse parseAiResponseFallback(String aiResult, String subject, String imageUrl) {
        OcrSolveResponse response = new OcrSolveResponse();
        response.setSuccess(true);
        response.setMessage("分析完成");
        response.setSubject(subject);
        response.setImageUrl(imageUrl);
        
        logger.info("使用备用解析方法");
        
        try {
            // 尝试基于关键词提取信息
            String[] lines = aiResult.split("\\n");
            StringBuilder questionBuilder = new StringBuilder();
            StringBuilder answerBuilder = new StringBuilder();
            StringBuilder explanationBuilder = new StringBuilder();
            
            String currentSection = "question";
            
            for (String line : lines) {
                String trimmedLine = line.trim();
                
                if (trimmedLine.contains("\"question\"") || trimmedLine.contains("题目")) {
                    currentSection = "question";
                    // 提取题目内容
                    if (trimmedLine.contains(":")) {
                        String content = trimmedLine.substring(trimmedLine.indexOf(":") + 1).trim();
                        content = content.replaceAll("^\"|\"$|,?$", "").trim();
                        if (!content.isEmpty()) {
                            questionBuilder.append(content);
                        }
                    }
                } else if (trimmedLine.contains("\"answer\"") || trimmedLine.contains("答案")) {
                    currentSection = "answer";
                    // 提取答案内容
                    if (trimmedLine.contains(":")) {
                        String content = trimmedLine.substring(trimmedLine.indexOf(":") + 1).trim();
                        content = content.replaceAll("^\"|\"$|,?$", "").trim();
                        if (!content.isEmpty()) {
                            answerBuilder.append(content);
                        }
                    }
                } else if (trimmedLine.contains("\"explanation\"") || trimmedLine.contains("解析")) {
                    currentSection = "explanation";
                    // 提取解析内容
                    if (trimmedLine.contains(":")) {
                        String content = trimmedLine.substring(trimmedLine.indexOf(":") + 1).trim();
                        content = content.replaceAll("^\"|\"$|,?$", "").trim();
                        if (!content.isEmpty()) {
                            explanationBuilder.append(content);
                        }
                    }
                } else if (!trimmedLine.isEmpty() && !trimmedLine.matches("^[{}\\[\\]]*$")) {
                    // 继续当前段落的内容
                    String content = trimmedLine.replaceAll("^\"|\"$|,?$", "").trim();
                    if (!content.isEmpty()) {
                        switch (currentSection) {
                            case "question":
                                if (questionBuilder.length() > 0) questionBuilder.append(" ");
                                questionBuilder.append(content);
                                break;
                            case "answer":
                                if (answerBuilder.length() > 0) answerBuilder.append(" ");
                                answerBuilder.append(content);
                                break;
                            case "explanation":
                                if (explanationBuilder.length() > 0) explanationBuilder.append(" ");
                                explanationBuilder.append(content);
                                break;
                        }
                    }
                }
            }
            
            // 设置解析结果
            response.setQuestion(questionBuilder.length() > 0 ? questionBuilder.toString() : "无法识别题目内容");
            response.setAnswer(answerBuilder.length() > 0 ? answerBuilder.toString() : "无法生成答案");
            response.setExplanation(explanationBuilder.length() > 0 ? explanationBuilder.toString() : "无法生成解析");
            
            logger.info("备用解析完成 - 题目长度: {}, 答案长度: {}, 解析长度: {}", 
                questionBuilder.length(), answerBuilder.length(), explanationBuilder.length());
            
        } catch (Exception e) {
            logger.error("备用解析也失败: {}", e.getMessage());
            
            // 最后的备用方案：返回原始内容
            response.setQuestion("识别到的内容");
            response.setAnswer(aiResult.length() > 200 ? aiResult.substring(0, 200) + "..." : aiResult);
            response.setExplanation("请参考上面的答案内容");
        }
        
        return response;
    }

    @PostMapping("${api.path.ocr.upload}")
    public ResponseEntity<String> uploadImage(@RequestParam("file") MultipartFile file) {
        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body("文件不能为空");
        }

        try {
            // 创建上传目录
            Path uploadPath = Paths.get(uploadDir);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            // 生成唯一文件名
            String originalFilename = file.getOriginalFilename();
            String extension = originalFilename.substring(originalFilename.lastIndexOf("."));
            String filename = UUID.randomUUID().toString() + extension;

            // 保存文件
            Path filePath = uploadPath.resolve(filename);
            Files.copy(file.getInputStream(), filePath);

            // 返回访问路径
            String accessPath = fileBasePath + filename;
            logger.info("文件上传成功: {}", accessPath);
            
            return ResponseEntity.ok(accessPath);
        } catch (IOException e) {
            logger.error("文件上传失败: ", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("文件上传失败: " + e.getMessage());
        }
    }

    @GetMapping("${api.path.ocr.images}")
    public ResponseEntity<Resource> getImage(@PathVariable String filename) {
        try {
            Path imagePath = Paths.get(uploadDir + filename);
            Resource resource = new UrlResource(imagePath.toUri());

            if (resource.exists() && resource.isReadable()) {
                return ResponseEntity.ok()
                        .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + filename + "\"")
                        .contentType(MediaType.IMAGE_JPEG)
                        .body(resource);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            logger.error("获取图片失败: ", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
} 