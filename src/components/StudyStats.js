import React, { useState, useEffect, useCallback } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import BottomNavigation from './BottomNavigation';
import { studyRecordsApi } from '../services/studentDataApi';
import { getCurrentUserIdForApi } from '../utils/userManager';
import { getUIConfig, getConstants } from '../config';
import { createLogger } from '../config/logger';

const constants = getConstants();
const logger = createLogger('StudyStats');

const StudyStats = ({ onNavigate, onBack }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('本周');
  const [statsData, setStatsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview'); // overview, trends, subjects
  
  const periods = ['今天', '本周', '本月', '本年'];
  const tabs = [
    { id: 'overview', name: '概览', icon: '📊' },
    { id: 'trends', name: '趋势', icon: '📈' },
    { id: 'subjects', name: '科目', icon: '📚' }
  ];

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

  useEffect(() => {
    loadDataFromBackend();
  }, []);

  const loadDataFromBackend = useCallback(async () => {
    setLoading(true);
    try {
      const userId = getCurrentUserIdForApi();
      const response = await studyRecordsApi.get(userId);
      const calculatedStats = calculateStatsFromRecords(response || []);
      setStatsData(calculatedStats);
    } catch (error) {
      logger.error('加载数据失败:', error);
      setStatsData(getDefaultStats());
    } finally {
      setLoading(false);
    }
  }, []);

  const getDefaultStats = () => ({
    today: { correct: 0, incorrect: 0, total: 0 },
    thisWeek: { correct: 0, incorrect: 0, total: 0 },
    thisMonth: { correct: 0, incorrect: 0, total: 0 },
    thisYear: { correct: 0, incorrect: 0, total: 0 },
    subjectStats: {},
    totalQuestions: 0,
    totalCorrect: 0,
    totalIncorrect: 0,
    accuracy: 0,
    weeklyTrends: [],
    dailyTrends: [],
    achievements: []
  });

  const calculateStatsFromRecords = (records) => {
    if (!Array.isArray(records)) return getDefaultStats();
  
    const stats = getDefaultStats();
    const now = new Date();
    
    // 计算时间段数据
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const thisWeekStart = new Date(today);
    thisWeekStart.setDate(today.getDate() - today.getDay());
    const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const thisYearStart = new Date(now.getFullYear(), 0, 1);
  
    // 为每个时间段初始化科目统计
    stats.todaySubjects = {};
    stats.thisWeekSubjects = {};
    stats.thisMonthSubjects = {};
    stats.thisYearSubjects = {};
  
    // 生成趋势数据
    const generateTrendsForPeriod = (startDate, endDate, periodType) => {
      const trends = [];
      let current = new Date(startDate);
      
      if (periodType === 'today') {
        // 今天按小时显示（简化为只显示今天一个点）
        const dayRecords = records.filter(record => {
          const recordDate = new Date(record.timestamp || record.createdAt);
          return recordDate.toDateString() === today.toDateString();
        });
        
        trends.push({
          name: '今天',
          date: today.toISOString().split('T')[0],
          correct: dayRecords.filter(r => r.result === '正确').length,
          incorrect: dayRecords.filter(r => r.result === '错误').length,
          total: dayRecords.length
        });
      } else if (periodType === 'week') {
        // 本周按天显示
        for (let i = 0; i < 7; i++) {
          const date = new Date(thisWeekStart);
          date.setDate(thisWeekStart.getDate() + i);
          const dayName = date.toLocaleDateString('zh-CN', { weekday: 'short' });
          
          const dayRecords = records.filter(record => {
            const recordDate = new Date(record.timestamp || record.createdAt);
            return recordDate.toDateString() === date.toDateString();
          });
          
          trends.push({
            name: dayName,
            date: date.toISOString().split('T')[0],
            correct: dayRecords.filter(r => r.result === '正确').length,
            incorrect: dayRecords.filter(r => r.result === '错误').length,
            total: dayRecords.length
          });
        }
      } else if (periodType === 'month') {
        // 本月按周显示
        const weeksInMonth = Math.ceil((new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() - thisMonthStart.getDate() + 1) / 7);
        
        for (let i = 0; i < weeksInMonth; i++) {
          const weekStart = new Date(thisMonthStart);
          weekStart.setDate(thisMonthStart.getDate() + i * 7);
          const weekEnd = new Date(weekStart);
          weekEnd.setDate(weekStart.getDate() + 6);
          
          const weekRecords = records.filter(record => {
            const recordDate = new Date(record.timestamp || record.createdAt);
            return recordDate >= weekStart && recordDate <= weekEnd;
          });
          
          trends.push({
            name: `第${i + 1}周`,
            date: weekStart.toISOString().split('T')[0],
            correct: weekRecords.filter(r => r.result === '正确').length,
            incorrect: weekRecords.filter(r => r.result === '错误').length,
            total: weekRecords.length
          });
        }
      } else if (periodType === 'year') {
        // 本年按月显示
        for (let i = 0; i < 12; i++) {
          const monthStart = new Date(now.getFullYear(), i, 1);
          const monthEnd = new Date(now.getFullYear(), i + 1, 0);
          const monthName = monthStart.toLocaleDateString('zh-CN', { month: 'short' });
          
          const monthRecords = records.filter(record => {
            const recordDate = new Date(record.timestamp || record.createdAt);
            return recordDate >= monthStart && recordDate <= monthEnd;
          });
          
          trends.push({
            name: monthName,
            date: monthStart.toISOString().split('T')[0],
            correct: monthRecords.filter(r => r.result === '正确').length,
            incorrect: monthRecords.filter(r => r.result === '错误').length,
            total: monthRecords.length
          });
        }
      }
      
      return trends;
    };
  
    // 生成各时间段的趋势数据
    stats.todayTrends = generateTrendsForPeriod(today, today, 'today');
    stats.weekTrends = generateTrendsForPeriod(thisWeekStart, today, 'week');
    stats.monthTrends = generateTrendsForPeriod(thisMonthStart, today, 'month');
    stats.yearTrends = generateTrendsForPeriod(thisYearStart, today, 'year');
    
    // 保持原有的dailyTrends（近7天）作为默认
    const dailyTrends = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dayName = date.toLocaleDateString('zh-CN', { weekday: 'short' });
      
      const dayRecords = records.filter(record => {
        const recordDate = new Date(record.timestamp || record.createdAt);
        return recordDate.toDateString() === date.toDateString();
      });
      
      dailyTrends.push({
        name: dayName,
        date: date.toISOString().split('T')[0],
        correct: dayRecords.filter(r => r.result === '正确').length,
        incorrect: dayRecords.filter(r => r.result === '错误').length,
        total: dayRecords.length
      });
    }
    stats.dailyTrends = dailyTrends;

    // 处理记录数据
    records.forEach(record => {
      const recordDate = new Date(record.timestamp || record.createdAt);
      const isCorrect = record.result === '正确';
      const subject = record.subject || '未知';
  
      stats.totalQuestions++;
      if (isCorrect) {
        stats.totalCorrect++;
      } else {
        stats.totalIncorrect++;
      }
  
      // 科目统计（全部时间）
      if (!stats.subjectStats[subject]) {
        stats.subjectStats[subject] = { correct: 0, incorrect: 0, total: 0 };
      }
      stats.subjectStats[subject].total++;
      if (isCorrect) {
        stats.subjectStats[subject].correct++;
      } else {
        stats.subjectStats[subject].incorrect++;
      }
  
      // 时间段统计
      if (recordDate >= today) {
        stats.today.total++;
        if (isCorrect) stats.today.correct++;
        else stats.today.incorrect++;
        
        // 今天的科目统计
        if (!stats.todaySubjects[subject]) {
          stats.todaySubjects[subject] = { correct: 0, incorrect: 0, total: 0 };
        }
        stats.todaySubjects[subject].total++;
        if (isCorrect) stats.todaySubjects[subject].correct++;
        else stats.todaySubjects[subject].incorrect++;
      }
      
      if (recordDate >= thisWeekStart) {
        stats.thisWeek.total++;
        if (isCorrect) stats.thisWeek.correct++;
        else stats.thisWeek.incorrect++;
        
        // 本周的科目统计
        if (!stats.thisWeekSubjects[subject]) {
          stats.thisWeekSubjects[subject] = { correct: 0, incorrect: 0, total: 0 };
        }
        stats.thisWeekSubjects[subject].total++;
        if (isCorrect) stats.thisWeekSubjects[subject].correct++;
        else stats.thisWeekSubjects[subject].incorrect++;
      }
      
      if (recordDate >= thisMonthStart) {
        stats.thisMonth.total++;
        if (isCorrect) stats.thisMonth.correct++;
        else stats.thisMonth.incorrect++;
        
        // 本月的科目统计
        if (!stats.thisMonthSubjects[subject]) {
          stats.thisMonthSubjects[subject] = { correct: 0, incorrect: 0, total: 0 };
        }
        stats.thisMonthSubjects[subject].total++;
        if (isCorrect) stats.thisMonthSubjects[subject].correct++;
        else stats.thisMonthSubjects[subject].incorrect++;
      }
      
      if (recordDate >= thisYearStart) {
        stats.thisYear.total++;
        if (isCorrect) stats.thisYear.correct++;
        else stats.thisYear.incorrect++;
        
        // 本年的科目统计
        if (!stats.thisYearSubjects[subject]) {
          stats.thisYearSubjects[subject] = { correct: 0, incorrect: 0, total: 0 };
        }
        stats.thisYearSubjects[subject].total++;
        if (isCorrect) stats.thisYearSubjects[subject].correct++;
        else stats.thisYearSubjects[subject].incorrect++;
      }
    });
  
    stats.accuracy = stats.totalQuestions > 0 ? 
      Math.round((stats.totalCorrect / stats.totalQuestions) * 100) : 0;
    
    // 生成成就数据
    stats.achievements = generateAchievements(stats);
  
    return stats;
  };

  const generateAchievements = (stats) => {
    const achievements = [];
    
    if (stats.totalQuestions >= 100) {
      achievements.push({
        id: 'centurion',
        name: '百题达人',
        description: '累计完成100道题目',
        icon: '💯',
        unlocked: true,
        progress: 100
      });
    }
    
    if (stats.accuracy >= 90) {
      achievements.push({
        id: 'accuracy_master',
        name: '精准大师',
        description: '正确率达到90%以上',
        icon: '🎯',
        unlocked: true,
        progress: 100
      });
    }
    
    if (stats.thisWeek.total >= 50) {
      achievements.push({
        id: 'weekly_champion',
        name: '本周冠军',
        description: '本周完成50道题目',
        icon: '🏆',
        unlocked: true,
        progress: 100
      });
    }

    return achievements;
  };

  const getCurrentPeriodStats = () => {
    if (!statsData) return { correct: 0, incorrect: 0, total: 0 };
    
    switch (selectedPeriod) {
      case '今天': return statsData.today;
      case '本周': return statsData.thisWeek;
      case '本月': return statsData.thisMonth;
      case '本年': return statsData.thisYear;
      default: return statsData.thisWeek;
    }
  };

  const renderOverviewTab = () => {
    const currentStats = getCurrentPeriodStats();
    const accuracy = currentStats.total > 0 ? 
      Math.round((currentStats.correct / currentStats.total) * 100) : 0;

    return (
      <div className="space-y-6">
        {/* 核心指标 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">核心指标</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <div className="text-3xl font-bold text-blue-600 mb-1">{currentStats.total}</div>
              <div className="text-sm text-blue-500">总题数</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
              <div className="text-3xl font-bold text-green-600 mb-1">{accuracy}%</div>
              <div className="text-sm text-green-500">正确率</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl">
              <div className="text-3xl font-bold text-emerald-600 mb-1">{currentStats.correct}</div>
              <div className="text-sm text-emerald-500">正确</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-xl">
              <div className="text-3xl font-bold text-red-600 mb-1">{currentStats.incorrect}</div>
              <div className="text-sm text-red-500">错误</div>
            </div>
          </div>
        </div>

        {/* 正确率环形图 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">正确率分布</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: '正确', value: currentStats.correct, color: '#10B981' },
                    { name: '错误', value: currentStats.incorrect, color: '#EF4444' }
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {[
                    { name: '正确', value: currentStats.correct, color: '#10B981' },
                    { name: '错误', value: currentStats.incorrect, color: '#EF4444' }
                  ].map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };

  const renderTrendsTab = () => {
    // 根据选择的时间段获取对应的趋势数据
    let currentTrends = [];
    let trendTitle = '';
    let chartTitle = '';
    
    switch (selectedPeriod) {
      case '今天':
        currentTrends = statsData?.todayTrends || [];
        trendTitle = '今天答题情况';
        chartTitle = '今天答题量';
        break;
      case '本周':
        currentTrends = statsData?.weekTrends || [];
        trendTitle = '本周答题趋势';
        chartTitle = '本周每日答题量';
        break;
      case '本月':
        currentTrends = statsData?.monthTrends || [];
        trendTitle = '本月答题趋势';
        chartTitle = '本月每周答题量';
        break;
      case '本年':
        currentTrends = statsData?.yearTrends || [];
        trendTitle = '本年答题趋势';
        chartTitle = '本年每月答题量';
        break;
      default:
        currentTrends = statsData?.weekTrends || [];
        trendTitle = '本周答题趋势';
        chartTitle = '本周每日答题量';
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{trendTitle}</h3>
        {currentTrends.length > 0 ? (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={currentTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="correct" stroke="#10B981" strokeWidth={2} name="正确" />
                <Line type="monotone" dataKey="incorrect" stroke="#EF4444" strokeWidth={2} name="错误" />
                <Line type="monotone" dataKey="total" stroke="#3B82F6" strokeWidth={2} name="总数" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <div className="text-4xl mb-2">📈</div>
              <p>{selectedPeriod}暂无趋势数据</p>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{chartTitle}</h3>
        {currentTrends.length > 0 ? (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={currentTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="total" fill="#3B82F6" name="总题数" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <div className="text-4xl mb-2">📊</div>
              <p>{selectedPeriod}暂无答题数据</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

  const renderSubjectsTab = () => {
    // 根据选择的时间段获取对应的科目数据
    let currentSubjectStats = {};
    switch (selectedPeriod) {
      case '今天':
        currentSubjectStats = statsData?.todaySubjects || {};
        break;
      case '本周':
        currentSubjectStats = statsData?.thisWeekSubjects || {};
        break;
      case '本月':
        currentSubjectStats = statsData?.thisMonthSubjects || {};
        break;
      case '本年':
        currentSubjectStats = statsData?.thisYearSubjects || {};
        break;
      default:
        currentSubjectStats = statsData?.subjectStats || {};
    }
  
    const subjectData = Object.entries(currentSubjectStats).map(([subject, stats]) => ({
      name: subject,
      correct: stats.correct,
      incorrect: stats.incorrect,
      total: stats.total,
      accuracy: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0
    }));
  
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">科目分布 - {selectedPeriod}</h3>
          {subjectData.length > 0 ? (
            <div className="h-80 px-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={subjectData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="total"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {subjectData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-80 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <div className="text-4xl mb-2">📚</div>
                <p>{selectedPeriod}暂无学习记录</p>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">各科目详情 - {selectedPeriod}</h3>
          {subjectData.length > 0 ? (
            <div className="space-y-4">
              {subjectData.map((subject, index) => (
                <div key={subject.name} className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{subject.name}</h4>
                    <div className="text-sm text-gray-500">{subject.accuracy}% 正确率</div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{ width: `${subject.accuracy}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500 mt-2">
                    <span>正确: {subject.correct}</span>
                    <span>错误: {subject.incorrect}</span>
                    <span>总数: {subject.total}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 py-8">
              <div className="text-4xl mb-2">📝</div>
              <p>{selectedPeriod}暂无科目数据</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderAchievementsTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">已获得成就</h3>
        <div className="grid gap-4">
          {(statsData?.achievements || []).map((achievement) => (
            <div key={achievement.id} className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200">
              <div className="flex items-center">
                <div className="text-3xl mr-4">{achievement.icon}</div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{achievement.name}</h4>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                </div>
                <div className="text-green-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">学习里程碑</h3>
        <div className="space-y-4">
          <div className="flex items-center p-3 bg-blue-50 rounded-xl">
            <div className="text-2xl mr-3">🎯</div>
            <div>
              <div className="font-medium text-gray-900">答题总数</div>
              <div className="text-sm text-gray-600">{statsData?.totalQuestions || 0} 题</div>
            </div>
          </div>
          <div className="flex items-center p-3 bg-green-50 rounded-xl">
            <div className="text-2xl mr-3">📈</div>
            <div>
              <div className="font-medium text-gray-900">整体正确率</div>
              <div className="text-sm text-gray-600">{statsData?.accuracy || 0}%</div>
            </div>
          </div>
          <div className="flex items-center p-3 bg-purple-50 rounded-xl">
            <div className="text-2xl mr-3">📚</div>
            <div>
              <div className="font-medium text-gray-900">涉及科目</div>
              <div className="text-sm text-gray-600">
                {Object.keys(statsData?.subjectStats || {}).length} 个科目
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600">加载统计数据中...</p>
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
          <h1 className="text-xl font-bold text-gray-900">学习统计</h1>
          <div className="w-16"></div>
        </div>
      </div>

      <div className="px-4 py-6">
        {/* 时间段选择 */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-6 border border-gray-100">
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {periods.map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedPeriod === period
                    ? 'bg-blue-500 text-white shadow-lg transform scale-105'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        {/* 标签页 */}
        <div className="bg-white rounded-2xl shadow-lg mb-6 border border-gray-100">
          <div className="flex space-x-1 p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <span className="mr-1">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* 内容区域 */}
        {activeTab === 'overview' && renderOverviewTab()}
        {activeTab === 'trends' && renderTrendsTab()}
        {activeTab === 'subjects' && renderSubjectsTab()}
        {activeTab === 'achievements' && renderAchievementsTab()}
      </div>

      <BottomNavigation currentPage="studyStats" onNavigate={onNavigate} />
    </div>
  );
};

export default StudyStats;