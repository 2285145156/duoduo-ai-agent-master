/**
 * 统一的用户ID管理器
 * 确保整个应用使用一致的用户ID获取逻辑
 */

import { getAuthConfig, getStorageConfig } from '../config';
import { getConstants } from '../config/constants';

// 获取配置
const authConfig = getAuthConfig();
const storageConfig = getStorageConfig();
const constants = getConstants();

class UserManager {
  constructor() {
    this.currentUserId = null;
    this.isValidated = false;
  }

  /**
   * 从URL参数获取用户ID
   */
  extractUserIdFromUrl() {
    const searchParams = new URLSearchParams(window.location.search);
    // 使用配置中定义的参数名格式
    for (const param of authConfig.userIdParams) {
      const userId = searchParams.get(param);
      if (userId) return userId;
    }
    return null;
  }

  /**
   * 获取当前用户ID（严格模式，无默认值）
   */
  getCurrentUserId() {
    if (!this.isValidated) {
      this.validateAndSetUserId();
    }
    
    if (!this.currentUserId) {
      throw new Error(constants.USER_MANAGER_ERRORS.INVALID_USER_ID);
    }
    
    return this.currentUserId;
  }

  /**
   * 验证并设置用户ID
   */
  validateAndSetUserId() {
    const userId = this.extractUserIdFromUrl();
    
    if (!userId || userId.trim().length === 0) {
      this.isValidated = false;
      this.currentUserId = null;
      console.error(constants.LOG_MESSAGES.USER_ID_NOT_FOUND);
      return false;
    }

    // 验证用户ID格式（可根据实际需求调整）
    if (!this.isValidUserIdFormat(userId)) {
      this.isValidated = false;
      this.currentUserId = null;
      console.error(constants.CONSOLE_MESSAGES.USER_ID_FORMAT_INVALID, userId);
      return false;
    }

    this.currentUserId = userId.trim();
    this.isValidated = true;
    console.log(constants.LOG_MESSAGES.USER_ID_SUCCESS, this.currentUserId);
    return true;
  }

  /**
   * 验证用户ID格式
   */
  isValidUserIdFormat(userId) {
    // 可根据实际用户ID格式调整验证规则
    // 例如：STU开头 + 8位数字，或其他格式
    return userId && userId.length >= 3; // 最基本的验证
  }

  /**
   * 检查当前是否有有效的用户ID
   */
  hasValidUserId() {
    try {
      return !!this.getCurrentUserId();
    } catch {
      return false;
    }
  }

  /**
   * 强制重新验证用户ID（用于URL变化时）
   */
  revalidate() {
    this.isValidated = false;
    this.currentUserId = null;
    return this.validateAndSetUserId();
  }

  /**
   * 构建包含用户ID的URL
   */
  buildUrlWithUserId(path = '') {
    const userId = this.getCurrentUserId();
    const separator = path.includes('?') ? '&' : '?';
    return `${path}${separator}${authConfig.userIdParams[0]}=${userId}`;
  }

  /**
   * 显示用户ID错误提示
   */
  showUserIdError() {
    const currentUrl = window.location.href;
    console.error('当前URL:', currentUrl);
    
    const paramExamples = authConfig.userIdParams.map(param => `?${param}=您的用户ID`).join('\n• ');
    
    alert(`⚠️ 访问错误：未找到有效的用户标识
    
请确保访问链接包含正确的用户参数：
• ${paramExamples}

当前URL: ${currentUrl}

请联系管理员获取正确的访问链接。`);
  }

  /**
   * 获取调试信息
   */
  getDebugInfo() {
    return {
      currentUrl: window.location.href,
      search: window.location.search,
      extractedUserId: this.extractUserIdFromUrl(),
      currentUserId: this.currentUserId,
      isValidated: this.isValidated,
      hasValidUserId: this.hasValidUserId(),
      supportedParams: authConfig.userIdParams
    };
  }
}

// 创建全局实例
const userManager = new UserManager();

/**
 * 专门用于API调用的用户ID获取方法
 * 优先从localStorage获取，fallback到URL参数
 */
export const getCurrentUserIdForApi = () => {
  try {
    // 优先从localStorage获取
    const storedUserId = localStorage.getItem(storageConfig.keys.userId);
    if (storedUserId && storedUserId.trim().length > 0) {
      console.log(constants.CONSOLE_MESSAGES.USER_ID_FROM_STORAGE, storedUserId);
      return storedUserId;
    }
    
    // fallback到URL参数
    const urlUserId = userManager.getCurrentUserId();
    console.log(constants.CONSOLE_MESSAGES.USER_ID_FROM_URL, urlUserId);
    
    // 同时保存到localStorage
    localStorage.setItem(storageConfig.keys.userId, urlUserId);
    
    return urlUserId;
  } catch (error) {
    console.error(constants.CONSOLE_MESSAGES.API_USER_ID_FAILED, error);
    userManager.showUserIdError();
    throw error;
  }
};

// 同时导出 userManager 和 default
export { userManager };
export default userManager;
