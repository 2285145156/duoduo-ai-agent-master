/**
 * 配置调试和验证工具
 */

import { CONFIG } from './index';

/**
 * 输出配置概览
 */
export function logConfigOverview() {
  console.group('📋 EduHui配置概览');
  
  console.log('🔧 应用信息:');
  console.table({
    名称: CONFIG.app.name,
    版本: CONFIG.app.version,
    环境: CONFIG.app.environment
  });
  
  console.log('🌐 API端点:');
  console.table(Object.keys(CONFIG.api.endpoints).reduce((acc, key) => {
    acc[key] = CONFIG.api.endpoints[key].baseUrl;
    return acc;
  }, {}));
  
  console.log('📤 上传配置:');
  console.table({
    七牛云: CONFIG.upload.qiniu.enabled ? '启用' : '禁用',
    最大文件大小: `${CONFIG.upload.limits.maxFileSize / 1024 / 1024}MB`,
    支持格式: CONFIG.upload.limits.allowedTypes.join(', ')
  });
  
  console.log('🔐 认证配置:');
  console.table({
    存储键: CONFIG.auth.storageKey,
    用户ID参数: CONFIG.auth.userIdParams.join(', '),
    客户端包名: CONFIG.auth.clientInfo.package
  });
  
  console.groupEnd();
}

/**
 * 验证配置完整性
 */
export function validateAllConfigs() {
  const errors = [];
  const warnings = [];
  
  // 验证API配置
  if (!CONFIG.api.endpoints.local.baseUrl) {
    errors.push('本地API端点未配置');
  }
  
  if (!CONFIG.api.endpoints.company.baseUrl) {
    errors.push('公司API端点未配置');
  }
  
  // 验证上传配置
  if (CONFIG.upload.qiniu.enabled && !CONFIG.upload.qiniu.tokenApi) {
    errors.push('七牛云已启用但Token API未配置');
  }
  
  if (CONFIG.upload.limits.maxFileSize <= 0) {
    errors.push('文件大小限制配置无效');
  }
  
  // 验证认证配置
  if (!CONFIG.auth.storageKey) {
    errors.push('认证存储键未配置');
  }
  
  if (CONFIG.auth.userIdParams.length === 0) {
    warnings.push('用户ID参数列表为空');
  }
  
  // 输出结果
  if (errors.length > 0) {
    console.error('❌ 配置验证失败:', errors);
    return { valid: false, errors, warnings };
  }
  
  if (warnings.length > 0) {
    console.warn('⚠️ 配置警告:', warnings);
  }
  
  console.log('✅ 配置验证通过');
  return { valid: true, errors: [], warnings };
}

/**
 * 获取配置使用统计
 */
export function getConfigUsageStats() {
  return {
    totalEndpoints: Object.keys(CONFIG.api.endpoints).length,
    totalPaths: Object.keys(CONFIG.api.paths).length,
    totalSubjects: CONFIG.ui.subjects.length,
    qiniuEnabled: CONFIG.upload.qiniu.enabled,
    authMethodsCount: CONFIG.auth.userIdParams.length
  };
}

/**
 * 导出配置到JSON（用于调试）
 */
export function exportConfigToJSON() {
  return JSON.stringify(CONFIG, null, 2);
} 