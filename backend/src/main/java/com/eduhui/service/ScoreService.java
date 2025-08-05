package com.eduhui.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.Map;

@Service
public class ScoreService {

    @Value("${score.level.king}")
    private int levelKing;

    @Value("${score.level.super}")
    private int levelSuper;

    @Value("${score.level.senior}")
    private int levelSenior;

    @Value("${score.level.intermediate}")
    private int levelIntermediate;

    @Value("${score.days.multiplier}")
    private int daysMultiplier;

    @Value("${score.title.king}")
    private String titleKing;

    @Value("${score.title.super}")
    private String titleSuper;

    @Value("${score.title.senior}")
    private String titleSenior;

    @Value("${score.title.intermediate}")
    private String titleIntermediate;

    @Value("${score.title.beginner}")
    private String titleBeginner;

    @Value("${response.key.score}")
    private String scoreKey;

    @Value("${response.key.grade-level}")
    private String gradeLevelKey;

    @Value("${response.key.questions-answered}")
    private String questionsAnsweredKey;

    @Value("${response.key.accuracy}")
    private String accuracyKey;

    @Value("${response.key.study-days}")
    private String studyDaysKey;

    /**
     * 根据用户原始数据计算积分
     * @param questionsAnswered 答题总数
     * @param accuracy 正确率 (0-100)
     * @param daysStudied 学习天数
     * @return 计算得到的积分
     */
    public int calculateUserScore(int questionsAnswered, int accuracy, int daysStudied) {
        // 基础积分 = 答题总数
        int baseScore = questionsAnswered;
        
        // 正确率加成 = accuracy（向下取整）
        int accuracyBonus = accuracy;
        
        // 学习天数加成 = daysStudied × 配置的倍数
        int daysBonus = daysStudied * daysMultiplier;
        
        // 最终积分 = 基础积分 + 正确率加成 + 学习天数加成
        int finalScore = baseScore + accuracyBonus + daysBonus;
        
        return finalScore;
    }

    /**
     * 根据积分获取等级称号
     * @param score 用户积分
     * @return 等级称号
     */
    public String getGradeLevel(int score) {
        if (score >= levelKing) return titleKing;
        if (score >= levelSuper) return titleSuper;
        if (score >= levelSenior) return titleSenior;
        if (score >= levelIntermediate) return titleIntermediate;
        return titleBeginner;
    }

    /**
     * 获取积分响应键名
     * @return 积分键名
     */
    public String getScoreKey() {
        return scoreKey;
    }

    /**
     * 获取用户完整的积分信息
     * @param questionsAnswered 答题总数
     * @param accuracy 正确率
     * @param daysStudied 学习天数
     * @return 包含积分和等级的Map
     */
    public Map<String, Object> getUserScoreInfo(int questionsAnswered, int accuracy, int daysStudied) {
        int score = calculateUserScore(questionsAnswered, accuracy, daysStudied);
        String gradeLevel = getGradeLevel(score);
        
        Map<String, Object> scoreInfo = new HashMap<>();
        scoreInfo.put(scoreKey, score);
        scoreInfo.put(gradeLevelKey, gradeLevel);
        scoreInfo.put(questionsAnsweredKey, questionsAnswered);
        scoreInfo.put(accuracyKey, accuracy);
        scoreInfo.put(studyDaysKey, daysStudied);
        
        return scoreInfo;
    }
} 