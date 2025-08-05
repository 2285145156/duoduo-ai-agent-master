package com.eduhui.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class DefaultValueConfig {

    @Value("${user.default.daily-goal}")
    private Integer defaultDailyGoal;

    // 移除这两行
    // @Value("${user.default.difficulty}")
    // private String defaultDifficulty;

    @Value("${user.default.notifications-enabled}")
    private Boolean defaultNotificationsEnabled;

    @Value("${user.default.study-reminders}")
    private Boolean defaultStudyReminders;

    @Value("${user.default.sound-effects}")
    private Boolean defaultSoundEffects;

    @Value("${user.default.dark-mode}")
    private Boolean defaultDarkMode;

    // 移除这两行
    // @Value("${error.default.difficulty}")
    // private String defaultErrorDifficulty;

    @Value("${error.default.mastered}")
    private Boolean defaultMastered;

    @Value("${study.default.added-to-error-bank}")
    private Boolean defaultAddedToErrorBank;

    @Value("${plan.default.completed}")
    private Boolean defaultCompleted;

    @Value("${error.practice.mastery-threshold}")
    private Integer masteryThreshold;

    // Getters - 移除难度相关的getter方法
    public Integer getDefaultDailyGoal() { return defaultDailyGoal; }
    // 移除这行: public String getDefaultDifficulty() { return defaultDifficulty; }
    public Boolean getDefaultNotificationsEnabled() { return defaultNotificationsEnabled; }
    public Boolean getDefaultStudyReminders() { return defaultStudyReminders; }
    public Boolean getDefaultSoundEffects() { return defaultSoundEffects; }
    public Boolean getDefaultDarkMode() { return defaultDarkMode; }
    // 移除这行: public String getDefaultErrorDifficulty() { return defaultErrorDifficulty; }
    public Boolean getDefaultMastered() { return defaultMastered; }
    public Boolean getDefaultAddedToErrorBank() { return defaultAddedToErrorBank; }
    public Boolean getDefaultCompleted() { return defaultCompleted; }
    public Integer getMasteryThreshold() { return masteryThreshold; }
}