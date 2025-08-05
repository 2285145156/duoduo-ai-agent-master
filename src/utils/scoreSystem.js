/**
 * 积分与等级系统工具函数
 */

import { getUIConfig } from '../config/ui';
import { createLogger } from '../config/logger';

// 获取UI配置
const uiConfig = getUIConfig();

// 创建日志器
const logger = createLogger('ScoreSystem');

/**
 * 根据积分获取等级称号
 * @param {number} score 用户积分
 * @returns {string} 等级称号
 */
export const getGradeLevel = (score) => {
  const levels = Object.keys(uiConfig.gradeSystem.levels).reverse(); // 从高到低排序
  
  for (const levelName of levels) {
    const levelInfo = uiConfig.gradeSystem.levels[levelName];
    if (score >= levelInfo.minScore) {
      return levelName;
    }
  }
  
  return '初级学者';
};

/**
 * 获取等级对应的颜色样式
 * @param {string} gradeLevel 等级称号
 * @returns {string} Tailwind CSS 类名
 */
export const getGradeLevelColor = (gradeLevel) => {
  const levelInfo = uiConfig.gradeSystem.levels[gradeLevel];
  return levelInfo ? levelInfo.color : uiConfig.gradeSystem.levels['初级学者'].color;
};

/**
 * 获取等级对应的图标
 * @param {string} gradeLevel 等级称号
 * @returns {string} 表情符号图标
 */
export const getGradeLevelIcon = (gradeLevel) => {
  const levelInfo = uiConfig.gradeSystem.levels[gradeLevel];
  return levelInfo ? levelInfo.icon : uiConfig.gradeSystem.levels['初级学者'].icon;
};

/**
 * 根据原始数据计算用户积分
 * @param {Object} userData 用户原始数据
 * @param {number} userData.questionsAnswered 答题总数
 * @param {number} userData.accuracy 正确率 (0-100)
 * @param {number} userData.daysStudied 学习天数
 * @returns {number} 计算得到的积分
 */
export const calculateUserScore = (userData) => {
  const { questionsAnswered, accuracy, daysStudied } = userData;
  
  // 基础积分 = 答题总数
  const baseScore = questionsAnswered;
  
  // 正确率加成 = accuracy（向下取整）
  const accuracyBonus = Math.floor(accuracy);
  
  // 学习天数加成 = daysStudied × 5
  const daysBonus = daysStudied * 5;
  
  // 最终积分 = 基础积分 + 正确率加成 + 学习天数加成
  const finalScore = baseScore + accuracyBonus + daysBonus;
  
  logger.debug(`积分计算: ${questionsAnswered} + ${accuracyBonus} + ${daysBonus} = ${finalScore}`);
  
  return finalScore;
};

/**
 * 处理用户数据，计算积分和等级
 * @param {Object} rawData 原始用户数据
 * @returns {Object} 包含积分和等级的完整数据
 */
export const processUserData = (rawData) => {
  const score = calculateUserScore(rawData);
  const gradeLevel = getGradeLevel(score);
  
  logger.debug('用户数据处理完成:', { originalData: rawData, score, gradeLevel });
  
  return {
    ...rawData,
    score,
    gradeLevel
  };
}; 