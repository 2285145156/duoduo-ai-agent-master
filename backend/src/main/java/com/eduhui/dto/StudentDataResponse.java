package com.eduhui.dto;

public class StudentDataResponse {
    private String studentId;
    private String dataType;
    private String data;
    private String lastUpdated;
    
    // 构造函数
    public StudentDataResponse() {}
    
    public StudentDataResponse(String studentId, String dataType, String data, String lastUpdated) {
        this.studentId = studentId;
        this.dataType = dataType;
        this.data = data;
        this.lastUpdated = lastUpdated;
    }
    
    // Getters and Setters
    public String getStudentId() { return studentId; }
    public void setStudentId(String studentId) { this.studentId = studentId; }
    
    public String getDataType() { return dataType; }
    public void setDataType(String dataType) { this.dataType = dataType; }
    
    public String getData() { return data; }
    public void setData(String data) { this.data = data; }
    
    public String getLastUpdated() { return lastUpdated; }
    public void setLastUpdated(String lastUpdated) { this.lastUpdated = lastUpdated; }
} 