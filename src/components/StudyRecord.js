import React, { useState, useEffect } from 'react';
import BottomNavigation from './BottomNavigation';
import LatexRenderer from './LatexRenderer';
import { studyRecordsApi } from '../services/studentDataApi';
import { getCurrentUserIdForApi } from '../utils/userManager';
import { getSubjectStyle, getResultStyle, getUIConfig, getConstants } from '../config';
import { createLogger } from '../config/logger';

const constants = getConstants();
const logger = createLogger('StudyRecord');

const StudyRecord = ({ onNavigate, onBack }) => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState('全部');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [viewMode, setViewMode] = useState('card'); // card, list, timeline
  
  const itemsPerPage = 10;
  const dateOptions = ['全部', '今天', '本周', '本月'];

  useEffect(() => {
    fetchStudyRecords();
  }, []);

  const fetchStudyRecords = async () => {
    try {
      setLoading(true);
      const userId = getCurrentUserIdForApi();
      const response = await studyRecordsApi.get(userId);
      setRecords(response || []);
    } catch (error) {
      logger.error('获取学习记录失败:', error);
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredRecords = () => {
    if (!Array.isArray(records)) return [];
    
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const thisWeek = new Date(today.getTime() - (today.getDay() * 24 * 60 * 60 * 1000));
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  
    return records.filter(record => {
      // 使用 date 字段或 createdAt 字段进行筛选
      let recordDate;
      
      if (record.date) {
        // 如果有 date 字段，使用 date + time 组合
        recordDate = new Date(record.date + (record.time ? ` ${record.time}` : ''));
      } else if (record.createdAt) {
        // 如果有 createdAt 字段，直接使用
        recordDate = new Date(record.createdAt);
      } else {
        // 如果都没有，只在"全部"筛选中显示
        return selectedDate === '全部';
      }
      
      // 检查日期是否有效
      if (isNaN(recordDate.getTime())) {
        return selectedDate === '全部';
      }
      
      switch (selectedDate) {
        case '今天': return recordDate >= today;
        case '本周': return recordDate >= thisWeek;
        case '本月': return recordDate >= thisMonth;
        default: return true;
      }
    });
  };

  const filteredRecords = getFilteredRecords();
  const totalPages = Math.ceil(filteredRecords.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentRecords = filteredRecords.slice(startIndex, startIndex + itemsPerPage);

  // 获取统计数据
  const getRecordStats = () => {
    const correct = filteredRecords.filter(r => r.result === '正确').length;
    const incorrect = filteredRecords.filter(r => r.result === '错误').length;
    const accuracy = filteredRecords.length > 0 ? Math.round((correct / filteredRecords.length) * 100) : 0;
    
    return { total: filteredRecords.length, correct, incorrect, accuracy };
  };

  const stats = getRecordStats();

  // 详情页面
  if (selectedRecord) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-blue-50 to-purple-50 z-50 overflow-y-auto">
        <div className="min-h-screen pb-6">
          {/* 头部 */}
          <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
            <div className="flex items-center justify-between px-4 py-4">
              <button 
                onClick={() => setSelectedRecord(null)}
                className="flex items-center text-gray-600 hover:text-gray-800"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                返回
              </button>
              <h1 className="text-xl font-bold text-gray-900">记录详情</h1>
              <div className="w-16"></div>
            </div>
          </div>

          <div className="px-4 py-6 space-y-6">
            {/* 基本信息卡片 */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getSubjectStyle(selectedRecord.subject)}`}>
                    {selectedRecord.subject}
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getResultStyle(selectedRecord.result)}`}>
                    {selectedRecord.result}
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  {selectedRecord.date} {selectedRecord.time}
                </div>
              </div>

              {/* 题目图片 */}
              {selectedRecord.imageUrl && (
                <div className="mb-6">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <img
                      src={selectedRecord.imageUrl}
                      alt="题目图片"
                      className="w-full h-auto rounded-lg shadow-sm"
                    />
                  </div>
                </div>
              )}

              {/* 题目内容 */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="mr-2">📝</span>
                  题目
                </h3>
                <div className="bg-gray-50 rounded-xl p-4">
                  <LatexRenderer content={selectedRecord.question} />
                </div>
              </div>

              {/* 答案 */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="mr-2">✅</span>
                  答案
                </h3>
                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-4 border border-green-200">
                  <LatexRenderer content={selectedRecord.answer} />
                </div>
              </div>

              {/* 解析 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="mr-2">💡</span>
                  解析
                </h3>
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
                  <LatexRenderer content={selectedRecord.explanation} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600">加载学习记录中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 pb-20">
      {/* 头部 */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center justify-between px-4 py-4">
          <button onClick={onBack} className="flex items-center text-gray-600 hover:text-gray-800">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            返回
          </button>
          <h1 className="text-xl font-bold text-gray-900">学习记录</h1>
          <div className="w-16"></div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* 统计概览 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <span className="mr-2">📊</span>
            学习概览
          </h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
              <div className="text-sm text-blue-500">总记录</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
              <div className="text-2xl font-bold text-green-600">{stats.accuracy}%</div>
              <div className="text-sm text-green-500">正确率</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl">
              <div className="text-2xl font-bold text-emerald-600">{stats.correct}</div>
              <div className="text-sm text-emerald-500">正确</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-xl">
              <div className="text-2xl font-bold text-red-600">{stats.incorrect}</div>
              <div className="text-sm text-red-500">错误</div>
            </div>
          </div>
        </div>

        {/* 筛选器 */}
        <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100">
          <div className="mb-4">
            <h3 className="font-semibold text-gray-900">筛选条件</h3>
          </div>
          
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {dateOptions.map((date) => (
              <button
                key={date}
                onClick={() => setSelectedDate(date)}
                className={`px-6 py-3 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                  selectedDate === date
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg transform scale-105 border-2 border-blue-300'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200 hover:border-gray-300 hover:shadow-md'
                }`}
              >
                {date}
              </button>
            ))}
          </div>
        </div>

        {/* 学习记录列表 */}
        {currentRecords.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 text-center">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">暂无学习记录</h3>
            <p className="text-gray-600 mb-6">
              {selectedDate === '今天' ? '今天还没有学习记录' : `${selectedDate}没有学习记录`}
            </p>
            <button
              onClick={() => onNavigate('camera')}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-medium hover:from-blue-600 hover:to-purple-600 transform hover:scale-105 transition-all"
            >
              开始学习
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {currentRecords.map((record, index) => (
              <div
                key={record.id || index}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-[1.02]"
                onClick={() => setSelectedRecord(record)}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${getSubjectStyle(record.subject)}`}>
                        {record.subject}
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${getResultStyle(record.result)}`}>
                        {record.result}
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      {formatDateTime(record)}
                    </div>
                  </div>

                  {record.imageUrl && (
                    <div className="mb-4">
                      <img
                        src={record.imageUrl}
                        alt="题目图片"
                        className="w-full h-32 object-cover rounded-lg"
                      />
                    </div>
                  )}

                  <div className="text-gray-700 line-clamp-2 mb-4">
                    <LatexRenderer 
                      content={record.question.length > 100 ? 
                        record.question.substring(0, 100) + '...' : 
                        record.question
                      } 
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      查看详情
                    </div>
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 分页 */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-2 mt-6">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-lg ${
                currentPage === 1 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
              }`}
            >
              上一页
            </button>
            
            <span className="px-4 py-2 text-sm text-gray-600">
              第 {currentPage} 页，共 {totalPages} 页
            </span>
            
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-lg ${
                currentPage === totalPages
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
              }`}
            >
              下一页
            </button>
          </div>
        )}
      </div>

      <BottomNavigation currentPage="studyRecord" onNavigate={onNavigate} />
    </div>
  );
};

export default StudyRecord;

  // 在组件顶部添加时间格式化函数
  const formatDateTime = (record) => {
    try {
      let dateTime;
      
      // 优先使用 createdAt 字段
      if (record.createdAt) {
        dateTime = new Date(record.createdAt);
      } else if (record.date) {
        // 如果有 date 和 time 字段，组合使用
        const timeStr = record.time || '00:00:00';
        dateTime = new Date(`${record.date} ${timeStr}`);
      } else {
        return '时间未知';
      }
      
      // 检查日期是否有效
      if (isNaN(dateTime.getTime())) {
        return '时间格式错误';
      }
      
      // 格式化为友好的时间显示
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const recordDate = new Date(dateTime.getFullYear(), dateTime.getMonth(), dateTime.getDate());
      
      if (recordDate.getTime() === today.getTime()) {
        // 今天：显示"今天 HH:mm"
        return `今天 ${dateTime.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`;
      } else if (recordDate.getTime() === today.getTime() - 24 * 60 * 60 * 1000) {
        // 昨天：显示"昨天 HH:mm"
        return `昨天 ${dateTime.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`;
      } else {
        // 其他日期：显示"MM-DD HH:mm"
        return dateTime.toLocaleString('zh-CN', { 
          month: '2-digit', 
          day: '2-digit', 
          hour: '2-digit', 
          minute: '2-digit' 
        });
      }
    } catch (error) {
      logger.error('时间格式化错误:', error);
      return '时间错误';
    }
  };