/**
 * 文件上传相关配置
 */

export const uploadConfig = {
  // 文件限制
  limits: {
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/jpg'],
    maxFiles: 1
  },

  // 七牛云配置
  qiniu: {
    enabled: true,
    tokenApi: '/file/getQiNiuAccessToken',
    region: 'z0', // 华东区域
    uploadConfig: {
      maxSize: 10 * 1024 * 1024, // 10MB
      quality: 0.92,
      maxWidth: 2000,
      maxHeight: 2000,
      progressive: true
    },
    retryConfig: {
      max: 3,
      interval: 1000
    }
  },

  // 本地上传配置
  local: {
    enabled: true, // 作为备用方案
    uploadDir: '/uploads/images/',
    baseUrl: '/api/ocr/images/'
  },

  // 图片压缩配置
  compression: {
    enabled: true,
    quality: 0.8,
    maxWidth: 1920,
    maxHeight: 1080
  }
};

/**
 * 获取上传配置
 */
export function getUploadConfig() {
  return uploadConfig;
}

/**
 * 验证文件是否符合上传要求
 * @param {File} file - 文件对象
 */
export function validateUploadFile(file) {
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
}
