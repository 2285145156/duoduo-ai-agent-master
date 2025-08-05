package com.eduhui.dto;

public class StudentDataRequest {
    private String studentId;
    private String dataType; // "errorBank", "studyRecords", "studyPlans", "userSettings"
    private String data; // JSON字符串格式的数据
    
    // 构造函数
    public StudentDataRequest() {}
    
    public StudentDataRequest(String studentId, String dataType, String data) {
        this.studentId = studentId;
        this.dataType = dataType;
        this.data = data;
    }
    
    // Getters and Setters
    public String getStudentId() { return studentId; }
    public void setStudentId(String studentId) { this.studentId = studentId; }
    
    public String getDataType() { return dataType; }
    public void setDataType(String dataType) { this.dataType = dataType; }
    
    public String getData() { return data; }
    public void setData(String data) { this.data = data; }
} 