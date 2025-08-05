/**
 * 开发环境代理配置
 */

const ENV = process.env.NODE_ENV || 'development';

// 不同环境的服务器地址
const SERVER_CONFIGS = {
  development: {
    localApi: 'http://localhost:8080',
    companyApi: 'http://test.xueduoduo.com.cn'
  },
  production: {
    localApi: 'http://localhost:8080',
    companyApi: 'https://api.xueduoduo.com.cn'
  },
  test: {
    localApi: 'http://test-backend.xueduoduo.com.cn',
    companyApi: 'http://test.xueduoduo.com.cn'
  }
};

const currentConfig = SERVER_CONFIGS[ENV] || SERVER_CONFIGS.development;

// 代理配置
const proxyConfig = {
  '/api': {
    target: currentConfig.localApi,
    changeOrigin: true,
    secure: false,
    logLevel: 'debug',
    pathRewrite: {
      '^/api': '/api'
    }
  },
  
  '/wisdom-user-client': {
    target: currentConfig.companyApi,
    changeOrigin: true,
    secure: false,
    logLevel: 'debug',
    pathRewrite: null
  },
  
  '/dpt-web': {
    target: currentConfig.companyApi,
    changeOrigin: true,
    secure: false,
    logLevel: 'debug'
  }
};

// 只使用CommonJS导出（setupProxy.js需要）
module.exports = {
  proxyConfig,
  currentConfig,
  ENV
};
