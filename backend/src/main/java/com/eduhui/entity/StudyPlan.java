package com.eduhui.entity;

import jakarta.persistence.*;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDateTime;

@Entity
@Table(name = "study_plans")
public class StudyPlan {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty("id")
    private Long id;
    
    @Column(name = "student_id", nullable = false, length = 50)
    @JsonProperty("studentId")
    private String studentId;
    
    @Column(name = "plan_date")
    @JsonProperty("date")
    private String date;
    
    @Column(name = "subject", nullable = false, length = 20)
    @JsonProperty("subject")
    private String subject;
    
    @Column(name = "target_questions")
    @JsonProperty("targetQuestions")
    private Integer targetQuestions;
    
    @Column(name = "completed_questions")
    @JsonProperty("completedQuestions")
    private Integer completedQuestions = 0;
    
    @Column(name = "target_time")
    @JsonProperty("targetTime")
    private Integer targetTime;
    
    @Column(name = "actual_time")
    @JsonProperty("actualTime")
    private Integer actualTime = 0;
    
    @Column(name = "completed")
    @JsonProperty("completed")
    private Boolean completed = false;
    
    @Column(name = "notes", columnDefinition = "TEXT")
    @JsonProperty("notes")
    private String notes;
    
    @Column(name = "created_at")
    @JsonProperty("createdAt")
    
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    @JsonProperty("updatedAt")
    
    private LocalDateTime updatedAt;
    
    // 构造函数
    public StudyPlan() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }
    
    // Getter和Setter方法
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getStudentId() { return studentId; }
    public void setStudentId(String studentId) { this.studentId = studentId; }
    
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    
    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    
    public Integer getTargetQuestions() { return targetQuestions; }
    public void setTargetQuestions(Integer targetQuestions) { this.targetQuestions = targetQuestions; }
    
    public Integer getCompletedQuestions() { return completedQuestions; }
    public void setCompletedQuestions(Integer completedQuestions) { this.completedQuestions = completedQuestions; }
    
    public Integer getTargetTime() { return targetTime; }
    public void setTargetTime(Integer targetTime) { this.targetTime = targetTime; }
    
    public Integer getActualTime() { return actualTime; }
    public void setActualTime(Integer actualTime) { this.actualTime = actualTime; }
    
    public Boolean getCompleted() { return completed; }
    public void setCompleted(Boolean completed) { this.completed = completed; }
    
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    
    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}