package com.eduhui.entity;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDateTime;

@Entity
@Table(name = "error_questions")
public class ErrorQuestion {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty("id")
    private Long id;
    
    @Column(name = "student_id", nullable = false, length = 50)
    @JsonProperty("studentId")
    private String studentId;
    
    @Column(name = "subject", nullable = false, length = 20)
    @JsonProperty("subject")
    private String subject;
    
    @Column(name = "question", columnDefinition = "TEXT")
    @JsonProperty("question")
    private String question;
    
    @Column(name = "answer", columnDefinition = "TEXT")
    @JsonProperty("answer")
    private String answer;
    
    @Column(name = "explanation", columnDefinition = "TEXT")
    @JsonProperty("explanation")
    private String explanation;
    
    @Column(name = "image_url", length = 1000)
    @JsonProperty("imageUrl")
    private String imageUrl;
    
    // 移除 difficulty 字段
    
    @Column(name = "review_count")
    @JsonProperty("reviewCount")
    private Integer reviewCount = 0;
    
    @Column(name = "practice_count")
    @JsonProperty("practiceCount")
    private Integer practiceCount = 0;
    
    @Column(name = "mastered")
    @JsonProperty("mastered")
    private Boolean mastered = false;
    
    @Column(name = "question_date")
    @JsonProperty("date")
    private String date;
    
    @Column(name = "added_at")
    @JsonProperty("addedAt")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", timezone = "UTC")
    private LocalDateTime addedAt;
    
    @Column(name = "created_at")
    @JsonProperty("createdAt")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", timezone = "UTC")
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    @JsonProperty("updatedAt")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", timezone = "UTC")
    private LocalDateTime updatedAt;
    
    @Column(name = "last_practiced")
    @JsonProperty("lastPracticed")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", timezone = "UTC")
    private LocalDateTime lastPracticed;
    
    // 构造函数
    public ErrorQuestion() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        this.addedAt = LocalDateTime.now();
    }
    
    // Getter和Setter方法
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getStudentId() { return studentId; }
    public void setStudentId(String studentId) { this.studentId = studentId; }
    
    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    
    public String getQuestion() { return question; }
    public void setQuestion(String question) { this.question = question; }
    
    public String getAnswer() { return answer; }
    public void setAnswer(String answer) { this.answer = answer; }
    
    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }
    
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    
    // 移除 getDifficulty() 和 setDifficulty() 方法
    
    public Integer getReviewCount() { return reviewCount; }
    public void setReviewCount(Integer reviewCount) { this.reviewCount = reviewCount; }
    
    public Integer getPracticeCount() { return practiceCount; }
    public void setPracticeCount(Integer practiceCount) { this.practiceCount = practiceCount; }
    
    public Boolean getMastered() { return mastered; }
    public void setMastered(Boolean mastered) { this.mastered = mastered; }
    
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    
    public LocalDateTime getAddedAt() { return addedAt; }
    public void setAddedAt(LocalDateTime addedAt) { this.addedAt = addedAt; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    
    public LocalDateTime getLastPracticed() { return lastPracticed; }
    public void setLastPracticed(LocalDateTime lastPracticed) { this.lastPracticed = lastPracticed; }
    
    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}