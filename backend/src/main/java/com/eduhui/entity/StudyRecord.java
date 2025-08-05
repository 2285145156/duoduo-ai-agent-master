package com.eduhui.entity;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDateTime;

@Entity
@Table(name = "study_records")
public class StudyRecord {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty("id")
    private Long id;
    
    @Column(name = "student_id", nullable = false, length = 50)
    @JsonProperty("studentId")
    private String studentId;
    
    @Column(name = "question_date")
    @JsonProperty("date")
    private String date;
    
    @Column(name = "question_time")
    @JsonProperty("time")
    private String time;
    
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
    
    @Column(name = "result", length = 10)
    @JsonProperty("result")
    private String result; // 正确/错误
    
    @Column(name = "added_to_error_bank")
    @JsonProperty("addedToErrorBank")
    private Boolean addedToErrorBank;
    
    @Column(name = "created_at")
    @JsonProperty("createdAt")
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    @JsonProperty("updatedAt")
    private LocalDateTime updatedAt;
    
    @Column(name = "feedback_time")
    @JsonProperty("feedbackTime")
    private LocalDateTime feedbackTime;
    
    // 移除 difficulty 字段
    
    // 构造函数
    public StudyRecord() {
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
    
    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }
    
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
    
    public String getResult() { return result; }
    public void setResult(String result) { this.result = result; }
    
    public Boolean getAddedToErrorBank() { return addedToErrorBank; }
    public void setAddedToErrorBank(Boolean addedToErrorBank) { this.addedToErrorBank = addedToErrorBank; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    
    public LocalDateTime getFeedbackTime() { return feedbackTime; }
    public void setFeedbackTime(LocalDateTime feedbackTime) { this.feedbackTime = feedbackTime; }
    
    // 移除 getDifficulty() 和 setDifficulty() 方法
    
    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
    
    // 添加toString方法便于调试
    @Override
    public String toString() {
        return "StudyRecord{" +
                "id=" + id +
                ", studentId='" + studentId + '\'' +
                ", subject='" + subject + '\'' +
                ", result='" + result + '\'' +
                ", date='" + date + '\'' +
                '}';
    }
}