package com.eduhui.repository;

import com.eduhui.entity.UserSettings;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserSettingsRepository extends JpaRepository<UserSettings, Long> {
    
    // 根据学生ID查询设置
    Optional<UserSettings> findByStudentId(String studentId);
    
    // 删除学生设置
    void deleteByStudentId(String studentId);
} 