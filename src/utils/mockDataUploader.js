import mockApiService from '../services/mockApi';
import { getConstants } from '../config/constants';

const constants = getConstants();

/**
 * 上传学习记录示例
 */
export const uploadStudyRecordExample = async () => {
  try {
    const studyRecord = {
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().split(' ')[0].substring(0, 5),
      subject: constants.SUBJECTS[0],
      question: constants.MOCK_DATA.SAMPLE_QUESTION,
      answer: 'x = 2',
      explanation: '移项得：2x = 7 - 3 = 4，所以 x = 4 ÷ 2 = 2',
      imageUrl: '/images/example.png',
      result: constants.ANSWER_RESULTS[0],
      addedToErrorBank: false
    };

    const result = await mockApiService.saveStudyRecord(studyRecord);
    console.log(constants.MOCK_DATA.UPLOAD_SUCCESS_RECORDS, result);
    return result;
  } catch (error) {
    console.error(constants.MOCK_DATA.UPLOAD_FAILED_RECORDS, error);
    throw error;
  }
};

/**
 * 上传错题示例
 */
export const uploadErrorBankExample = async () => {
  try {
    const errorQuestion = {
      subject: constants.SUBJECTS[1],
      question: constants.MOCK_DATA.SAMPLE_PHYSICS_QUESTION,
      answer: 'v = √(2gh)',
      explanation: '根据能量守恒定律，mgh = ½mv²，解得v = √(2gh)',
      imageUrl: '/images/physics-error.png',
      difficulty: constants.DEFAULT_TEXTS.MEDIUM_DIFFICULTY,
      reviewCount: 0
    };

    const result = await mockApiService.saveErrorBank(errorQuestion);
    console.log(constants.MOCK_DATA.UPLOAD_SUCCESS_ERROR, result);
    return result;
  } catch (error) {
    console.error(constants.MOCK_DATA.UPLOAD_FAILED_ERROR, error);
    throw error;
  }
};

/**
 * 上传学习计划示例
 */
export const uploadStudyPlanExample = async () => {
  try {
    const studyPlan = {
      title: constants.MOCK_DATA.SAMPLE_PLAN_TITLE,
      subject: constants.SUBJECTS[0],
      target: constants.MOCK_DATA.SAMPLE_PLAN_TARGET,
      totalQuestions: 100,
      progress: 25,
      deadline: '2024-12-30',
      status: 'active',
      type: 'manual',
      dailyTarget: 5,
      todayCompleted: 2,
      lastUpdated: new Date().toISOString().split('T')[0]
    };

    const result = await mockApiService.saveStudyPlan(studyPlan);
    console.log(constants.MOCK_DATA.UPLOAD_SUCCESS_PLANS, result);
    return result;
  } catch (error) {
    console.error(constants.MOCK_DATA.UPLOAD_FAILED_PLANS, error);
    throw error;
  }
};

/**
 * 上传用户设置示例
 */
export const uploadUserSettingsExample = async () => {
  try {
    const settings = {
      notifications: true,
      soundEnabled: true,
      theme: 'light',
      language: 'zh-CN',
      autoSaveErrorBank: true,
      studyReminder: true,
      privacySettings: {
        shareProgress: false,
        showInLeaderboard: true
      }
    };

    const result = await mockApiService.saveUserSettings(settings);
    console.log(constants.MOCK_DATA.UPLOAD_SUCCESS_SETTINGS, result);
    return result;
  } catch (error) {
    console.error(constants.MOCK_DATA.UPLOAD_FAILED_SETTINGS, error);
    throw error;
  }
};

/**
 * 批量测试所有接口
 */
export const testAllMockApis = async () => {
  console.log(constants.CONSOLE_MESSAGES.MOCK_API_TEST_START);
  
  try {
    // 检查服务器状态
    await mockApiService.checkHealth();
    
    // 测试各个接口
    await uploadStudyRecordExample();
    await uploadErrorBankExample();
    await uploadStudyPlanExample();
    await uploadUserSettingsExample();
    
    // 获取数据测试
    const studyRecords = await mockApiService.getStudyRecords();
    const errorBank = await mockApiService.getErrorBank();
    const studyPlans = await mockApiService.getStudyPlans();
    const userSettings = await mockApiService.getUserSettings();
    const stats = await mockApiService.getStats();
    
    console.log(constants.CONSOLE_MESSAGES.MOCK_API_RESULTS);
    console.log(constants.CONSOLE_MESSAGES.STATS_RECORDS_COUNT, studyRecords.length);
    console.log(constants.CONSOLE_MESSAGES.STATS_ERROR_COUNT, errorBank.length);
    console.log(constants.CONSOLE_MESSAGES.STATS_PLANS_COUNT, studyPlans.length);
    console.log(constants.CONSOLE_MESSAGES.STATS_SETTINGS_COUNT, Object.keys(userSettings).length);
    console.log(constants.CONSOLE_MESSAGES.STATS_DATA, stats);
    
    console.log(constants.CONSOLE_MESSAGES.MOCK_API_TEST_SUCCESS);
  } catch (error) {
    console.error(constants.CONSOLE_MESSAGES.MOCK_API_TEST_FAILED, error);
    throw error;
  }
};

/**
 * 生成模拟学习记录数据
 * @param {number} count 生成数量
 * @returns {Array} 模拟学习记录数组
 */
export const generateMockStudyRecords = (count = 20) => {
  const records = [];
  
  for (let i = 0; i < count; i++) {
    records.push({
      id: `record_${Date.now()}_${i}`,
      question: i === 0 ? constants.MOCK_DATA.SAMPLE_QUESTION : `题目内容 ${i + 1}`,
      subject: constants.SUBJECTS[Math.floor(Math.random() * constants.SUBJECTS.length)],
      result: constants.ANSWER_RESULTS[Math.floor(Math.random() * constants.ANSWER_RESULTS.length)],
      date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      explanation: `这道题的解析内容 ${i + 1}`,
      addedToErrorBank: Math.random() > 0.7
    });
  }
  
  return records;
};

/**
 * 生成模拟错题库数据
 * @param {number} count 生成数量
 * @returns {Array} 模拟错题数组
 */
export const generateMockErrorBank = (count = 15) => {
  const errorQuestions = [];
  
  for (let i = 0; i < count; i++) {
    errorQuestions.push({
      id: `error_${Date.now()}_${i}`,
      question: i === 0 ? constants.MOCK_DATA.SAMPLE_PHYSICS_QUESTION : `错题内容 ${i + 1}`,
      subject: constants.SUBJECTS[Math.floor(Math.random() * constants.SUBJECTS.length)],
      difficulty: constants.DIFFICULTY_LEVELS[Math.floor(Math.random() * constants.DIFFICULTY_LEVELS.length)],
      date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      explanation: `错题解析内容 ${i + 1}`,
      imageUrl: `https://example.com/error_image_${i}.jpg`
    });
  }
  
  return errorQuestions;
}; 