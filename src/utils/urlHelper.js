// src/utils/urlHelper.js
import userManager from './userManager';
import { getAuthConfig } from '../config';

// 获取认证配置
const authConfig = getAuthConfig();

/**
 * URL处理辅助工具
 */
const urlHelper = {
  /**
   * 检查是否有有效的用户ID
   */
  hasValidUserId() {
    return userManager.hasValidUserId();
  },

  /**
   * 构建包含用户ID的URL
   * @param {string} baseUrl - 基础URL
   * @param {string} userId - 用户ID（可选）
   */
  buildUrlWithUserId(baseUrl = '', userId = null) {
    try {
      const currentUserId = userId || userManager.getCurrentUserId();
      if (!currentUserId) {
        return baseUrl;
      }

      const separator = baseUrl.includes('?') ? '&' : '?';
      return `${baseUrl}${separator}${authConfig.userIdParams[0]}=${currentUserId}`;
    } catch (error) {
      console.error('构建URL失败:', error);
      return baseUrl;
    }
  },

  /**
   * 导航到指定URL并保持用户ID参数
   * @param {string} url - 目标URL
   */
  navigateWithUserId(url) {
    try {
      const urlWithUserId = this.buildUrlWithUserId(url);
      window.history.pushState({}, '', urlWithUserId);
    } catch (error) {
      console.error('导航失败:', error);
      this.showInvalidAccessWarning();
    }
  },

  /**
   * 显示无效访问警告
   */
  showInvalidAccessWarning() {
    userManager.showUserIdError();
  },

  /**
   * 从URL中提取用户ID
   */
  extractUserIdFromCurrentUrl() {
    return userManager.extractUserIdFromUrl();
  },

  /**
   * 验证当前URL的用户ID
   */
  validateCurrentUrl() {
    return userManager.validateAndSetUserId();
  },

  /**
   * 获取当前页面的查询参数
   * @param {string} paramName - 参数名称
   */
  getQueryParam(paramName) {
    const searchParams = new URLSearchParams(window.location.search);
    return searchParams.get(paramName);
  },

  /**
   * 设置查询参数
   * @param {string} paramName - 参数名称
   * @param {string} paramValue - 参数值
   * @param {boolean} navigate - 是否立即导航
   */
  setQueryParam(paramName, paramValue, navigate = false) {
    const url = new URL(window.location);
    url.searchParams.set(paramName, paramValue);
    
    if (navigate) {
      window.history.pushState({}, '', url.toString());
    }
    
    return url.toString();
  },

  /**
   * 移除查询参数
   * @param {string} paramName - 参数名称
   * @param {boolean} navigate - 是否立即导航
   */
  removeQueryParam(paramName, navigate = false) {
    const url = new URL(window.location);
    url.searchParams.delete(paramName);
    
    if (navigate) {
      window.history.pushState({}, '', url.toString());
    }
    
    return url.toString();
  }
};

export default urlHelper;