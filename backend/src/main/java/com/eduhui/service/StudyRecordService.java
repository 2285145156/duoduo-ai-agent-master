package com.eduhui.service;

import com.eduhui.entity.StudyRecord;
import com.eduhui.repository.StudyRecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.beans.factory.annotation.Value;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.HashSet;
import java.util.stream.Collectors;
import java.util.Objects;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
@Transactional
public class StudyRecordService {
    
    private static final Logger logger = LoggerFactory.getLogger(StudyRecordService.class);
    
    @Autowired
    private StudyRecordRepository studyRecordRepository;
    
    @Value("${business.answer.correct}")
    private String correctAnswer;
    
    /**
     * 保存学习记录
     */
    public StudyRecord saveStudyRecord(StudyRecord studyRecord) {
        // 设置创建时间
        if (studyRecord.getCreatedAt() == null) {
            studyRecord.setCreatedAt(LocalDateTime.now());
        }
        studyRecord.setUpdatedAt(LocalDateTime.now());
        
        // 保存记录
        StudyRecord saved = studyRecordRepository.save(studyRecord);
        
        return saved;
    }
    
    /**
     * 批量保存学习记录
     */
    public List<StudyRecord> saveStudyRecords(List<StudyRecord> studyRecords) {
        // 设置时间戳
        LocalDateTime now = LocalDateTime.now();
        studyRecords.forEach(record -> {
            if (record.getCreatedAt() == null) {
                record.setCreatedAt(now);
            }
            record.setUpdatedAt(now);
        });
        
        List<StudyRecord> savedRecords = studyRecordRepository.saveAll(studyRecords);
        
        return savedRecords;
    }
    
    /**
     * 根据学生ID获取学习记录
     */
    public List<StudyRecord> getStudyRecordsByStudentId(String studentId) {
        return studyRecordRepository.findByStudentIdOrderByCreatedAtDesc(studentId);
    }
    
    /**
     * 根据学生ID和科目获取学习记录
     */
    public List<StudyRecord> getStudyRecordsByStudentIdAndSubject(String studentId, String subject) {
        return studyRecordRepository.findByStudentIdAndSubjectOrderByCreatedAtDesc(studentId, subject);
    }
    
    /**
     * 根据学生ID和日期获取学习记录
     */
    public List<StudyRecord> getStudyRecordsByStudentIdAndDate(String studentId, String date) {
        return studyRecordRepository.findByStudentIdAndDateOrderByCreatedAtDesc(studentId, date);
    }
    
    /**
     * 根据ID获取单个学习记录
     */
    public Optional<StudyRecord> getStudyRecordById(Long id) {
        return studyRecordRepository.findById(id);
    }
    
    /**
     * 删除学习记录
     */
    public boolean deleteStudyRecord(Long id) {
        try {
            studyRecordRepository.deleteById(id);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
    
    /**
     * 获取学生答题统计
     */
    public StudyRecordStats getStudyStats(String studentId) {
        Integer totalQuestions = studyRecordRepository.countByStudentId(studentId);
        Integer correctAnswers = studyRecordRepository.countAnswersByStudentIdAndResult(studentId, correctAnswer);
        Integer studyDays = studyRecordRepository.countStudyDaysByStudentId(studentId);
        
        double accuracy = totalQuestions > 0 ? (double) correctAnswers / totalQuestions * 100 : 0.0;
        
        return new StudyRecordStats(totalQuestions, correctAnswers, studyDays, accuracy);
    }
    
    /**
     * 学习记录统计内部类
     */
    public static class StudyRecordStats {
        private Integer totalQuestions;
        private Integer correctAnswers;
        private Integer studyDays;
        private Double accuracy;
        
        public StudyRecordStats(Integer totalQuestions, Integer correctAnswers, Integer studyDays, Double accuracy) {
            this.totalQuestions = totalQuestions;
            this.correctAnswers = correctAnswers;
            this.studyDays = studyDays;
            this.accuracy = accuracy;
        }
        
        // Getter方法
        public Integer getTotalQuestions() { return totalQuestions; }
        public Integer getCorrectAnswers() { return correctAnswers; }
        public Integer getStudyDays() { return studyDays; }
        public Double getAccuracy() { return accuracy; }
    }
    
    /**
     * 根据学生ID、题目和图片URL查找现有学习记录
     */
    public StudyRecord findByStudentIdAndQuestionAndImageUrl(String studentId, String question, String imageUrl) {
        return studyRecordRepository.findByStudentIdAndQuestionAndImageUrl(studentId, question, imageUrl);
    }
    
    /**
     * 获取所有有学习记录的用户ID
     */
    public Set<String> getAllActiveUserIds() {
        try {
            List<StudyRecord> allRecords = studyRecordRepository.findAll();
            return allRecords.stream()
                .map(StudyRecord::getStudentId)
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());
        } catch (Exception e) {
            logger.error("获取活跃用户ID失败", e);
            return new HashSet<>();
        }
    }
} 