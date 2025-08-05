package com.eduhui.repository;

import com.eduhui.entity.StudyRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface StudyRecordRepository extends JpaRepository<StudyRecord, Long> {
    
    // 根据学生ID查询学习记录
    List<StudyRecord> findByStudentIdOrderByCreatedAtDesc(String studentId);
    
    // 根据学生ID和科目查询
    List<StudyRecord> findByStudentIdAndSubjectOrderByCreatedAtDesc(String studentId, String subject);
    
    // 根据学生ID和日期查询
    List<StudyRecord> findByStudentIdAndDateOrderByCreatedAtDesc(String studentId, String date);
    
    // 统计学生总答题数
    Integer countByStudentId(String studentId);
    
    // 统计学生正确答题数
    @Query("SELECT COUNT(sr) FROM StudyRecord sr WHERE sr.studentId = :studentId AND sr.result = :result")
    Integer countAnswersByStudentIdAndResult(@Param("studentId") String studentId, @Param("result") String result);
    
    // 查询学生的学习天数
    @Query("SELECT COUNT(DISTINCT sr.date) FROM StudyRecord sr WHERE sr.studentId = :studentId")
    Integer countStudyDaysByStudentId(@Param("studentId") String studentId);
    
    /**
     * 根据学生ID、题目和图片URL查找学习记录
     */
    StudyRecord findByStudentIdAndQuestionAndImageUrl(String studentId, String question, String imageUrl);
} 