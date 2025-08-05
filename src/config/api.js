// src/config/api.js
/**
 * API相关配置
 */

export const apiConfig = {
  // API端点配置
  endpoints: {
    // 本地后端API
    local: {
      baseUrl: '/api',
      timeout: 60000,
      retryCount: 3,
      retryDelay: 1000
    },
    
    // 公司API服务
    company: {
      baseUrl: '/wisdom-user-client',
      timeout: 30000,
      retryCount: 2,
      retryDelay: 1000
    },
    
    // 学生数据API
    studentData: {
      baseUrl: '/api',
      timeout: 10000,
      retryCount: 3
    },
    
    // 排行榜API
    leaderboard: {
      baseUrl: '/api/leaderboard',
      timeout: 10000,
      retryCount: 2
    },
    
    // OCR识别API
    ocr: {
      baseUrl: '/api',
      timeout: 60000,
      retryCount: 1,
      maxFileSize: 10 * 1024 * 1024 // 10MB
    }
  },

  // 具体API路径
  paths: {
    // OCR相关
    ocrSolve: '/ocr/solve',
    ocrImages: '/ocr/images',
    
    // 用户相关
    userDetail: '/user/detail',
    userSettings: '/user/settings',
    
    // 学生数据
    studentData: '/student-data',
    studyRecords: '/student-data/study-records',
    studyStats: '/student-data/study-stats',
    studyPlans: '/student-data/study-plans',
    
    // 排行榜
    leaderboard: '/ranking',
    
    // 七牛云
    qiniuToken: '/file/getQiNiuAccessToken'
  },

  // 请求头配置
  headers: {
    default: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    upload: {
      'Content-Type': 'multipart/form-data'
    }
  },

  // 响应状态码
  statusCodes: {
    success: 200,
    created: 201,
    badRequest: 400,
    unauthorized: 401,
    forbidden: 403,
    notFound: 404,
    serverError: 500
  }
};

/**
 * 获取API配置
 */
export function getApiConfig() {
  return apiConfig;
}

/**
 * 获取完整API URL
 * @param {string} endpoint - 端点类型 (local|company|studentData|leaderboard|ocr)
 * @param {string} path - API路径
 */
export function getApiUrl(endpoint, path) {
  const endpointConfig = apiConfig.endpoints[endpoint];
  if (!endpointConfig) {
    throw new Error(`未知的API端点: ${endpoint}`);
  }
  
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${endpointConfig.baseUrl}${cleanPath}`;
}

/**
 * 获取端点配置
 * @param {string} endpoint - 端点类型
 */
export function getEndpointConfig(endpoint) {
  return apiConfig.endpoints[endpoint];
}
