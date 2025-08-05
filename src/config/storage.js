/**
 * 本地存储相关配置
 */

export const storageConfig = {
  // 存储键名映射
  keys: {
    userId: 'currentUserId',
    authToken: 'eduhui_sign',
    userSettings: 'userSettings',
    recentSubjects: 'recentSubjects',
    studyRecords: 'studyRecords',
    errorQuestions: 'errorQuestions'
  },

  // 缓存过期时间
  expiry: {
    userData: 7 * 24 * 60 * 60 * 1000, // 7天
    cacheData: 60 * 60 * 1000, // 1小时
    tempData: 10 * 60 * 1000 // 10分钟
  },

  // 存储限制
  limits: {
    maxKeyLength: 100,
    maxValueSize: 5 * 1024 * 1024 // 5MB
  }
};

/**
 * 获取存储键名
 * @param {string} key - 键名
 */
export function getStorageKey(key) {
  return storageConfig.keys[key] || key;
}

/**
 * 安全的localStorage操作工具
 */
export const storage = {
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(getStorageKey(key));
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('localStorage读取错误:', error);
      return defaultValue;
    }
  },
  
  set(key, value) {
    try {
      localStorage.setItem(getStorageKey(key), JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('localStorage写入错误:', error);
      return false;
    }
  },
  
  remove(key) {
    try {
      localStorage.removeItem(getStorageKey(key));
      return true;
    } catch (error) {
      console.error('localStorage删除错误:', error);
      return false;
    }
  },

  clear() {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('localStorage清空错误:', error);
      return false;
    }
  }
};
