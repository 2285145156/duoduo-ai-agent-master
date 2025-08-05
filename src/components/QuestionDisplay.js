import React, { useState } from 'react';
import LatexRenderer from './LatexRenderer';
import { studyRecordsApi } from '../services/studentDataApi';
import { getCurrentUserIdForApi } from '../utils/userManager';
import { getUIConfig, getConstants } from '../config';
import { createLogger } from '../config/logger';

// 获取配置
const uiConfig = getUIConfig();
const constants = getConstants();

// 创建组件日志器
const logger = createLogger('QuestionDisplay');

const QuestionDisplay = ({ result, onRetake, onNavigate }) => {
  const [status, setStatus] = useState(constants.STUDY_STATUS.NOT_SELECTED);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false); // 🆕 防重复提交标志

  // 🆕 获取当前日期和时间
  const getCurrentDateTime = () => {
    const now = new Date();
    const date = now.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    const time = now.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit'
    });
    return { date, time };
  };

  const { date, time } = getCurrentDateTime();

  // 保存单个学习记录
  const saveSingleStudyRecord = async (resultStatus) => {
    const userId = getCurrentUserIdForApi();
    const recordData = {
      studentId: userId,
      subject: result.subject,
      question: result.question,
      answer: result.answer,
      explanation: result.explanation,
      result: resultStatus,
      imageUrl: result.imageUrl,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      addedToErrorBank: resultStatus === constants.STUDY_STATUS.INCORRECT
    };
    
    try {
      const response = await studyRecordsApi.saveSingle(recordData);
      return response;
    } catch (error) {
      logger.error('保存学习记录失败:', error);
      throw error;
    }
  };

  const handleCorrect = async () => {
    if (submitted || loading) return; // 🆕 防重复提交
    
    try {
      setLoading(true);
      setSubmitted(true); // 🆕 标记已提交
      setStatus(constants.STUDY_STATUS.CORRECT);
      await saveSingleStudyRecord(constants.STUDY_STATUS.CORRECT);
    } catch (error) {
      logger.error('处理正确答案失败:', error);
      setSubmitted(false); // 🆕 失败时重置状态
    } finally {
      setLoading(false);
    }
  };

  const handleIncorrect = async () => {
    if (submitted || loading) return; // 🆕 防重复提交
    
    try {
      setLoading(true);
      setSubmitted(true); // 🆕 标记已提交
      setStatus(constants.STUDY_STATUS.INCORRECT);
      await saveSingleStudyRecord(constants.STUDY_STATUS.INCORRECT);
    } catch (error) {
      logger.error('处理错误答案失败:', error);
      setSubmitted(false); // 🆕 失败时重置状态
    } finally {
      setLoading(false);
    }
  };

  // 数据验证
  if (!result) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900">暂无数据</h3>
          <p className="text-gray-600 mt-2">请重新拍照识别</p>
          <button onClick={onRetake} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg">
            返回拍照
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <div className="text-gray-600">正在处理...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto">
        {/* 顶部导航栏 */}
        <div className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10">
          <div className="flex items-center">
            <button 
              onClick={onRetake}
              className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <span className="ml-3 text-lg font-medium text-gray-900">返回拍照</span>
          </div>
        </div>

        {/* 科目和日期标签 */}
        <div className="px-4 py-3 bg-white border-b border-gray-100">
          <div className="flex items-center justify-between">
            {/* 科目标签 */}
            <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
              uiConfig.subjectStyles[result.subject] || uiConfig.subjectStyles.default
            }`}>
              <span className="mr-2">📚</span>
              {result.subject}
            </span>
            
            {/* 日期时间信息 */}
            <div className="flex items-center space-x-3">
              <span className="inline-flex items-center text-sm text-gray-600">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {date}
              </span>
              <span className="inline-flex items-center text-sm text-blue-600">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {time}
              </span>
            </div>
          </div>
        </div>

        {/* 内容区域 */}
        <div className="px-4 py-6 space-y-6">
          
          {/* 图片显示 */}
          {result.imageUrl && (
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">📷 题目图片</h2>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <img
                  src={result.imageUrl}
                  alt="题目图片"
                  className="w-full h-auto rounded-lg shadow-sm"
                />
              </div>
            </div>
          )}

          {/* 题目识别结果 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="mr-2">🔍</span>
              题目识别
            </h2>
            <div className="bg-gray-50 rounded-xl p-4">
              <LatexRenderer content={result.question || "暂无题目内容"} />
            </div>
          </div>

          {/* AI解答 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="mr-2">🤖</span>
              AI解答
            </h2>
            <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500">
              <LatexRenderer content={result.answer || "暂无答案内容"} />
            </div>
          </div>

          {/* 详细解析 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="mr-2">💡</span>
              详细解析
            </h2>
            <div className="bg-gray-50 rounded-xl p-4">
              <LatexRenderer content={result.explanation || "暂无解析内容"} />
            </div>
            
            {/* 答案反馈按钮 */}
            <div className="flex space-x-3 mt-6">
              <button
                onClick={handleCorrect}
                className={`flex-1 flex items-center justify-center px-4 py-3 rounded-lg transition-colors ${
                  status === constants.STUDY_STATUS.CORRECT 
                    ? 'bg-green-200 text-green-800 ring-2 ring-green-500' 
                    : 'bg-green-50 text-green-700 hover:bg-green-200'
                }`}
                disabled={loading || submitted} // 🆕 禁用按钮
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {loading ? '保存中...' : '我答对了'} {/* 🆕 显示加载状态 */}
              </button>
              
              <button
                onClick={handleIncorrect}
                className={`flex-1 flex items-center justify-center px-4 py-3 rounded-lg transition-colors ${
                  status === constants.STUDY_STATUS.INCORRECT 
                    ? 'bg-red-200 text-red-800 ring-2 ring-red-500' 
                    : 'bg-red-50 text-red-700 hover:bg-red-200'
                }`}
                disabled={loading || submitted} // 🆕 禁用按钮
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                {loading ? '保存中...' : '我答错了'} {/* 🆕 显示加载状态 */}
              </button>
            </div>
          </div>

          {/* 状态显示 */}
          {status !== constants.STUDY_STATUS.NOT_SELECTED && (
            <div className={`p-4 rounded-lg ${
              status === constants.STUDY_STATUS.CORRECT ? 'bg-green-50' : 'bg-red-50'
            }`}>
              <div className="flex items-center">
                <div className="w-6 h-6 mr-2">
                  {status === constants.STUDY_STATUS.CORRECT ? (
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
                
                <div className="font-medium">
                  {status === constants.STUDY_STATUS.CORRECT ? 
                    '太棒了！你答对了！已自动保存到学习记录' : 
                    '没关系，继续努力！已自动保存到错题本'}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuestionDisplay;