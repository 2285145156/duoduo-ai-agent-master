/**
 * 性能监控工具
 * 用于测量和报告Core Web Vitals
 */

const reportWebVitals = (onPerfEntry) => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(onPerfEntry);
      getFID(onPerfEntry);
      getFCP(onPerfEntry);
      getLCP(onPerfEntry);
      getTTFB(onPerfEntry);
    }).catch(() => {
      // web-vitals库未安装时的fallback
      console.log('📊 Web Vitals监控未启用（web-vitals库未安装）');
    });
  }
};

export default reportWebVitals; 