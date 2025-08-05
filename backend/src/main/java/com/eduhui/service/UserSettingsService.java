package com.eduhui.service;

import com.eduhui.config.DefaultValueConfig;
import com.eduhui.entity.UserSettings;
import com.eduhui.repository.UserSettingsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
@Transactional
public class UserSettingsService {
    
    @Autowired
    private UserSettingsRepository userSettingsRepository;
    
    @Autowired
    private DefaultValueConfig defaultValueConfig;
    
    /**
     * 获取或创建用户设置
     */
    public UserSettings getUserSettings(String studentId) {
        Optional<UserSettings> optional = userSettingsRepository.findByStudentId(studentId);
        
        if (optional.isPresent()) {
            return optional.get();
        } else {
            // 创建默认设置 - 使用配置化的默认值
            return createDefaultUserSettings(studentId);
        }
    }
    
    /**
     * 更新用户设置
     */
    public UserSettings saveUserSettings(UserSettings userSettings) {
        userSettings.setUpdatedAt(LocalDateTime.now());
        return userSettingsRepository.save(userSettings);
    }
    
    /**
     * 根据学生ID获取设置
     */
    public Optional<UserSettings> getUserSettingsByStudentId(String studentId) {
        return userSettingsRepository.findByStudentId(studentId);
    }
    
    /**
     * 更新通知设置
     */
    public UserSettings updateNotificationSettings(String studentId, boolean notificationsEnabled, boolean studyReminders) {
        UserSettings settings = getUserSettings(studentId);
        settings.setNotificationsEnabled(notificationsEnabled);
        settings.setStudyReminders(studyReminders);
        settings.setUpdatedAt(LocalDateTime.now());
        return saveUserSettings(settings);
    }
    
    /**
     * 更新界面设置
     */
    public UserSettings updateInterfaceSettings(String studentId, boolean soundEffects, boolean darkMode) {
        UserSettings settings = getUserSettings(studentId);
        settings.setSoundEffects(soundEffects);
        settings.setDarkMode(darkMode);
        settings.setUpdatedAt(LocalDateTime.now());
        return saveUserSettings(settings);
    }
    
    /**
     * 更新学习偏好
     */
    public UserSettings updateStudyPreferences(String studentId, String preferredSubjects, Integer dailyGoal) {
        UserSettings settings = getUserSettings(studentId);
        if (preferredSubjects != null) {
            settings.setPreferredSubjects(preferredSubjects);
        }
        if (dailyGoal != null) {
            settings.setDailyGoal(dailyGoal);
        }
        // 删除难度偏好参数和设置
        settings.setUpdatedAt(LocalDateTime.now());
        return saveUserSettings(settings);
    }
    
    /**
     * 重置用户设置为默认值
     */
    public UserSettings resetUserSettings(String studentId) {
        UserSettings settings = getUserSettings(studentId);
        settings.setNotificationsEnabled(defaultValueConfig.getDefaultNotificationsEnabled());
        settings.setStudyReminders(defaultValueConfig.getDefaultStudyReminders());
        settings.setSoundEffects(defaultValueConfig.getDefaultSoundEffects());
        settings.setDarkMode(defaultValueConfig.getDefaultDarkMode());
        settings.setDailyGoal(defaultValueConfig.getDefaultDailyGoal());
        // 删除以下代码：
        // settings.setDifficultyPreference(defaultValueConfig.getDefaultDifficulty());
        settings.setUpdatedAt(LocalDateTime.now());
        return saveUserSettings(settings);
    }
    
    /**
     * 删除用户设置
     */
    public boolean deleteUserSettings(String studentId) {
        try {
            userSettingsRepository.deleteByStudentId(studentId);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    private UserSettings createDefaultUserSettings(String studentId) {
        UserSettings settings = new UserSettings();
        settings.setStudentId(studentId);
        
        // 使用配置化的默认值
        settings.setNotificationsEnabled(defaultValueConfig.getDefaultNotificationsEnabled());
        settings.setStudyReminders(defaultValueConfig.getDefaultStudyReminders());
        settings.setSoundEffects(defaultValueConfig.getDefaultSoundEffects());
        settings.setDarkMode(defaultValueConfig.getDefaultDarkMode());
        settings.setDailyGoal(defaultValueConfig.getDefaultDailyGoal());
        // 删除以下代码：
        // settings.setDifficultyPreference(defaultValueConfig.getDefaultDifficulty());
        
        return saveUserSettings(settings);
    }
}