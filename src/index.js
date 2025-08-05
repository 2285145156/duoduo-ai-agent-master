import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { initConfig } from './config';

// 在应用启动前初始化配置
try {
  initConfig();
  console.log('🚀 EduHui应用配置初始化完成');
} catch (error) {
  console.error('❌ 配置初始化失败:', error);
  // 可以在这里显示错误页面或提示用户
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals(); 