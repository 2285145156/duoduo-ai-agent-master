package com.eduhui.controller;

import com.eduhui.dto.ErrorQuestionRankDto;
import com.eduhui.repository.ErrorQuestionRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("${api.path.leaderboard}")
@CrossOrigin(origins = "${cors.allowed-origins}")
public class LeaderboardController {

    private static final Logger logger = LoggerFactory.getLogger(LeaderboardController.class);

    @Autowired
    private ErrorQuestionRepository errorQuestionRepository;

    // 支持的学科列表 - 硬编码避免编码问题
    private static final List<String> SUPPORTED_SUBJECTS = Arrays.asList(
        "全部", "数学", "语文", "英语", "物理", "化学", "生物", "道德与法治", "历史", "其他"
    );

    /**
     * 获取错题排行榜数据 - 统计相同错题的出现次数
     */
    @GetMapping(value = "${api.path.leaderboard.ranking}", produces = "application/json;charset=UTF-8")
    public ResponseEntity<?> getErrorQuestionRanking(
            @RequestParam(defaultValue = "全部") String subject,
            @RequestParam(defaultValue = "20") int limit) {
        
        logger.info("📊 获取错题排行榜: subject={}, limit={}", subject, limit);
        
        try {
            List<Object[]> rawData;
            
            // 根据科目筛选
            if ("全部".equals(subject)) {
                rawData = errorQuestionRepository.findErrorQuestionRanking();
            } else {
                rawData = errorQuestionRepository.findErrorQuestionRankingBySubject(subject);
            }
            
            logger.info("📋 查询到原始数据: {} 条", rawData.size());
            
            // 转换为DTO并设置排名
            List<ErrorQuestionRankDto> rankingData = new ArrayList<>();
            int rank = 1;
            
            for (Object[] row : rawData) {
                if (rank > limit) break; // 只取前limit条
                
                String question = (String) row[0];
                String subjectName = (String) row[1];
                String answer = (String) row[2];
                String explanation = (String) row[3];
                String imageUrl = (String) row[4];
                // 删除 String difficulty = (String) row[5];
                Long errorCount = (Long) row[5]; // 索引从6改为5
                
                // 过滤掉出现次数为0的记录
                if (errorCount == null || errorCount <= 0) {
                    continue;
                }
                
                ErrorQuestionRankDto dto = new ErrorQuestionRankDto(
                    rank, question, subjectName, answer, explanation, 
                    imageUrl, errorCount // 删除difficulty参数
                );
                
                // 获取该题目的出错学生列表（仅用于统计，不返回具体用户信息）
                List<Object[]> studentData = errorQuestionRepository.findStudentsByQuestion(question, subjectName);
                List<String> anonymousStudents = studentData.stream()
                    .limit(5) // 最多显示5个
                    .map(data -> "学生" + data[0].toString().substring(Math.max(0, data[0].toString().length() - 4)))
                    .collect(Collectors.toList());
                
                dto.setStudents(anonymousStudents);
                rankingData.add(dto);
                rank++;
            }
            
            logger.info("✅ 错题排行榜数据处理完成，共{}道题目", rankingData.size());
            
            // 构建响应数据
            Map<String, Object> response = new HashMap<>();
            response.put("ranking", rankingData);
            response.put("totalQuestions", rankingData.size());
            response.put("subject", subject);
            response.put("limit", limit);
            response.put("timestamp", new Date());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("❌ 获取错题排行榜失败", e);
            return ResponseEntity.internalServerError()
                    .body("获取错题排行榜失败: " + e.getMessage());
        }
    }
    
    /**
     * 获取错题详情 - 包括具体的出错统计
     */
    @GetMapping(value = "/question-detail", produces = "application/json;charset=UTF-8")
    public ResponseEntity<?> getQuestionDetail(
            @RequestParam String question,
            @RequestParam String subject) {
        
        logger.info("📝 获取错题详情: question={}, subject={}", 
            question.substring(0, Math.min(50, question.length())), subject);
        
        try {
            // 获取该题目的出错学生列表
            List<Object[]> studentData = errorQuestionRepository.findStudentsByQuestion(question, subject);
            
            Map<String, Object> detail = new HashMap<>();
            detail.put("question", question);
            detail.put("subject", subject);
            detail.put("totalErrors", studentData.size());
            detail.put("errorStudents", studentData.stream()
                .map(data -> {
                    Map<String, Object> student = new HashMap<>();
                    student.put("studentId", "学生" + data[0].toString().substring(Math.max(0, data[0].toString().length() - 4)));
                    student.put("errorDate", data[1]);
                    return student;
                })
                .collect(Collectors.toList()));
            
            return ResponseEntity.ok(detail);
            
        } catch (Exception e) {
            logger.error("❌ 获取错题详情失败", e);
            return ResponseEntity.internalServerError()
                    .body("获取错题详情失败: " + e.getMessage());
        }
    }
    
    /**
     * 获取支持的学科列表
     */
    @GetMapping(value = "/subjects", produces = "application/json;charset=UTF-8")
    public ResponseEntity<?> getSupportedSubjects() {
        try {
            logger.info("🔍 获取学科列表");
            
            Map<String, Object> response = new HashMap<>();
            response.put("subjects", SUPPORTED_SUBJECTS);
            
            logger.info("✅ 学科列表: {}", SUPPORTED_SUBJECTS);
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("❌ 获取学科列表失败", e);
            return ResponseEntity.internalServerError()
                    .body("获取学科列表失败: " + e.getMessage());
        }
    }
}