import { getUploadConfig, getApiConfig } from './index';

/**
 * 文件上传配置 - 基于主配置文件
 * @deprecated 请使用主配置文件中的配置
 */

// 获取最新配置
const uploadConfig = getUploadConfig();
const apiConfig = getApiConfig();

// 为了向后兼容，保留原有的导出格式
export const UPLOAD_CONFIG = {
  // 是否使用七牛云上传
  USE_QINIU: uploadConfig.qiniu.enabled,
  
  // 本地上传配置
  LOCAL_UPLOAD: {
    maxSize: uploadConfig.limits.maxFileSize,
    allowedTypes: uploadConfig.limits.allowedTypes
  },
  
  // 七牛云配置
  QINIU_CONFIG: {
    maxSize: uploadConfig.qiniu.uploadConfig.maxSize,
    quality: uploadConfig.qiniu.uploadConfig.quality,
    maxWidth: uploadConfig.qiniu.uploadConfig.maxWidth,
    maxHeight: uploadConfig.qiniu.uploadConfig.maxHeight
  }
};

// 新的推荐用法 - 直接从主配置获取
export const getUploadConfigLegacy = () => ({
  qiniu: uploadConfig.qiniu,
  ocr: apiConfig.endpoints.ocr,
  isQiniuEnabled: uploadConfig.qiniu.enabled
});

// 获取七牛云配置
export const getQiniuConfig = () => uploadConfig.qiniu;

// 获取OCR配置
export const getOcrConfig = () => apiConfig.endpoints.ocr;

// 文件验证函数（向后兼容）
export const validateFile = (file) => {
  const errors = [];
  
  if (!file) {
    errors.push('文件不能为空');
    return { valid: false, errors };
  }
  
  // 检查文件大小
  if (file.size > uploadConfig.limits.maxFileSize) {
    const maxSizeMB = uploadConfig.limits.maxFileSize / 1024 / 1024;
    errors.push(`文件大小不能超过 ${maxSizeMB.toFixed(1)}MB`);
  }
  
  // 检查文件类型
  if (!uploadConfig.limits.allowedTypes.includes(file.type)) {
    errors.push(`文件类型不支持，仅支持: ${uploadConfig.limits.allowedTypes.join(', ')}`);
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
};

// 获取上传限制信息
export const getUploadLimits = () => uploadConfig.limits;

// 检查是否启用七牛云
export const isQiniuEnabled = () => uploadConfig.qiniu.enabled;

// 获取七牛云Token API路径
export const getQiniuTokenApi = () => uploadConfig.qiniu.tokenApi;

// 获取压缩配置
export const getCompressionConfig = () => uploadConfig.compression;

// 获取本地上传配置
export const getLocalUploadConfig = () => uploadConfig.local;

console.warn('⚠️ uploadConfig.js 已废弃，请使用主配置文件 src/config/index.js'); 