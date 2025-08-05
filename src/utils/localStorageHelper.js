// 临时本地存储工具 - 替代已删除的 mockApi
import { getConstants } from '../config/constants';

const constants = getConstants();

class LocalStorageHelper {
  constructor() {
    this.prefix = 'eduhui_';
  }

  // 生成存储键
  getKey(type, suffix = '') {
    return `${this.prefix}${type}${suffix ? '_' + suffix : ''}`;
  }

  // 保存错题数据
  async saveErrorBank(errorQuestion) {
    try {
      const key = this.getKey('errorBank');
      const existing = this.getFromStorage(key) || [];
      
      // 添加ID和时间戳
      const newQuestion = {
        id: Date.now(),
        ...errorQuestion,
        addedAt: new Date().toISOString()
      };
      
      existing.push(newQuestion);
      localStorage.setItem(key, JSON.stringify(existing));
      
      console.log(constants.CONSOLE_MESSAGES.ERROR_BANK_SAVE_SUCCESS);
      return { success: true, message: constants.LOCAL_STORAGE_MESSAGES.ERROR_BANK_SAVE_SUCCESS };
    } catch (error) {
      console.error(constants.CONSOLE_MESSAGES.ERROR_BANK_SAVE_FAILED, error);
      return { success: false, message: error.message };
    }
  }

  // 保存学习记录
  async saveStudyRecord(studyRecord) {
    try {
      const key = this.getKey('studyRecords');
      const existing = this.getFromStorage(key) || [];
      
      // 添加ID和时间戳
      const newRecord = {
        id: Date.now(),
        ...studyRecord,
        timestamp: new Date().toISOString()
      };
      
      existing.push(newRecord);
      localStorage.setItem(key, JSON.stringify(existing));
      
      console.log(constants.CONSOLE_MESSAGES.STUDY_RECORD_SAVE_SUCCESS);
      return { success: true, message: constants.LOCAL_STORAGE_MESSAGES.STUDY_RECORD_SAVE_SUCCESS };
    } catch (error) {
      console.error(constants.CONSOLE_MESSAGES.STUDY_RECORD_SAVE_FAILED, error);
      return { success: false, message: error.message };
    }
  }

  // 从存储中获取数据
  getFromStorage(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error(constants.CONSOLE_MESSAGES.LOCAL_STORAGE_READ_FAILED, error);
      return [];
    }
  }

  // 获取错题库
  getErrorBank() {
    const key = this.getKey('errorBank');
    return this.getFromStorage(key) || [];
  }

  // 获取学习记录
  getStudyRecords() {
    const key = this.getKey('studyRecords');
    return this.getFromStorage(key) || [];
  }

  // 清除所有数据
  clearAll() {
    const keys = Object.keys(localStorage).filter(key => key.startsWith(this.prefix));
    keys.forEach(key => localStorage.removeItem(key));
    console.log('✅ 已清除所有本地数据');
  }
}

// 创建单例实例
const localStorageHelper = new LocalStorageHelper();
export default localStorageHelper; 