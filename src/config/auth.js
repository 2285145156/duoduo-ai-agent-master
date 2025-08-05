/**
 * 用户认证相关配置
 */

export const authConfig = {
  // 存储配置
  storageKey: 'eduhui_sign',
  userIdKey: 'currentUserId',
  
  // URL参数名
  userIdParams: ['userid', 'userId', 'user_id', 'uid'],
  
  // 会话配置
  session: {
    timeout: 24 * 60 * 60 * 1000, // 24小时
    refreshThreshold: 2 * 60 * 60 * 1000, // 2小时前刷新
    maxRetries: 3
  },

  // 必需的用户参数
  requiredParams: ['userId', 'schoolCode', 'userType'],
  
  // 用户类型
  userTypes: {
    student: 'student',
    teacher: 'teacher',
    admin: 'admin'
  },

  // 客户端标识
  clientInfo: {
    package: 'com.xueduoduo.ddet.tree.h5',
    version: '1.0',
    appType: 'H5'
  }
};

/**
 * 获取认证配置
 */
export function getAuthConfig() {
  return authConfig;
}

/**
 * 获取认证token的存储键
 */
export function getAuthStorageKey() {
  return authConfig.storageKey;
}

/**
 * 获取用户ID的存储键
 */
export function getUserIdStorageKey() {
  return authConfig.userIdKey;
}

/**
 * 检查用户类型是否有效
 * @param {string} userType - 用户类型
 */
export function isValidUserType(userType) {
  return Object.values(authConfig.userTypes).includes(userType);
}
