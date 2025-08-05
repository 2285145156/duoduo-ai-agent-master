package com.eduhui.repository;

import com.eduhui.entity.StudyPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface StudyPlanRepository extends JpaRepository<StudyPlan, Long> {
    
    // 根据学生ID查询学习计划
    List<StudyPlan> findByStudentIdOrderByCreatedAtDesc(String studentId);
    
    // 根据学生ID和日期查询计划
    Optional<StudyPlan> findByStudentIdAndDate(String studentId, String date);
    
    // 根据学生ID查询未完成的计划
    List<StudyPlan> findByStudentIdAndCompletedFalseOrderByCreatedAtDesc(String studentId);
    
    // 统计完成的计划数
    Integer countByStudentIdAndCompletedTrue(String studentId);
} 