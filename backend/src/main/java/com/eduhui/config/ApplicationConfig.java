package com.eduhui.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

@Configuration
@ConfigurationProperties(prefix = "app")
public class ApplicationConfig {
    
    // AI配置
    public static class AI {
        public static class Model {
            private double temperature;
            private double topP;
            private double presencePenalty;
            private int maxTokens;
            
            // getters and setters
            public double getTemperature() { return temperature; }
            public void setTemperature(double temperature) { this.temperature = temperature; }
            public double getTopP() { return topP; }
            public void setTopP(double topP) { this.topP = topP; }
            public double getPresencePenalty() { return presencePenalty; }
            public void setPresencePenalty(double presencePenalty) { this.presencePenalty = presencePenalty; }
            public int getMaxTokens() { return maxTokens; }
            public void setMaxTokens(int maxTokens) { this.maxTokens = maxTokens; }
        }
    }
    
    // 响应键名配置
    public static class ResponseKeys {
        private String score;
        private String gradeLevel;
       
        
        // getters and setters
        public String getScore() { return score; }
        public void setScore(String score) { this.score = score; }
        public String getGradeLevel() { return gradeLevel; }
        public void setGradeLevel(String gradeLevel) { this.gradeLevel = gradeLevel; }
        // ... 其他getters和setters
    }
    
    // 等级称号配置
    public static class ScoreTitles {
        private String king;
        private String superScholar;
        
        
        // getters and setters
        public String getKing() { return king; }
        public void setKing(String king) { this.king = king; }
        public String getSuperScholar() { return superScholar; }
        public void setSuperScholar(String superScholar) { this.superScholar = superScholar; }
        // ... 其他getters和setters
    }
} 