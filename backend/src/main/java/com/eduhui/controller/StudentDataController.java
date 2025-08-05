package com.eduhui.controller;

import com.eduhui.dto.StudentDataRequest;
import com.eduhui.dto.StudentDataResponse;
import com.eduhui.entity.*;
import com.eduhui.service.*;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;


@RestController
@RequestMapping("${api.path.student-data}")
@CrossOrigin(origins = "${cors.allowed-origins}")
public class StudentDataController {

    private static final Logger logger = LoggerFactory.getLogger(StudentDataController.class);
    
    @Autowired
    private ObjectMapper objectMapper;
    
    @Autowired
    private StudyRecordService studyRecordService;
    
    @Autowired
    private ErrorQuestionService errorQuestionService;
    
    @Autowired
    private StudyPlanService studyPlanService;
    
    @Autowired
    private UserSettingsService userSettingsService;
    
    @Autowired
    private ScoreService scoreService;

    /**
     * 获取用户统计数据（基于学习记录实时计算）
     */
    @GetMapping("/user-stats")
    public ResponseEntity<?> getUserStats(@RequestParam String studentId) {
        logger.info("📊 获取用户统计数据: studentId={}", studentId);
        
        try {
            // 获取学习记录统计
            StudyRecordService.StudyRecordStats studyStats = studyRecordService.getStudyStats(studentId);
            
            // 获取错题统计
            ErrorQuestionService.ErrorQuestionStats errorStats = errorQuestionService.getErrorQuestionStats(studentId);
            
            // 构建响应数据
            Map<String, Object> userStats = new HashMap<>();
            userStats.put("studentId", studentId);
            
            // 学习记录相关统计
            userStats.put("totalQuestions", studyStats.getTotalQuestions());
            userStats.put("correctAnswers", studyStats.getCorrectAnswers());
            userStats.put("studyDays", studyStats.getStudyDays()); // 学习天数（有学习记录的天数）
            userStats.put("accuracy", studyStats.getAccuracy());
            
            // 错题相关统计
            userStats.put("totalErrors", errorStats.getTotalErrors());
            userStats.put("masteredErrors", errorStats.getMasteredErrors());
            userStats.put("unmasteredErrors", errorStats.getUnmasteredErrors());
            userStats.put("masteryRate", errorStats.getMasteryRate());
            
            // 计算积分和等级
            int totalScore = scoreService.calculateUserScore(
                studyStats.getTotalQuestions(), 
                studyStats.getAccuracy().intValue(), 
                studyStats.getStudyDays()
            );
            String gradeLevel = scoreService.getGradeLevel(totalScore);
            userStats.put("totalScore", totalScore);
            userStats.put("gradeLevel", gradeLevel);
            
            userStats.put("timestamp", LocalDateTime.now());
            
            logger.info("✅ 用户统计数据获取成功: totalQuestions={}, accuracy={}, studyDays={}", 
                studyStats.getTotalQuestions(), studyStats.getAccuracy(), studyStats.getStudyDays());
            
            return ResponseEntity.ok(userStats);
            
        } catch (Exception e) {
            logger.error("❌ 获取用户统计数据失败: studentId={}, error={}", studentId, e.getMessage(), e);
            return ResponseEntity.internalServerError().body("获取用户统计数据失败: " + e.getMessage());
        }
    }

    /**
     * 保存学生数据到数据库
     */
    @PostMapping("/save")
    public ResponseEntity<?> saveStudentData(@RequestBody StudentDataRequest request) {
        logger.info("💾 收到保存请求: studentId={}, dataType={}, dataSize={}", 
            request.getStudentId(), request.getDataType(), request.getData().length());
        
        try {
            String result;
            switch (request.getDataType()) {
                case "studyRecords":
                    result = saveStudyRecords(request);
                    break;
                case "errorBank":
                    result = saveErrorQuestions(request);
                    break;
                case "studyPlans":
                    result = saveStudyPlans(request);
                    break;
                case "userSettings":
                    result = saveUserSettings(request);
                    break;
                default:
                    logger.warn("❌ 不支持的数据类型: {}", request.getDataType());
                    return ResponseEntity.badRequest().body("不支持的数据类型: " + request.getDataType());
            }
            
            logger.info("✅ 数据保存成功: {}", result);
            return ResponseEntity.ok(Map.of("message", result));
            
        } catch (Exception e) {
            logger.error("❌ 保存数据失败: studentId={}, dataType={}, error={}", 
                request.getStudentId(), request.getDataType(), e.getMessage(), e);
            return ResponseEntity.internalServerError().body("保存失败: " + e.getMessage());
        }
    }

    /**
     * 获取学生数据
     */
    @GetMapping("/get")
    public ResponseEntity<?> getStudentData(
            @RequestParam String studentId,
            @RequestParam String dataType) {
        
        logger.info("🔍 获取学生数据请求: studentId={}, dataType={}", studentId, dataType);
        
        try {
            String result;
            switch (dataType) {
                case "studyRecords":
                    result = getStudyRecordsData(studentId);
                    break;
                case "errorBank":
                    result = getErrorQuestionsData(studentId);
                    break;
                case "studyPlans":
                    result = getStudyPlansData(studentId);
                    break;
                case "userSettings":
                    result = getUserSettingsData(studentId);
                    break;
                default:
                    logger.warn("❌ 不支持的数据类型: {}", dataType);
                    return ResponseEntity.badRequest().body("不支持的数据类型: " + dataType);
            }
            
            StudentDataResponse response = new StudentDataResponse(studentId, dataType, result, LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            
            logger.info("✅ 学生数据获取成功: studentId={}, dataType={}, dataSize={}", 
                studentId, dataType, result.length());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("❌ 获取学生数据失败: studentId={}, dataType={}, error={}", 
                studentId, dataType, e.getMessage(), e);
            
            String emptyData = "[]";
            String currentTime = LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);
            StudentDataResponse errorResponse = new StudentDataResponse(studentId, dataType, emptyData, currentTime);
            
            return ResponseEntity.ok(errorResponse);
        }
    }

    /**
     * 删除单个学习计划
     */
    @DeleteMapping("/delete-plan/{planId}")
    public ResponseEntity<?> deleteStudyPlan(@PathVariable Long planId) {
        logger.info("🗑️ 删除学习计划请求: planId={}", planId);
        
        try {
            boolean result = studyPlanService.deleteStudyPlan(planId);
            
            if (result) {
                logger.info("✅ 学习计划删除成功: planId={}", planId);
                return ResponseEntity.ok(Map.of("message", "删除成功"));
            } else {
                logger.warn("⚠️ 学习计划删除失败: planId={}", planId);
                return ResponseEntity.badRequest().body("删除失败，计划不存在");
            }
            
        } catch (Exception e) {
            logger.error("❌ 删除学习计划失败: planId={}, error={}", planId, e.getMessage(), e);
            return ResponseEntity.internalServerError().body("删除失败: " + e.getMessage());
        }
    }

    // ==================== 数据获取方法 ====================
    
    /**
     * 获取学习记录数据
     */
    private String getStudyRecordsData(String studentId) {
        try {
            logger.info("🔍 获取学习记录: studentId={}", studentId);
            
            List<StudyRecord> records = studyRecordService.getStudyRecordsByStudentId(studentId);
            logger.info("📊 学习记录查询结果: records.size()={}", records != null ? records.size() : "null");
            
            if (records == null) {
                records = new ArrayList<>();
            }
            
            String json = objectMapper.writeValueAsString(records);
            logger.info("✅ 学习记录序列化成功，数据长度: {}", json.length());
            
            return json;
            
        } catch (Exception e) {
            logger.error("❌ 获取学习记录失败: studentId={}, error={}", studentId, e.getMessage(), e);
            return "[]";
        }
    }
    
    /**
     * 获取错题数据
     */
    private String getErrorQuestionsData(String studentId) {
        try {
            logger.info("🔍 获取错题数据: studentId={}", studentId);
            
            List<ErrorQuestion> questions = errorQuestionService.getErrorQuestionsByStudentId(studentId);
            logger.info("📊 错题查询结果: questions.size()={}", questions != null ? questions.size() : "null");
            
            if (questions == null) {
                questions = new ArrayList<>();
            }
            
            String json = objectMapper.writeValueAsString(questions);
            logger.info("✅ 错题数据序列化成功，数据长度: {}", json.length());
            
            return json;
            
        } catch (Exception e) {
            logger.error("❌ 获取错题数据失败: studentId={}, error={}", studentId, e.getMessage(), e);
            return "[]";
        }
    }
    
    /**
     * 获取学习计划数据
     */
    private String getStudyPlansData(String studentId) {
        try {
            logger.info("🔍 获取学习计划: studentId={}", studentId);
            
            List<StudyPlan> plans = studyPlanService.getStudyPlansByStudentId(studentId);
            logger.info("📊 学习计划查询结果: plans.size()={}", plans != null ? plans.size() : "null");
            
            if (plans == null) {
                plans = new ArrayList<>();
            }
            
            String json = objectMapper.writeValueAsString(plans);
            logger.info("✅ 学习计划序列化成功，数据长度: {}", json.length());
            
            return json;
            
        } catch (Exception e) {
            logger.error("❌ 获取学习计划失败: studentId={}, error={}", studentId, e.getMessage(), e);
            return "[]";
        }
    }
    
    /**
     * 获取用户设置数据
     */
    private String getUserSettingsData(String studentId) {
        try {
            logger.info("🔍 获取用户设置: studentId={}", studentId);
            
            Optional<UserSettings> settingsOpt = userSettingsService.getUserSettingsByStudentId(studentId);
            
            if (settingsOpt.isPresent()) {
                UserSettings settings = settingsOpt.get();
                String json = objectMapper.writeValueAsString(settings);
                logger.info("✅ 用户设置序列化成功，数据长度: {}", json.length());
                return json;
            } else {
                logger.info("📝 用户设置不存在，返回默认设置");
                return createDefaultUserSettingsJson(studentId);
            }
            
        } catch (Exception e) {
            logger.error("❌ 获取用户设置失败: studentId={}, error={}", studentId, e.getMessage(), e);
            return createDefaultUserSettingsJson(studentId);
        }
    }

    // ==================== 保存方法 ====================
    
    /**
     * 保存学习记录
     */
    private String saveStudyRecords(StudentDataRequest request) throws Exception {
        List<StudyRecord> records = objectMapper.readValue(request.getData(), new TypeReference<List<StudyRecord>>(){});
        
        // 设置学生ID
        records.forEach(record -> record.setStudentId(request.getStudentId()));
        
        List<StudyRecord> savedRecords = studyRecordService.saveStudyRecords(records);
        
        return "保存了 " + savedRecords.size() + " 条学习记录";
    }
    
    /**
     * 保存错题
     */
    private String saveErrorQuestions(StudentDataRequest request) throws Exception {
        try {
            logger.info("开始解析错题数据: studentId={}, dataLength={}", 
                request.getStudentId(), request.getData().length());
            
            // 验证请求数据
            if (request.getData() == null || request.getData().trim().isEmpty()) {
                throw new IllegalArgumentException("错题数据不能为空");
            }
            
            List<ErrorQuestion> newQuestions;
            try {
                newQuestions = objectMapper.readValue(request.getData(), new TypeReference<List<ErrorQuestion>>(){});
            } catch (Exception e) {
                logger.error("JSON解析失败: {}", e.getMessage());
                throw new RuntimeException("数据格式错误，无法解析错题数据: " + e.getMessage());
            }
            
            if (newQuestions == null || newQuestions.isEmpty()) {
                logger.warn("错题列表为空");
                return "没有错题需要保存";
            }
            
            logger.info("成功解析到 {} 道错题", newQuestions.size());
            
            // 数据预处理和验证
            LocalDateTime now = LocalDateTime.now();
            for (int i = 0; i < newQuestions.size(); i++) {
                ErrorQuestion question = newQuestions.get(i);
                
                // 清除ID以避免主键冲突
                question.setId(null);
                
                // 验证和设置必填字段
                if (question.getStudentId() == null || question.getStudentId().trim().isEmpty()) {
                    question.setStudentId(request.getStudentId());
                }
                
                if (question.getSubject() == null || question.getSubject().trim().isEmpty()) {
                    logger.error("第{}道错题缺少科目信息", i + 1);
                    throw new IllegalArgumentException("第" + (i + 1) + "道错题缺少科目信息");
                }
                
                if (question.getQuestion() == null || question.getQuestion().trim().isEmpty()) {
                    logger.error("第{}道错题缺少题目内容", i + 1);
                    throw new IllegalArgumentException("第" + (i + 1) + "道错题缺少题目内容");
                }
                
                // 设置时间字段
                if (question.getCreatedAt() == null) {
                    question.setCreatedAt(now);
                }
                question.setUpdatedAt(now);
                
                // 设置默认值
                if (question.getPracticeCount() == null) {
                    question.setPracticeCount(0);
                }
                if (question.getReviewCount() == null) {
                    question.setReviewCount(0);
                }
                if (question.getMastered() == null) {
                    question.setMastered(false);
                }
                
                logger.debug("处理第{}道错题: subject={}, question={}", 
                    i + 1, question.getSubject(), question.getQuestion().substring(0, Math.min(50, question.getQuestion().length())));
            }
            
            // 保存到数据库
            logger.info("开始保存错题到数据库...");
            List<ErrorQuestion> savedQuestions = errorQuestionService.addErrorQuestions(newQuestions);
            
            logger.info("✅ 错题保存成功: 保存了 {} 道错题", savedQuestions.size());
            return "成功保存 " + savedQuestions.size() + " 道错题";
            
        } catch (Exception e) {
            logger.error("❌ 保存错题失败: studentId={}, error={}", 
                request.getStudentId(), e.getMessage(), e);
            throw new RuntimeException("保存错题失败: " + e.getMessage(), e);
        }
    }
    
    /**
     * 保存学习计划
     */
    private String saveStudyPlans(StudentDataRequest request) throws Exception {
        List<StudyPlan> plans = objectMapper.readValue(request.getData(), new TypeReference<List<StudyPlan>>(){});
        
        // 设置学生ID
        plans.forEach(plan -> plan.setStudentId(request.getStudentId()));
        
        List<StudyPlan> savedPlans = studyPlanService.saveStudyPlans(plans);
        
        return "保存了 " + savedPlans.size() + " 个学习计划";
    }
    
    /**
     * 保存用户设置
     */
    private String saveUserSettings(StudentDataRequest request) throws Exception {
        UserSettings settings = objectMapper.readValue(request.getData(), UserSettings.class);
        
        // 设置学生ID
        settings.setStudentId(request.getStudentId());
        
        userSettingsService.saveUserSettings(settings);
        
        return "保存了用户设置";
    }

    // ==================== 辅助方法 ====================
    
    /**
     * 创建默认用户设置JSON
     */
    private String createDefaultUserSettingsJson(String studentId) {
        try {
            UserSettings defaultSettings = new UserSettings();
            defaultSettings.setStudentId(studentId);
            defaultSettings.setTheme("light");
            defaultSettings.setNotificationsEnabled(true);
            defaultSettings.setAutoSave(true);
            defaultSettings.setCreatedAt(LocalDateTime.now());
            defaultSettings.setUpdatedAt(LocalDateTime.now());
            
            return objectMapper.writeValueAsString(defaultSettings);
        } catch (Exception e) {
            logger.error("创建默认用户设置失败", e);
            return "{\"studentId\":\"" + studentId + "\",\"theme\":\"light\",\"notificationsEnabled\":true,\"autoSave\":true}";
        }
    }

    /**
     * 保存单个学习记录（支持自动添加错题到错题本）
     */
    @PostMapping("/save-single-record")
    public ResponseEntity<?> saveSingleStudyRecord(@RequestBody StudyRecord recordData) {
        logger.info("💾 收到单个学习记录保存请求: studentId={}, subject={}, result={}", 
            recordData.getStudentId(), recordData.getSubject(), recordData.getResult());
        
        try {
            // 🔥 关键修复：如果是错误答案，先检查是否为相似错题（95%相似度）
            if (Boolean.TRUE.equals(recordData.getAddedToErrorBank()) && 
                "错误".equals(recordData.getResult())) {
                
                try {
                    // 检查是否已存在相似的错题（只基于题目内容，95%相似度）
                    ErrorQuestion existingError = errorQuestionService.findSimilarErrorQuestion(
                        recordData.getStudentId(), 
                        recordData.getQuestion()
                    );
                    
                    if (existingError != null) {
                        // 🔥 相似错题：只更新错题次数，不保存新的学习记录
                        existingError.setPracticeCount(existingError.getPracticeCount() + 1);
                        existingError.setUpdatedAt(LocalDateTime.now());
                        existingError.setMastered(false);
                        
                        ErrorQuestion updatedError = errorQuestionService.addErrorQuestion(existingError);
                        logger.info("✅ 相似错题次数更新: errorId={}, newCount={}, similarity=95%+", 
                            updatedError.getId(), updatedError.getPracticeCount());
                        
                        return ResponseEntity.ok(Map.of(
                            "message", "相似错题次数已更新",
                            "errorQuestionId", updatedError.getId(),
                            "practiceCount", updatedError.getPracticeCount(),
                            "isRepeatError", true,
                            "similarityDetected", true
                        ));
                    }
                } catch (Exception e) {
                    logger.error("❌ 检查相似错题失败: {}", e.getMessage(), e);
                }
            }
            
            // 🔥 只有非相似错题才保存学习记录
            StudyRecord savedRecord = studyRecordService.saveStudyRecord(recordData);
            logger.info("✅ 学习记录保存成功: id={}", savedRecord.getId());
            
            // 如果是错误答案，添加新错题
            if (Boolean.TRUE.equals(recordData.getAddedToErrorBank()) && 
                "错误".equals(recordData.getResult())) {
                
                try {
                    ErrorQuestion errorQuestion = new ErrorQuestion();
                    errorQuestion.setStudentId(recordData.getStudentId());
                    errorQuestion.setSubject(recordData.getSubject());
                    errorQuestion.setQuestion(recordData.getQuestion());
                    errorQuestion.setAnswer(recordData.getAnswer());
                    errorQuestion.setExplanation(recordData.getExplanation());
                    errorQuestion.setImageUrl(recordData.getImageUrl());
                    errorQuestion.setDate(recordData.getDate());
                    errorQuestion.setMastered(false);
                    errorQuestion.setPracticeCount(1);
                    errorQuestion.setReviewCount(0);
                    
                    ErrorQuestion savedError = errorQuestionService.addErrorQuestion(errorQuestion);
                    logger.info("✅ 新错题添加成功: errorId={}", savedError.getId());
                    
                } catch (Exception e) {
                    logger.error("❌ 添加新错题失败: {}", e.getMessage(), e);
                }
            }
            
            return ResponseEntity.ok(Map.of(
                "message", "学习记录保存成功",
                "recordId", savedRecord.getId()
            ));
            
        } catch (Exception e) {
            logger.error("❌ 保存单个学习记录失败: studentId={}, error={}", 
                recordData.getStudentId(), e.getMessage(), e);
            return ResponseEntity.internalServerError().body("保存失败: " + e.getMessage());
        }
    }
}