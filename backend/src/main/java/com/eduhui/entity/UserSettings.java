package com.eduhui.entity;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDateTime;

@Entity
@Table(name = "user_settings")
public class UserSettings {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty("id")
    private Long id;
    
    @Column(name = "student_id", nullable = false, length = 50)
    @JsonProperty("studentId")
    private String studentId;
    
    @Column(name = "notifications_enabled")
    @JsonProperty("notificationsEnabled")
    private Boolean notificationsEnabled;
    
    @Column(name = "study_reminders")
    @JsonProperty("studyReminders")
    private Boolean studyReminders;
    
    @Column(name = "sound_effects")
    @JsonProperty("soundEffects")
    private Boolean soundEffects;
    
    @Column(name = "dark_mode")
    @JsonProperty("darkMode")
    private Boolean darkMode;
    
    @Column(name = "preferred_subjects", length = 100)
    @JsonProperty("preferredSubjects")
    private String preferredSubjects;
    
    @Column(name = "daily_goal")
    @JsonProperty("dailyGoal")
    private Integer dailyGoal;
    
    // 移除 difficultyPreference 字段
    
    @Column(name = "created_at")
    @JsonProperty("createdAt")
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    @JsonProperty("updatedAt")
    private LocalDateTime updatedAt;
    
    // 添加主题字段
    @Column(name = "theme", length = 20)
    @JsonProperty("theme")
    private String theme;
    
    // 添加自动保存字段
    @Column(name = "auto_save")
    @JsonProperty("autoSave")
    private Boolean autoSave;
    
    // 移除 difficulty 字段
    
    // 添加学习提醒字段
    @Column(name = "study_reminder")
    @JsonProperty("studyReminder")
    private Boolean studyReminder;
    
    public UserSettings() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getStudentId() { return studentId; }
    public void setStudentId(String studentId) { this.studentId = studentId; }
    
    public Boolean getNotificationsEnabled() { return notificationsEnabled; }
    public void setNotificationsEnabled(Boolean notificationsEnabled) { this.notificationsEnabled = notificationsEnabled; }
    
    public Boolean getStudyReminders() { return studyReminders; }
    public void setStudyReminders(Boolean studyReminders) { this.studyReminders = studyReminders; }
    
    public Boolean getSoundEffects() { return soundEffects; }
    public void setSoundEffects(Boolean soundEffects) { this.soundEffects = soundEffects; }
    
    public Boolean getDarkMode() { return darkMode; }
    public void setDarkMode(Boolean darkMode) { this.darkMode = darkMode; }
    
    public String getPreferredSubjects() { return preferredSubjects; }
    public void setPreferredSubjects(String preferredSubjects) { this.preferredSubjects = preferredSubjects; }
    
    public Integer getDailyGoal() { return dailyGoal; }
    public void setDailyGoal(Integer dailyGoal) { this.dailyGoal = dailyGoal; }
    
    // 移除 getDifficultyPreference() 和 setDifficultyPreference() 方法
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    
    public String getTheme() { return theme; }
    public void setTheme(String theme) { this.theme = theme; }
    
    public Boolean getAutoSave() { return autoSave; }
    public void setAutoSave(Boolean autoSave) { this.autoSave = autoSave; }
    
    // 移除 getDifficulty() 和 setDifficulty() 方法
    
    public Boolean getStudyReminder() { return studyReminder; }
    public void setStudyReminder(Boolean studyReminder) { this.studyReminder = studyReminder; }
    
    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}