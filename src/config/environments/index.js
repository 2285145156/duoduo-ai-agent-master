// src/config/environments/index.js
/**
 * 环境配置管理器
 */

import { developmentConfig } from './development';
import { productionConfig } from './production';

const environmentConfigs = {
  development: developmentConfig,
  production: productionConfig,
  test: developmentConfig // test环境使用development配置
};

/**
 * 获取当前环境配置
 * @param {string} env - 环境名称
 * @returns {object} 环境配置对象
 */
export function getEnvironmentConfig(env) {
  const config = environmentConfigs[env];
  
  if (!config) {
    console.warn(`⚠️ 未找到环境配置: ${env}，使用默认开发环境配置`);
    return environmentConfigs.development;
  }
  
  return config;
}

/**
 * 获取所有可用环境
 * @returns {string[]} 环境名称数组
 */
export function getAvailableEnvironments() {
  return Object.keys(environmentConfigs);
}

/**
 * 检查环境是否存在
 * @param {string} env - 环境名称
 * @returns {boolean} 是否存在
 */
export function isValidEnvironment(env) {
  return env in environmentConfigs;
}

// 导出所有环境配置
export {
  developmentConfig,
  productionConfig
};