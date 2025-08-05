package com.eduhui.repository;

import com.eduhui.entity.ErrorQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ErrorQuestionRepository extends JpaRepository<ErrorQuestion, Long> {
    
    // 根据学生ID查询错题
    List<ErrorQuestion> findByStudentIdOrderByCreatedAtDesc(String studentId);
    
    // 根据学生ID和科目查询
    List<ErrorQuestion> findByStudentIdAndSubjectOrderByCreatedAtDesc(String studentId, String subject);
    
    // 根据学生ID查询未掌握的错题
    List<ErrorQuestion> findByStudentIdAndMasteredFalseOrderByCreatedAtDesc(String studentId);
    
    // 统计学生错题数量
    @Query("SELECT COUNT(eq) FROM ErrorQuestion eq WHERE eq.studentId = :studentId")
    Integer countByStudentId(@Param("studentId") String studentId);
    
    // 统计已掌握的错题数量
    @Query("SELECT COUNT(eq) FROM ErrorQuestion eq WHERE eq.studentId = :studentId AND eq.mastered = true")
    Integer countMasteredByStudentId(@Param("studentId") String studentId);
    
    /**
     * 根据学生ID、题目和图片URL查找错题（防重复）
     */
    ErrorQuestion findByStudentIdAndQuestionAndImageUrl(String studentId, String question, String imageUrl);
    
    /**
     * 根据学生ID和题目查找错题（如果没有图片URL的情况）
     */
    ErrorQuestion findByStudentIdAndQuestion(String studentId, String question);

    // 🆕 新增：统计错题排行榜 - 按题目内容分组统计出现次数（移除difficulty字段）
    @Query("SELECT TRIM(REPLACE(REPLACE(eq.question, '\\n', ' '), '  ', ' ')) as question, " +
           "eq.subject as subject, " +
           "MAX(eq.answer) as answer, " +
           "MAX(eq.explanation) as explanation, " +
           "MAX(eq.imageUrl) as imageUrl, " +
           "SUM(eq.practiceCount) as errorCount " +
           "FROM ErrorQuestion eq " +
           "WHERE eq.question IS NOT NULL AND eq.question != '' " +
           "GROUP BY TRIM(REPLACE(REPLACE(eq.question, '\\n', ' '), '  ', ' ')), eq.subject " +
           "ORDER BY SUM(eq.practiceCount) DESC")
    List<Object[]> findErrorQuestionRanking();

    @Query("SELECT TRIM(REPLACE(REPLACE(eq.question, '\\n', ' '), '  ', ' ')) as question, " +
           "eq.subject as subject, " +
           "MAX(eq.answer) as answer, " +
           "MAX(eq.explanation) as explanation, " +
           "MAX(eq.imageUrl) as imageUrl, " +
           "SUM(eq.practiceCount) as errorCount " +
           "FROM ErrorQuestion eq " +
           "WHERE eq.question IS NOT NULL AND eq.question != '' AND eq.subject = :subject " +
           "GROUP BY TRIM(REPLACE(REPLACE(eq.question, '\\n', ' '), '  ', ' ')), eq.subject " +
           "ORDER BY SUM(eq.practiceCount) DESC")
    List<Object[]> findErrorQuestionRankingBySubject(@Param("subject") String subject);

    // 🆕 新增：获取某道题目的具体出现记录（用于详情展示）
    @Query("SELECT DISTINCT eq.studentId, eq.addedAt FROM ErrorQuestion eq " +
           "WHERE eq.question = :question AND eq.subject = :subject " +
           "ORDER BY eq.addedAt DESC")
    List<Object[]> findStudentsByQuestion(@Param("question") String question, @Param("subject") String subject);
}