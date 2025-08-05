// src/config/environments/development.js
export const developmentConfig = {
  api: {
    endpoints: {
      local: {
        baseUrl: '/api' // 通过代理访问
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
  
  debug: true,
  logLevel: 'debug',
  
  // 开发环境特定配置
  devtools: {
    enabled: true,
    showConfigLog: true
  }
};

export default developmentConfig;
