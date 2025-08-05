import axios from 'axios';
import { createLogger } from '../config/logger';

const logger = createLogger('UserAPI');

// 创建API客户端实例
const client = axios.create({
  baseURL: '/wisdom-user-client',  // 只写到代理能识别的前缀
  timeout: 30000,
  headers: { 
    'Accept': 'application/json'
  }
});

/**
 * 根据用户ID获取用户详细信息
 */
export const getUserDetailById = async (userId) => {
  try {
    logger.info('开始获取用户详情, userId:', userId);

    const response = await client.post(
      '/user/getUserDetailById',  // 正确的API路径
      null,  // body为空
      {
        params: {
          clientPackage: 'com.xueduoduo.database.pc',
          menuType: 'TYPE_WEB',
          userId: userId,
          appType: 'pc',
          clientVersion: '1.0.0'
        }
      }
    );

    logger.success('获取用户详情成功:', response.data);
    return response.data;
    
  } catch (error) {
    logger.error('获取用户详情失败:', error.message);
    
    // 如果是404错误，提供调试建议
    if (error.response?.status === 404) {
      logger.warn('收到404响应，建议直接测试后端API:', 
        `curl -i -X POST "http://test.xueduoduo.com.cn/wisdom-user-client/user/getUserDetailById?clientPackage=com.xueduoduo.database.pc&menuType=TYPE_WEB&userId=${userId}&appType=pc&clientVersion=1.0.0"`
      );
    }

    // 降级处理：返回基础用户信息
    return {
      success: true,
      resultCode: 200,
      data: {
        userId: userId,
        userName: `学生_${userId.slice(-4)}`,
        userCode: userId.slice(-4),
        schoolName: '默认学校',
        grade: '未知年级',
        className: '未知班级',
        userType: 'student',
        userStatus: 'NORMAL'
      }
    };
  }
};

// 添加请求拦截器，用于调试
client.interceptors.request.use(
  config => {
    // 记录完整请求URL（包含query参数）
    const fullUrl = `${config.baseURL}${config.url}${config.params ? '?' + new URLSearchParams(config.params).toString() : ''}`;
    logger.debug('发送请求:', {
      method: config.method?.toUpperCase(),
      url: fullUrl
    });
    return config;
  }
);

// 创建API服务对象
const userApiService = {
  getUserDetailById
};

export default userApiService; 