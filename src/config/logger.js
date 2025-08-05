/**
 * 统一日志管理系统
 */

import { CONFIG } from './index';

/**
 * 日志级别
 */
const LOG_LEVELS = {
  ERROR: 0,
  WARN: 1,
  INFO: 2,
  DEBUG: 3
};

/**
 * 获取当前日志级别
 */
function getCurrentLogLevel() {
  if (CONFIG.app.environment === 'production') {
    return LOG_LEVELS.ERROR;
  }
  return LOG_LEVELS.DEBUG;
}

/**
 * 检查是否应该输出日志
 */
function shouldLog(level) {
  return level <= getCurrentLogLevel();
}

/**
 * 格式化组件名称
 */
function formatComponent(component) {
  return component ? `[${component}]` : '';
}

/**
 * 创建组件级日志器
 */
export function createLogger(component = '') {
  return {
    /**
     * 成功日志
     */
    success: (message, data = null) => {
      if (shouldLog(LOG_LEVELS.INFO)) {
        const logMessage = `✅ ${formatComponent(component)} ${message}`;
        data ? console.log(logMessage, data) : console.log(logMessage);
      }
    },

    /**
     * 信息日志
     */
    info: (message, data = null) => {
      if (shouldLog(LOG_LEVELS.INFO)) {
        const logMessage = `ℹ️ ${formatComponent(component)} ${message}`;
        data ? console.log(logMessage, data) : console.log(logMessage);
      }
    },

    /**
     * 警告日志
     */
    warn: (message, data = null) => {
      if (shouldLog(LOG_LEVELS.WARN)) {
        const logMessage = `⚠️ ${formatComponent(component)} ${message}`;
        data ? console.warn(logMessage, data) : console.warn(logMessage);
      }
    },

    /**
     * 错误日志
     */
    error: (message, error = null) => {
      if (shouldLog(LOG_LEVELS.ERROR)) {
        const logMessage = `❌ ${formatComponent(component)} ${message}`;
        error ? console.error(logMessage, error) : console.error(logMessage);
      }
    },

    /**
     * 调试日志
     */
    debug: (message, data = null) => {
      if (shouldLog(LOG_LEVELS.DEBUG)) {
        const logMessage = `🔍 ${formatComponent(component)} ${message}`;
        data ? console.log(logMessage, data) : console.log(logMessage);
      }
    },

    /**
     * API请求日志
     */
    api: {
      request: (method, url, data = null) => {
        if (shouldLog(LOG_LEVELS.DEBUG)) {
          console.log(`🚀 ${formatComponent(component)} API请求: ${method.toUpperCase()} ${url}`, data);
        }
      },
      response: (status, url, data = null) => {
        if (shouldLog(LOG_LEVELS.DEBUG)) {
          console.log(`📥 ${formatComponent(component)} API响应: ${status} ${url}`, data);
        }
      },
      error: (status, url, error) => {
        if (shouldLog(LOG_LEVELS.ERROR)) {
          console.error(`💥 ${formatComponent(component)} API错误: ${status} ${url}`, error);
        }
      }
    }
  };
}

/**
 * 全局日志器
 */
export const logger = createLogger('Global');

/**
 * 预定义的组件日志器
 */
export const loggers = {
  errorBank: createLogger('ErrorBank'),
  studyRecord: createLogger('StudyRecord'),
  studyPlan: createLogger('StudyPlan'),
  leaderboard: createLogger('Leaderboard'),
  userProfile: createLogger('UserProfile'),
  api: createLogger('API'),
  upload: createLogger('Upload'),
  auth: createLogger('Auth')
};

export default logger; 