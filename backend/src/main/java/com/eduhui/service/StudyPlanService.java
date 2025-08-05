package com.eduhui.service;

import com.eduhui.entity.StudyPlan;
import com.eduhui.repository.StudyPlanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class StudyPlanService {
    
    @Autowired
    private StudyPlanRepository studyPlanRepository;
    
    /**
     * 创建学习计划
     */
    public StudyPlan createStudyPlan(StudyPlan studyPlan) {
        if (studyPlan.getCreatedAt() == null) {
            studyPlan.setCreatedAt(LocalDateTime.now());
        }
        studyPlan.setUpdatedAt(LocalDateTime.now());
        
        return studyPlanRepository.save(studyPlan);
    }
    
    /**
     * 批量创建学习计划
     */
    public List<StudyPlan> createStudyPlans(List<StudyPlan> studyPlans) {
        LocalDateTime now = LocalDateTime.now();
        studyPlans.forEach(plan -> {
            if (plan.getCreatedAt() == null) {
                plan.setCreatedAt(now);
            }
            plan.setUpdatedAt(now);
        });
        
        return studyPlanRepository.saveAll(studyPlans);
    }
    
    /**
     * 批量保存学习计划
     */
    public List<StudyPlan> saveStudyPlans(List<StudyPlan> studyPlans) {
        LocalDateTime now = LocalDateTime.now();
        studyPlans.forEach(plan -> {
            if (plan.getCreatedAt() == null) {
                plan.setCreatedAt(now);
            }
            plan.setUpdatedAt(now);
        });
        
        return studyPlanRepository.saveAll(studyPlans);
    }
    
    /**
     * 根据学生ID获取学习计划
     */
    public List<StudyPlan> getStudyPlansByStudentId(String studentId) {
        return studyPlanRepository.findByStudentIdOrderByCreatedAtDesc(studentId);
    }
    
    /**
     * 根据学生ID和日期获取学习计划
     */
    public Optional<StudyPlan> getStudyPlanByStudentIdAndDate(String studentId, String date) {
        return studyPlanRepository.findByStudentIdAndDate(studentId, date);
    }
    
    /**
     * 获取学生未完成的学习计划
     */
    public List<StudyPlan> getUncompletedStudyPlans(String studentId) {
        return studyPlanRepository.findByStudentIdAndCompletedFalseOrderByCreatedAtDesc(studentId);
    }
    
    /**
     * 根据ID获取学习计划
     */
    public Optional<StudyPlan> getStudyPlanById(Long id) {
        return studyPlanRepository.findById(id);
    }
    
    /**
     * 更新学习计划进度
     */
    public StudyPlan updateStudyProgress(Long id, Integer completedQuestions, Integer actualTime) {
        Optional<StudyPlan> optionalPlan = studyPlanRepository.findById(id);
        if (optionalPlan.isPresent()) {
            StudyPlan plan = optionalPlan.get();
            
            plan.setCompletedQuestions(completedQuestions);
            if (actualTime != null) {
                plan.setActualTime(actualTime);
            }
            
            // 检查是否完成计划
            if (completedQuestions >= plan.getTargetQuestions()) {
                plan.setCompleted(true);
            }
            
            plan.setUpdatedAt(LocalDateTime.now());
            return studyPlanRepository.save(plan);
        }
        return null;
    }
    
    /**
     * 标记计划为完成
     */
    public boolean markPlanAsCompleted(Long id) {
        Optional<StudyPlan> optionalPlan = studyPlanRepository.findById(id);
        if (optionalPlan.isPresent()) {
            StudyPlan plan = optionalPlan.get();
            plan.setCompleted(true);
            plan.setUpdatedAt(LocalDateTime.now());
            studyPlanRepository.save(plan);
            return true;
        }
        return false;
    }
    
    /**
     * 更新学习计划
     */
    public StudyPlan updateStudyPlan(StudyPlan studyPlan) {
        studyPlan.setUpdatedAt(LocalDateTime.now());
        return studyPlanRepository.save(studyPlan);
    }
    
    /**
     * 删除学习计划
     */
    public boolean deleteStudyPlan(Long id) {
        try {
            studyPlanRepository.deleteById(id);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
    
    /**
     * 获取计划完成统计
     */
    public StudyPlanStats getStudyPlanStats(String studentId) {
        List<StudyPlan> allPlans = studyPlanRepository.findByStudentIdOrderByCreatedAtDesc(studentId);
        Integer totalPlans = allPlans.size();
        Integer completedPlans = studyPlanRepository.countByStudentIdAndCompletedTrue(studentId);
        Integer pendingPlans = totalPlans - completedPlans;
        
        double completionRate = totalPlans > 0 ? (double) completedPlans / totalPlans * 100 : 0.0;
        
        return new StudyPlanStats(totalPlans, completedPlans, pendingPlans, completionRate);
    }
    
    /**
     * 学习计划统计内部类
     */
    public static class StudyPlanStats {
        private Integer totalPlans;
        private Integer completedPlans;
        private Integer pendingPlans;
        private Double completionRate;
        
        public StudyPlanStats(Integer totalPlans, Integer completedPlans, Integer pendingPlans, Double completionRate) {
            this.totalPlans = totalPlans;
            this.completedPlans = completedPlans;
            this.pendingPlans = pendingPlans;
            this.completionRate = completionRate;
        }
        
        // Getter方法
        public Integer getTotalPlans() { return totalPlans; }
        public Integer getCompletedPlans() { return completedPlans; }
        public Integer getPendingPlans() { return pendingPlans; }
        public Double getCompletionRate() { return completionRate; }
    }
}