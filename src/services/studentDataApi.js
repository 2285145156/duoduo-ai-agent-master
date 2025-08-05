import axios from 'axios';
import { getCurrentUserIdForApi } from '../utils/userManager';
import { getApiConfig, getEndpointConfig } from '../config/api';
import { createLogger } from '../config/logger';

// 获取API配置
const apiConfig = getApiConfig();
const studentDataEndpoint = getEndpointConfig('studentData');

// 创建专门用于学生数据的axios实例
const apiClient = axios.create({
  baseURL: studentDataEndpoint.baseUrl,
  timeout: studentDataEndpoint.timeout,
  headers: apiConfig.headers.default,
});

// 创建服务日志器
const logger = createLogger('StudentDataAPI');

// 请求拦截器
apiClient.interceptors.request.use(
  config => {
    logger.api.request(config.method?.toUpperCase(), config.url, config.data);
    return config;
  },
  error => {
    logger.error('请求拦截器错误:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
apiClient.interceptors.response.use(
  response => {
    logger.api.response(response.status, response.config.url, response.data);
    return response;
  },
  error => {
    logger.api.error(error.response?.status || 'Network', error.config?.url || 'Unknown', error);
    return Promise.reject(error);
  }
);

/**
 * 获取用户统计数据
 */
export const getUserStats = async (studentId) => {
  try {
    logger.info('获取用户统计数据:', studentId);
    const response = await apiClient.get(apiConfig.paths.studentData + '/user-stats', {
      params: { studentId }
    });
    logger.success('用户统计数据获取成功:', response.data);
    return response.data;
  } catch (error) {
    logger.error('获取用户统计数据失败:', error);
    throw error;
  }
};

/**
 * 保存学生数据到后端（增强错误处理）
 */
export const saveStudentData = async (studentId, dataType, data) => {
  try {
    logger.info('保存学生数据:', { studentId, dataType, dataLength: data.length });
    
    // 验证数据
    if (!studentId || !dataType || !Array.isArray(data)) {
      throw new Error('参数验证失败：studentId、dataType和data都是必需的');
    }
    
    const requestData = {
      studentId: studentId,
      dataType: dataType,
      data: JSON.stringify(data)
    };
    
    logger.debug('请求数据:', requestData);
    
    const response = await apiClient.post(apiConfig.paths.studentData + '/save', requestData);
    logger.success('学生数据保存成功:', response.data);
    return response.data;
  } catch (error) {
    logger.error('保存学生数据失败:', error);
    
    // 提供更详细的错误信息
    if (error.response) {
      const status = error.response.status;
      const errorMessage = error.response.data || '未知服务器错误';
      throw new Error(`服务器错误 (${status}): ${errorMessage}`);
    } else if (error.request) {
      throw new Error('网络连接失败，请检查网络连接');
    } else {
      throw new Error(`请求配置错误: ${error.message}`);
    }
  }
};

/**
 * 从后端获取学生数据
 */
export const getStudentData = async (studentId, dataType) => {
  try {
    logger.info('获取学生数据:', { studentId, dataType });
    
    const response = await apiClient.get(apiConfig.paths.studentData + '/get', {
      params: {
        studentId: studentId,
        dataType: dataType
      }
    });
    
    logger.success('学生数据获取成功:', response.data);
    
    // 解析返回的数据
    const parsedData = JSON.parse(response.data.data);
    return parsedData;
  } catch (error) {
    logger.error('获取学生数据失败:', error);
    throw error;
  }
};

/**
 * 保存单个学习记录
 */
export const saveSingleStudyRecord = async (recordData) => {
  try {
    logger.info('保存单个学习记录:', recordData);
    const response = await apiClient.post(apiConfig.paths.studentData + '/save-single-record', recordData);
    logger.success('单个学习记录保存成功:', response.data);
    return response.data;
  } catch (error) {
    logger.error('保存单个学习记录失败:', error);
    throw error;
  }
};

// 学习记录相关API
export const studyRecordsApi = {
  get: async (studentId) => {
    const userId = studentId || getCurrentUserIdForApi();
    logger.info('获取学习记录，用户ID:', userId);
    return await getStudentData(userId, 'studyRecords');
  },
  save: async (data, studentId) => {
    const userId = studentId || getCurrentUserIdForApi();
    logger.info('保存学习记录，用户ID:', userId);
    return await saveStudentData(userId, 'studyRecords', data);
  },
  saveSingle: async (recordData) => {
    return await saveSingleStudyRecord(recordData);
  }
};

// 错题本相关API
export const errorBankApi = {
  get: async (studentId) => {
    const userId = studentId || getCurrentUserIdForApi();
    logger.info('获取错题本，用户ID:', userId);
    return await getStudentData(userId, 'errorBank');
  },
  save: async (data, studentId) => {
    const userId = studentId || getCurrentUserIdForApi();
    logger.info('保存错题本，用户ID:', userId);
    return await saveStudentData(userId, 'errorBank', data);
  }
};

// 学习计划相关API
export const studyPlansApi = {
  get: async (studentId) => {
    const userId = studentId || getCurrentUserIdForApi();
    logger.info('获取学习计划，用户ID:', userId);
    return await getStudentData(userId, 'studyPlans');
  },
  save: async (data, studentId) => {
    const userId = studentId || getCurrentUserIdForApi();
    logger.info('保存学习计划，用户ID:', userId);
    return await saveStudentData(userId, 'studyPlans', data);
  },
  savePlan: async (userId, planData) => {
    // 修复：直接保存单个计划，不添加字符串id
    try {
      const existingPlans = await getStudentData(userId, 'studyPlans') || [];
      // 不要添加id字段，让后端数据库自动生成
      const updatedPlans = [...existingPlans, planData];
      return await saveStudentData(userId, 'studyPlans', updatedPlans);
    } catch (error) {
      // 如果没有现有数据，创建新数组
      return await saveStudentData(userId, 'studyPlans', [planData]);
    }
  },
  deletePlan: async (userId, planId) => {
    try {
      logger.info('删除学习计划，用户ID:', userId, '计划ID:', planId);
      
      // 使用正确的完整API路径
      const response = await apiClient.delete(`${apiConfig.paths.studentData}/delete-plan/${planId}`);
      
      if (response.status !== 200) {
        throw new Error(`删除失败: ${response.status}`);
      }
      
      logger.success('学习计划删除成功:', response.data);
      return response.data;
    } catch (error) {
      logger.error('删除学习计划失败:', error);
      throw error;
    }
  }
};

// 用户设置相关API
export const userSettingsApi = {
  get: async (studentId) => {
    const userId = studentId || getCurrentUserIdForApi();
    logger.info('获取用户设置，用户ID:', userId);
    return await getStudentData(userId, 'userSettings');
  },
  save: async (data, studentId) => {
    const userId = studentId || getCurrentUserIdForApi();
    logger.info('保存用户设置，用户ID:', userId);
    return await saveStudentData(userId, 'userSettings', data);
  }
};

// 修复：将默认导出赋值给变量
const studentDataApiService = {
  getUserStats,
  saveStudentData,
  getStudentData,
  saveSingleStudyRecord,
  studyRecordsApi,
  errorBankApi,
  studyPlansApi,
  userSettingsApi
};

export default studentDataApiService;