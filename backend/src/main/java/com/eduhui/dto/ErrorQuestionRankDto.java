package com.eduhui.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class ErrorQuestionRankDto {
    
    @JsonProperty("rank")
    private Integer rank;
    
    @JsonProperty("question")
    private String question;
    
    @JsonProperty("subject")
    private String subject;
    
    @JsonProperty("answer")
    private String answer;
    
    @JsonProperty("explanation")
    private String explanation;
    
    @JsonProperty("imageUrl")
    private String imageUrl;
    
    // 移除 difficulty 字段
    
    @JsonProperty("errorCount")
    private Long errorCount;
    
    @JsonProperty("errorRate")
    private String errorRate;
    
    @JsonProperty("students")
    private java.util.List<String> students;

    // 构造函数
    public ErrorQuestionRankDto() {}

    public ErrorQuestionRankDto(Integer rank, String question, String subject, String answer, 
                               String explanation, String imageUrl, Long errorCount) {
        this.rank = rank;
        this.question = question;
        this.subject = subject;
        this.answer = answer;
        this.explanation = explanation;
        this.imageUrl = imageUrl;
        this.errorCount = errorCount;
        this.errorRate = errorCount + "人出错";
        this.students = new java.util.ArrayList<>();
    }

    // Getters and Setters
    public Integer getRank() { return rank; }
    public void setRank(Integer rank) { this.rank = rank; }
    
    public String getQuestion() { return question; }
    public void setQuestion(String question) { this.question = question; }
    
    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    
    public String getAnswer() { return answer; }
    public void setAnswer(String answer) { this.answer = answer; }
    
    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }
    
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    
    // 移除 getDifficulty() 和 setDifficulty() 方法
    
    public Long getErrorCount() { return errorCount; }
    public void setErrorCount(Long errorCount) { 
        this.errorCount = errorCount; 
        this.errorRate = errorCount + "人出错";
    }
    
    public String getErrorRate() { return errorRate; }
    public void setErrorRate(String errorRate) { this.errorRate = errorRate; }
    
    public java.util.List<String> getStudents() { return students; }
    public void setStudents(java.util.List<String> students) { this.students = students; }
}