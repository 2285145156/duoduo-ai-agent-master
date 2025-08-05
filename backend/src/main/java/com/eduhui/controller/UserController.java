package com.eduhui.controller;

import com.eduhui.service.UserSettingsService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("${api.path.user}")
@CrossOrigin(origins = "${cors.allowed-origins}")
public class UserController {

    private static final Logger logger = LoggerFactory.getLogger(UserController.class);

    @Autowired
    private UserSettingsService userSettingsService;

    @Value("${app.base-url}")
    private String baseUrl;

    @Value("${test.user.id}")
    private String testUserId;

    @Value("${test.user.name}")
    private String testUserName;

    @Value("${test.user.phone}")
    private String testUserPhone;

    @Value("${test.user.email}")
    private String testUserEmail;

    @Value("${test.user.school}")
    private String testUserSchool;

    @Value("${test.user.grade}")
    private String testUserGrade;

    @Value("${test.user.class}")
    private String testUserClass;

    @Value("${test.user.score}")
    private int testUserScore;

    @Value("${test.user.study-days}")
    private int testUserStudyDays;

    @Value("${test.user.questions}")
    private int testUserQuestions;

    @Value("${test.user.accuracy}")
    private int testUserAccuracy;

    @Value("${test.user.create-time}")
    private String testUserCreateTime;

    @Value("${test.user.login-time}")
    private String testUserLoginTime;

    @Value("${test.default.create-time}")
    private String testDefaultCreateTime;

    @Value("${test.default.login-time}")
    private String testDefaultLoginTime;

    @Value("${test.default.grade}")
    private String testDefaultGrade;

    @Value("${test.default.class}")
    private String testDefaultClass;

    @Value("${api.path.user.get-by-id}")
    private String getUserByIdPath;

    @Value("${api.path.user.detail}")
    private String detailPath;

    /**
     * 根据用户ID获取用户详细信息
     */
    @PostMapping("${api.path.user.get-by-id}")
    public ResponseEntity<?> getUserDetailById(
            @RequestParam String clientPackage,
            @RequestParam String menuType,
            @RequestParam String userId,
            @RequestParam(required = false) String appType,
            @RequestParam(required = false) String clientVersion) {
        
        logger.info("获取用户详细信息: userId={}, clientPackage={}, menuType={}", 
            userId, clientPackage, menuType);
        
        try {
            // 模拟用户数据（实际应该从数据库获取）
            Map<String, Object> userDetail = generateMockUserDetail(userId);
            
            logger.info("用户详细信息获取成功: {}", userDetail.get("userName"));
            return ResponseEntity.ok(userDetail);
            
        } catch (Exception e) {
            logger.error("获取用户详细信息失败", e);
            return ResponseEntity.internalServerError()
                    .body("获取用户信息失败: " + e.getMessage());
        }
    }

    /**
     * 生成模拟用户详细信息
     */
    private Map<String, Object> generateMockUserDetail(String userId) {
        Map<String, Object> userDetail = new HashMap<>();
        
        if (testUserId.equals(userId)) {
            userDetail.put("userId", userId);
            userDetail.put("userName", testUserName);
            userDetail.put("realName", testUserName);
            userDetail.put("schoolName", testUserSchool);
            userDetail.put("grade", testUserGrade);
            userDetail.put("className", testUserClass);
            userDetail.put("gender", "男");
            userDetail.put("avatarUrl", null);
            userDetail.put("phone", testUserPhone);
            userDetail.put("email", testUserEmail);
            
            // 学习相关数据
            userDetail.put("studyDays", testUserStudyDays);
            userDetail.put("questionsAnswered", testUserQuestions);
            userDetail.put("accuracy", testUserAccuracy);
            userDetail.put("totalScore", testUserScore);
            
            // 其他信息
            userDetail.put("status", "ACTIVE");
            userDetail.put("createTime", testUserCreateTime);
            userDetail.put("lastLoginTime", testUserLoginTime);
            
        } else {
            // 默认用户信息 - 使用配置
            userDetail.put("userId", userId);
            userDetail.put("userName", "测试用户");
            userDetail.put("realName", "测试用户");
            userDetail.put("schoolName", "测试学校");
            userDetail.put("grade", testDefaultGrade);
            userDetail.put("className", testDefaultClass);
            userDetail.put("gender", "未知");
            userDetail.put("avatarUrl", null);
            
            userDetail.put("studyDays", 0);
            userDetail.put("questionsAnswered", 0);
            userDetail.put("accuracy", 0);
            userDetail.put("totalScore", 0);
            
            userDetail.put("status", "ACTIVE");
            userDetail.put("createTime", testDefaultCreateTime);
            userDetail.put("lastLoginTime", testDefaultLoginTime);
        }
        
        return userDetail;
    }

    @GetMapping("${api.path.user.detail}")
    public ResponseEntity<Map<String, Object>> getUserDetail(@RequestParam String userId) {
        logger.info("获取用户详情，userId: {}", userId);
        
        try {
            Map<String, Object> response = new HashMap<>();
            Map<String, Object> userData = new HashMap<>();
            
            // ... 其余代码保持不变 ...
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            logger.error("获取用户详情失败: ", e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "获取用户详情失败: " + e.getMessage());
            return ResponseEntity.ok(errorResponse);
        }
    }
} 