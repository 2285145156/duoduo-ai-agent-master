/**
 * EduHui前端统一配置管理中心
 * 所有配置的唯一入口，其他文件不应包含任何硬编码配置
 */

import { apiConfig, getEndpointConfig as getApiEndpointConfig } from './api';
import { uiConfig, getAllSubjects, getSubjectStyle, getResultStyle } from './ui';
import { storageConfig } from './storage';
import { uploadConfig } from './upload';
import { authConfig } from './auth';
import { constants } from './constants';
import { getEnvironmentConfig } from './environments';

// 获取当前环境
const NODE_ENV = process.env.NODE_ENV || 'development';
const envConfig = getEnvironmentConfig(NODE_ENV);

/**
 * 深度合并配置对象
 */
function deepMerge(target, source) {
  const result = { ...target };
  for (const key in source) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      result[key] = deepMerge(result[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  return result;
}

/**
 * 创建最终配置对象
 */
function createConfig() {
  const baseConfig = {
    // 应用基础信息
    app: {
      name: 'EduHui',
      version: '1.0.0',
      description: 'AI智能教育助手',
      environment: NODE_ENV
    },
    
    // 各模块配置
    api: apiConfig,
    ui: uiConfig,
    storage: storageConfig,
    upload: uploadConfig,
    auth: authConfig,
    constants: constants
  };

  // 与环境配置合并
  return deepMerge(baseConfig, envConfig);
}

// 创建配置实例
export const CONFIG = createConfig();

/**
 * 配置验证
 */
export function validateConfig() {
  const errors = [];

  // 验证必需的配置项
  if (!CONFIG.api?.endpoints?.local?.baseUrl) {
    errors.push('API本地端点未配置');
  }

  if (!CONFIG.auth?.storageKey) {
    errors.push('认证存储键未配置');
  }

  if (!CONFIG.upload?.qiniu?.tokenApi) {
    errors.push('七牛云Token API未配置');
  }

  if (errors.length > 0) {
    console.error('❌ 配置验证失败:', errors);
    throw new Error(`配置验证失败: ${errors.join(', ')}`);
  }

  console.log('✅ 配置验证通过');
  return true;
}

/**
 * 初始化配置系统
 */
export function initConfig() {
  console.log('🔧 初始化EduHui配置系统...');
  console.log(`📋 运行环境: ${NODE_ENV}`);
  console.log(`📋 应用版本: ${CONFIG.app.version}`);
  
  // 验证配置
  validateConfig();
  
  // 输出关键配置信息（仅开发环境）
  if (NODE_ENV === 'development') {
    console.log('📋 配置概览:', {
      api: {
        local: CONFIG.api.endpoints.local.baseUrl,
        company: CONFIG.api.endpoints.company.baseUrl
      },
      upload: {
        qiniuEnabled: CONFIG.upload.qiniu.enabled,
        maxFileSize: `${CONFIG.upload.limits.maxFileSize / 1024 / 1024}MB`
      }
    });
  }
  
  return CONFIG;
}

/**
 * 快捷访问函数
 */
export const getApiConfig = () => CONFIG.api;
export const getUIConfig = () => CONFIG.ui;
export const getStorageConfig = () => CONFIG.storage;
export const getUploadConfig = () => CONFIG.upload;
export const getAuthConfig = () => CONFIG.auth;
export const getConstants = () => CONFIG.constants;

// 重新导出API相关函数
export const getEndpointConfig = getApiEndpointConfig;

// 重新导出UI相关函数
export { getAllSubjects, getSubjectStyle, getResultStyle };

/**
 * 获取默认科目
 * @returns {object} 默认科目对象
 */
export function getDefaultSubject() {
  const subjects = uiConfig.subjects;
  return subjects[uiConfig.defaultSubjectIndex] || subjects[0];
}

// 默认导出
export default CONFIG;