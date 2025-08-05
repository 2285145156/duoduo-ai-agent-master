/**
 * 生产环境配置
 */

export const productionConfig = {
  api: {
    endpoints: {
      local: {
        baseUrl: '/api'
      },
      company: {
        baseUrl: '/wisdom-user-client'
      },
      studentData: {
        baseUrl: '/api'
      },
      leaderboard: {
        baseUrl: '/api/leaderboard'
      }
    }
  },
  
  debug: false,
  logLevel: 'error',
  
  // 生产环境优化
  performance: {
    enableCaching: true,
    compressRequests: true
  }
};

export default productionConfig;
