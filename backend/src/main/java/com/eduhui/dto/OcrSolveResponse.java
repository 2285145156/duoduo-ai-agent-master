package com.eduhui.dto;

public class OcrSolveResponse {
    private String imageUrl;
    private String question;
    private String answer;
    private String explanation;
    private String subject;
    private boolean success;
    private String result;
    private String message;

    public OcrSolveResponse() {}

    public OcrSolveResponse(String imageUrl, String question, String answer, String explanation, String subject) {
        this.imageUrl = imageUrl;
        this.question = question;
        this.answer = answer;
        this.explanation = explanation;
        this.subject = subject;
    }

    // Getters and Setters
    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public String getAnswer() {
        return answer;
    }

    public void setAnswer(String answer) {
        this.answer = answer;
    }

    public String getExplanation() {
        return explanation;
    }

    public void setExplanation(String explanation) {
        this.explanation = explanation;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public String getResult() {
        return result;
    }

    public void setResult(String result) {
        this.result = result;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
} 