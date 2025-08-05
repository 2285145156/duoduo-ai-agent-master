const { createProxyMiddleware } = require('http-proxy-middleware');
const { proxyConfig, currentConfig, ENV } = require('./config/proxy.js');

module.exports = function(app) {
  console.log('🟢 setupProxy.js 正在加载...');
  console.log(`📋 运行环境: ${ENV}`);
  console.log('📋 服务器配置:', currentConfig);
  
  // 遍历代理配置
  Object.entries(proxyConfig).forEach(([path, config]) => {
    console.log(`📌 配置代理: ${path} -> ${config.target}`);
    
    app.use(path, createProxyMiddleware({
      ...config,
      onProxyReq: (proxyReq, req, res) => {
        console.log(`🚀 ${path}代理: ${req.method} ${req.url} -> ${config.target}${req.url}`);
      },
      onError: (err, req, res) => {
        console.error(`❌ ${path}代理错误: ${err.message}`);
      }
    }));
  });
  
  // 配置代理到公司API
  app.use(
    '/wisdom-user-client',
    createProxyMiddleware({
      target: 'http://test.xueduoduo.com.cn',
      changeOrigin: true,
      pathRewrite: {
        '^/wisdom-user-client': '/wisdom-user-client'  // 保持路径不变
      },
      onProxyReq: (proxyReq, req) => {
        const fullUrl = `${req.method} ${proxyReq.path}`;
        console.log('🚀 转发请求:', fullUrl);
      },
      onProxyRes: (proxyRes, req) => {
        console.log(`✅ 收到响应: ${proxyRes.statusCode} <- ${req.method} ${req.url}`);
      },
      onError: (err, req) => {
        console.error(`❌ 代理错误: ${req.method} ${req.url}`, err.message);
      }
    })
  );
  
  console.log('✅ 所有代理配置完成');
};
  
