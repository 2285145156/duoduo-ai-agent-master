import axios from 'axios';
import { getApiConfig, getEndpointConfig } from '../config/api';
import { createLogger } from '../config/logger';

const apiConfig = getApiConfig();
const leaderboardEndpoint = getEndpointConfig('leaderboard');
const logger = createLogger('LeaderboardAPI');

// 创建axios实例
const leaderboardApi = axios.create({
  baseURL: leaderboardEndpoint.baseUrl,
  timeout: leaderboardEndpoint.timeout,
  headers: {
    ...apiConfig.headers.default,
    'Content-Type': 'application/json'
  },
});

// 响应拦截器
leaderboardApi.interceptors.response.use(
  response => response,
  error => {
    logger.error('排行榜API请求失败:', error);
    return Promise.reject(error);
  }
);

/**
 * 获取错题排行榜
 */
export const getErrorQuestionRanking = async (subject = '全部', limit = 20) => {
  try {
    logger.info('获取错题排行榜:', { subject, limit });

    const response = await leaderboardApi.get('/ranking', {
      params: { subject, limit }
    });

    logger.success('错题排行榜数据获取成功:', response.data);
    return response.data;
  } catch (error) {
    logger.error('获取错题排行榜失败:', error);
    return {
      ranking: [],
      totalQuestions: 0,
      subject: subject,
      limit: limit
    };
  }
};

/**
 * 获取题目详情
 */
export const getQuestionDetail = async (question, subject) => {
  try {
    logger.info('获取题目详情:', { question: question.substring(0, 50), subject });

    const response = await leaderboardApi.get('/question-detail', {
      params: { question, subject }
    });

    logger.success('题目详情获取成功:', response.data);
    return response.data;
  } catch (error) {
    logger.error('获取题目详情失败:', error);
    return {
      question: question,
      subject: subject,
      students: [],
      errorCount: 0
    };
  }
};

/**
 * 获取支持的学科列表
 */
export const getSupportedSubjects = async () => {
  try {
    const response = await leaderboardApi.get('/subjects');
    logger.success('学科列表获取成功:', response.data);
    return response.data;
  } catch (error) {
    logger.error('获取学科列表失败:', error);
    return {
      subjects: ['全部', '数学', '语文', '英语', '物理', '化学', '道德与法治', '历史']
    };
  }
}; 