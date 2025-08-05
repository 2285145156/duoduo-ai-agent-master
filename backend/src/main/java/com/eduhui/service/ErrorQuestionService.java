package com.eduhui.service;

import com.eduhui.config.DefaultValueConfig;
import com.eduhui.entity.ErrorQuestion;
import com.eduhui.repository.ErrorQuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class ErrorQuestionService {
    
    @Autowired
    private ErrorQuestionRepository errorQuestionRepository;

    @Autowired
    private DefaultValueConfig defaultValueConfig;
    
    /**
     * 添加错题
     */
    public ErrorQuestion addErrorQuestion(ErrorQuestion errorQuestion) {
        if (errorQuestion.getCreatedAt() == null) {
            errorQuestion.setCreatedAt(LocalDateTime.now());
        }
        errorQuestion.setUpdatedAt(LocalDateTime.now());
        
        return errorQuestionRepository.save(errorQuestion);
    }
    
    /**
     * 批量添加错题
     */
    public List<ErrorQuestion> addErrorQuestions(List<ErrorQuestion> errorQuestions) {
        LocalDateTime now = LocalDateTime.now();
        errorQuestions.forEach(question -> {
            if (question.getCreatedAt() == null) {
                question.setCreatedAt(now);
            }
            question.setUpdatedAt(now);
        });
        
        return errorQuestionRepository.saveAll(errorQuestions);
    }
    
    /**
     * 根据学生ID获取所有错题
     */
    public List<ErrorQuestion> getErrorQuestionsByStudentId(String studentId) {
        return errorQuestionRepository.findByStudentIdOrderByCreatedAtDesc(studentId);
    }
    
    /**
     * 根据学生ID和科目获取错题
     */
    public List<ErrorQuestion> getErrorQuestionsByStudentIdAndSubject(String studentId, String subject) {
        return errorQuestionRepository.findByStudentIdAndSubjectOrderByCreatedAtDesc(studentId, subject);
    }
    
    /**
     * 获取学生未掌握的错题
     */
    public List<ErrorQuestion> getUnmasteredErrorQuestions(String studentId) {
        return errorQuestionRepository.findByStudentIdAndMasteredFalseOrderByCreatedAtDesc(studentId);
    }
    
    /**
     * 根据ID获取错题
     */
    public Optional<ErrorQuestion> getErrorQuestionById(Long id) {
        return errorQuestionRepository.findById(id);
    }
    
    /**
     * 练习错题（更新练习次数和最后练习时间）
     */
    public ErrorQuestion practiceErrorQuestion(Long id, boolean isCorrect) {
        Optional<ErrorQuestion> optionalQuestion = errorQuestionRepository.findById(id);
        if (optionalQuestion.isPresent()) {
            ErrorQuestion question = optionalQuestion.get();
            
            // 增加练习次数
            question.setPracticeCount(question.getPracticeCount() + 1);
            question.setLastPracticed(LocalDateTime.now());
            
            // 使用配置化的掌握阈值
            if (isCorrect && question.getPracticeCount() >= defaultValueConfig.getMasteryThreshold()) {
                question.setMastered(true);
            }
            
            question.setUpdatedAt(LocalDateTime.now());
            return errorQuestionRepository.save(question);
        }
        return null;
    }
    
    /**
     * 标记错题为已掌握
     */
    public boolean markAsMastered(Long id) {
        Optional<ErrorQuestion> optionalQuestion = errorQuestionRepository.findById(id);
        if (optionalQuestion.isPresent()) {
            ErrorQuestion question = optionalQuestion.get();
            question.setMastered(true);
            question.setUpdatedAt(LocalDateTime.now());
            errorQuestionRepository.save(question);
            return true;
        }
        return false;
    }
    
    /**
     * 删除错题
     */
    public boolean deleteErrorQuestion(Long id) {
        try {
            errorQuestionRepository.deleteById(id);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
    
    /**
     * 获取错题统计信息
     */
    public ErrorQuestionStats getErrorQuestionStats(String studentId) {
        Integer totalErrors = errorQuestionRepository.countByStudentId(studentId);
        Integer masteredErrors = errorQuestionRepository.countMasteredByStudentId(studentId);
        Integer unmasteredErrors = totalErrors - masteredErrors;
        
        double masteryRate = totalErrors > 0 ? (double) masteredErrors / totalErrors * 100 : 0.0;
        
        return new ErrorQuestionStats(totalErrors, masteredErrors, unmasteredErrors, masteryRate);
    }
    
    /**
     * 错题统计内部类
     */
    public static class ErrorQuestionStats {
        private Integer totalErrors;
        private Integer masteredErrors;
        private Integer unmasteredErrors;
        private Double masteryRate;
        
        public ErrorQuestionStats(Integer totalErrors, Integer masteredErrors, Integer unmasteredErrors, Double masteryRate) {
            this.totalErrors = totalErrors;
            this.masteredErrors = masteredErrors;
            this.unmasteredErrors = unmasteredErrors;
            this.masteryRate = masteryRate;
        }
        
        // Getter方法
        public Integer getTotalErrors() { return totalErrors; }
        public Integer getMasteredErrors() { return masteredErrors; }
        public Integer getUnmasteredErrors() { return unmasteredErrors; }
        public Double getMasteryRate() { return masteryRate; }
    }
    
    /**
     * 根据学生ID、题目和图片URL查找现有错题
     */
    public ErrorQuestion findByStudentIdAndQuestionAndImageUrl(String studentId, String question, String imageUrl) {
        return errorQuestionRepository.findByStudentIdAndQuestionAndImageUrl(studentId, question, imageUrl);
    }
    
    /**
     * 计算两个字符串的相似度（使用编辑距离算法）
     * @param str1 字符串1
     * @param str2 字符串2
     * @return 相似度百分比（0-100）
     */
    private double calculateSimilarity(String str1, String str2) {
        if (str1 == null || str2 == null) {
            return 0.0;
        }
        
        // 预处理：去除空白字符和标点符号，转为小写
        String cleanStr1 = str1.replaceAll("[\\s\\p{Punct}]", "").toLowerCase();
        String cleanStr2 = str2.replaceAll("[\\s\\p{Punct}]", "").toLowerCase();
        
        if (cleanStr1.equals(cleanStr2)) {
            return 100.0;
        }
        
        int maxLength = Math.max(cleanStr1.length(), cleanStr2.length());
        if (maxLength == 0) {
            return 100.0;
        }
        
        int editDistance = calculateEditDistance(cleanStr1, cleanStr2);
        return ((double) (maxLength - editDistance) / maxLength) * 100;
    }
    
    /**
     * 计算编辑距离（Levenshtein距离）
     */
    private int calculateEditDistance(String str1, String str2) {
        int len1 = str1.length();
        int len2 = str2.length();
        
        int[][] dp = new int[len1 + 1][len2 + 1];
        
        for (int i = 0; i <= len1; i++) {
            dp[i][0] = i;
        }
        for (int j = 0; j <= len2; j++) {
            dp[0][j] = j;
        }
        
        for (int i = 1; i <= len1; i++) {
            for (int j = 1; j <= len2; j++) {
                if (str1.charAt(i - 1) == str2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = Math.min(Math.min(dp[i - 1][j], dp[i][j - 1]), dp[i - 1][j - 1]) + 1;
                }
            }
        }
        
        return dp[len1][len2];
    }

    /**
     * 根据学生ID和题目内容查找相似的错题（95%相似度）
     * @param studentId 学生ID
     * @param question 题目内容
     * @return 相似的错题，如果没有找到返回null
     */
    public ErrorQuestion findSimilarErrorQuestion(String studentId, String question) {
        // 获取该学生的所有错题
        List<ErrorQuestion> existingQuestions = errorQuestionRepository.findByStudentIdOrderByCreatedAtDesc(studentId);
        
        for (ErrorQuestion existingQuestion : existingQuestions) {
            double similarity = calculateSimilarity(question, existingQuestion.getQuestion());
            if (similarity >= 95.0) {
                return existingQuestion;
            }
        }
        
        return null;
    }
}