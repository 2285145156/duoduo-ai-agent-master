import React, { useState, useEffect } from 'react';
import BottomNavigation from './BottomNavigation';
import { studyPlansApi, studyRecordsApi } from '../services/studentDataApi';
import { getCurrentUserIdForApi } from '../utils/userManager';
import { getSubjectStyle, getAllSubjects } from '../config/ui';
import { createLogger } from '../config/logger';

const subjects = getAllSubjects();
const logger = createLogger('StudyPlan');

const StudyPlan = ({ onNavigate, onBack }) => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeTab, setActiveTab] = useState('current');
  const [studyRecords, setStudyRecords] = useState([]);
  
  const [newPlan, setNewPlan] = useState({
    title: '',
    subject: subjects[0]?.name || '数学',
    dailyTarget: 10,
    duration: 7,
    startDate: new Date().toISOString().split('T')[0]
  });

  const tabs = [
    { id: 'current', name: '进行中', icon: '🔥', color: 'text-orange-500' },
    { id: 'completed', name: '已完成', icon: '✅', color: 'text-green-500' },
    { id: 'all', name: '全部', icon: '📋', color: 'text-blue-500' }
  ];

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    try {
      setLoading(true);
      const userId = getCurrentUserIdForApi();
      
      const [plansData, recordsData] = await Promise.all([
        studyPlansApi.get(userId),
        studyRecordsApi.get(userId)
      ]);
      
      setStudyRecords(recordsData || []);
      
      const mapToFrontendFormat = (backendPlan) => {
        const notesLines = backendPlan.notes ? backendPlan.notes.split('\n') : ['', ''];
        return {
          id: backendPlan.id || Date.now(), // 保持为数字类型
          title: notesLines[0] || '未命名计划',
          subject: backendPlan.subject || '数学',
          dailyTarget: backendPlan.targetQuestions || 10,
          duration: Math.max(1, Math.floor((backendPlan.targetTime || 60) / 60)),
          startDate: backendPlan.date || new Date().toISOString().split('T')[0],
          userId: backendPlan.studentId,
          createdAt: backendPlan.createdAt,
          completedAt: backendPlan.completed ? (backendPlan.updatedAt || backendPlan.createdAt) : null,
          status: backendPlan.completed ? '已完成' : '进行中',
          progress: backendPlan.completedQuestions && backendPlan.targetQuestions ? 
                   Math.round((backendPlan.completedQuestions / backendPlan.targetQuestions) * 100) : 0,
          completedDays: backendPlan.completedQuestions || 0
        };
      };

      const frontendPlans = Array.isArray(plansData) ? 
                          plansData.map(mapToFrontendFormat) : [];
      
      setPlans(frontendPlans);
    } catch (error) {
      logger.error('加载数据失败:', error);
      setPlans([]);
      setStudyRecords([]);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredPlans = () => {
    switch (activeTab) {
      case 'current':
        return plans.filter(plan => plan.status !== '已完成');
      case 'completed':
        return plans.filter(plan => plan.status === '已完成');
      default:
        return plans;
    }
  };

  const calculateProgress = (plan) => {
    if (!plan.startDate || !plan.duration || !plan.dailyTarget) return 0;
    
    const startDate = new Date(plan.startDate);
    const currentDate = new Date();
    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + plan.duration);
    
    const completedQuestions = studyRecords.filter(record => {
      const recordDate = new Date(record.date || record.createdAt);
      return record.subject === plan.subject && 
             recordDate >= startDate && 
             recordDate <= endDate;
    }).length;
    
    const targetQuestions = plan.dailyTarget * plan.duration;
    const progress = Math.min(100, (completedQuestions / targetQuestions) * 100);
    
    return Math.max(0, progress);
  };

  const getDaysRemaining = (plan) => {
    if (!plan.startDate || !plan.duration) return 0;
    
    const startDate = new Date(plan.startDate);
    const currentDate = new Date();
    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + plan.duration);
    
    const daysRemaining = Math.ceil((endDate - currentDate) / (1000 * 60 * 60 * 24));
    return Math.max(0, daysRemaining);
  };

  const handleCreatePlan = async () => {
    const validation = validateNewPlan();
    if (validation) {
      alert(validation);
      return;
    }

    try {
      const userId = getCurrentUserIdForApi();
      
      const mapToBackendFormat = (frontendPlan) => {
        return {
          studentId: userId,
          subject: frontendPlan.subject,
          date: frontendPlan.startDate,
          targetQuestions: frontendPlan.dailyTarget,
          completedQuestions: 0,
          targetTime: frontendPlan.duration * 60,
          actualTime: 0,
          completed: false,
          notes: frontendPlan.title
        };
      };

      const backendPlanData = mapToBackendFormat(newPlan);
      
      await studyPlansApi.savePlan(userId, backendPlanData);
      setShowCreateModal(false);
      resetNewPlan();
      loadPlans();
      alert('学习计划创建成功！');
    } catch (error) {
      logger.error('创建计划失败:', error);
      alert(`创建失败: ${error.message}`);
    }
  };

  const resetNewPlan = () => {
    setNewPlan({
      title: '',
      subject: subjects[0]?.name || '数学',
      dailyTarget: 10,
      duration: 7,
      startDate: new Date().toISOString().split('T')[0]
    });
  };

  const validateNewPlan = () => {
    if (!newPlan.title.trim()) return '请输入计划名称';
    if (newPlan.title.length > 50) return '计划名称不能超过50个字符';
    if (newPlan.dailyTarget < 1 || newPlan.dailyTarget > 100) return '每日目标应在1-100之间';
    if (newPlan.duration < 1 || newPlan.duration > 365) return '计划时长应在1-365天之间';
    return null;
  };

  const handleUpdatePlanStatus = async (planId, newStatus) => {
    try {
      const updatedPlans = plans.map(plan => 
        plan.id === planId 
          ? { ...plan, status: newStatus, completedAt: newStatus === '已完成' ? new Date().toISOString() : null }
          : plan
      );
      
      await studyPlansApi.save(updatedPlans);
      setPlans(updatedPlans);
      
      if (selectedPlan && selectedPlan.id === planId) {
        setSelectedPlan(prev => ({ ...prev, status: newStatus }));
      }
    } catch (error) {
      logger.error('更新计划状态失败:', error);
      alert(`更新失败: ${error.message}`);
    }
  };

  const handleDeletePlan = async (planId) => {
    if (window.confirm('确定要删除这个学习计划吗？')) {
      try {
        const userId = getCurrentUserIdForApi();
        
        // 调用后端删除API
        await studyPlansApi.deletePlan(userId, planId);
        
        // 重新获取最新数据
        await loadPlans();
        setSelectedPlan(null);
        
        alert('学习计划删除成功！');
      } catch (error) {
        logger.error('删除计划失败:', error);
        alert(`删除失败: ${error.message}`);
      }
    }
  };

  // 详情页面
  if (selectedPlan) {
    const progress = calculateProgress(selectedPlan);
    const daysRemaining = getDaysRemaining(selectedPlan);
    const isCompleted = selectedPlan.status === '已完成';
    
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-blue-50 to-purple-50 z-50 overflow-y-auto">
        <div className="min-h-screen pb-6">
          <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
            <div className="flex items-center justify-between px-4 py-4">
              <button 
                onClick={() => setSelectedPlan(null)}
                className="flex items-center text-gray-600 hover:text-gray-800"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                返回
              </button>
              <h1 className="text-xl font-bold text-gray-900">计划详情</h1>
              <button 
                onClick={() => handleDeletePlan(selectedPlan.id)}
                className="text-red-500 hover:text-red-700"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>

          <div className="px-4 py-6 space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedPlan.title}</h2>
                  <div className="flex items-center space-x-3">
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getSubjectStyle(selectedPlan.subject)}`}>
                      {selectedPlan.subject}
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                      isCompleted ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                    }`}>
                      {selectedPlan.status}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600">{progress.toFixed(2)}%</div>
                  <div className="text-sm text-gray-500">完成度</div>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>进度</span>
                  <span>{progress.toFixed(2)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all duration-300 ${
                      isCompleted ? 'bg-green-500' : 'bg-gradient-to-r from-blue-500 to-purple-500'
                    }`}
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-3 bg-blue-50 rounded-xl">
                  <div className="text-xl font-bold text-blue-600">{selectedPlan.dailyTarget}</div>
                  <div className="text-xs text-blue-500">每日目标</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-xl">
                  <div className="text-xl font-bold text-purple-600">{selectedPlan.duration}</div>
                  <div className="text-xs text-purple-500">总天数</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-xl">
                  <div className="text-xl font-bold text-green-600">{isCompleted ? 0 : daysRemaining}</div>
                  <div className="text-xs text-green-500">剩余天数</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">计划时间轴</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-4"></div>
                  <div>
                    <div className="font-medium text-gray-900">计划开始</div>
                    <div className="text-sm text-gray-500">
                      {new Date(selectedPlan.startDate || selectedPlan.createdAt).toLocaleDateString('zh-CN')}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-4 ${
                    progress > 50 ? 'bg-blue-500' : 'bg-gray-300'
                  }`}></div>
                  <div>
                    <div className="font-medium text-gray-900">进度过半</div>
                    <div className="text-sm text-gray-500">
                      {progress > 50 ? '已完成' : '未完成'}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-4 ${
                    isCompleted ? 'bg-green-500' : 'bg-gray-300'
                  }`}></div>
                  <div>
                    <div className="font-medium text-gray-900">计划完成</div>
                    <div className="text-sm text-gray-500">
                      {isCompleted ? 
                        new Date(selectedPlan.completedAt).toLocaleDateString('zh-CN') : 
                        '未完成'
                      }
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 创建计划模态框
  if (showCreateModal) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">创建学习计划</h3>
              <button 
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">计划名称</label>
                <input
                  type="text"
                  value={newPlan.title}
                  onChange={(e) => setNewPlan({ ...newPlan, title: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="如：数学提升计划"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">选择科目</label>
                <select
                  value={newPlan.subject}
                  onChange={(e) => setNewPlan({ ...newPlan, subject: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {subjects.map(subject => (
                    <option key={subject.name} value={subject.name}>{subject.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">每日目标</label>
                  <input
                    type="number"
                    value={newPlan.dailyTarget}
                    onChange={(e) => setNewPlan({ ...newPlan, dailyTarget: parseInt(e.target.value) || 1 })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    min="1"
                    max="100"
                  />
                  <p className="text-xs text-gray-500 mt-1">题目/天</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">计划时长</label>
                  <input
                    type="number"
                    value={newPlan.duration}
                    onChange={(e) => setNewPlan({ ...newPlan, duration: parseInt(e.target.value) || 1 })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    min="1"
                    max="365"
                  />
                  <p className="text-xs text-gray-500 mt-1">天</p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">开始日期</label>
                <input
                  type="date"
                  value={newPlan.startDate}
                  onChange={(e) => setNewPlan({ ...newPlan, startDate: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleCreatePlan}
                  className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
                >
                  创建计划
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 主页面
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center justify-between px-4 py-4">
          <button 
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-gray-800"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            返回
          </button>
          <h1 className="text-xl font-bold text-gray-900">学习计划</h1>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
        
        <div className="flex px-4 pb-4">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center py-3 px-4 rounded-xl mr-2 last:mr-0 transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              <span className="font-medium">{tab.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-6">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <span className="ml-3 text-gray-600">加载中...</span>
          </div>
        ) : (
          <div className="space-y-4">
            {getFilteredPlans().length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📚</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {activeTab === 'current' ? '暂无进行中的计划' : 
                   activeTab === 'completed' ? '暂无已完成的计划' : '暂无学习计划'}
                </h3>
                <p className="text-gray-500 mb-6">
                  {activeTab === 'current' ? '创建一个新的学习计划开始学习吧！' : 
                   activeTab === 'completed' ? '完成一些计划后会显示在这里' : '创建你的第一个学习计划'}
                </p>
                {activeTab !== 'completed' && (
                  <button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition-colors"
                  >
                    创建计划
                  </button>
                )}
              </div>
            ) : (
              getFilteredPlans().map(plan => {
                const progress = calculateProgress(plan);
                const daysRemaining = getDaysRemaining(plan);
                const isCompleted = plan.status === '已完成';
                
                return (
                  <div 
                    key={plan.id} 
                    className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all cursor-pointer"
                    onClick={() => setSelectedPlan(plan)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{plan.title}</h3>
                        <div className="flex items-center space-x-3">
                          <div className={`px-3 py-1 rounded-full text-sm font-medium ${getSubjectStyle(plan.subject)}`}>
                            {plan.subject}
                          </div>
                          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                            isCompleted ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                          }`}>
                            {plan.status}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-blue-600">{progress.toFixed(1)}%</div>
                        <div className="text-xs text-gray-500">完成度</div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>进度</span>
                        <span>{progress.toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            isCompleted ? 'bg-green-500' : 'bg-gradient-to-r from-blue-500 to-purple-500'
                          }`}
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 bg-blue-50 rounded-xl">
                        <div className="text-lg font-bold text-blue-600">{plan.dailyTarget}</div>
                        <div className="text-xs text-blue-500">每日目标</div>
                      </div>
                      <div className="text-center p-3 bg-purple-50 rounded-xl">
                        <div className="text-lg font-bold text-purple-600">{plan.duration}</div>
                        <div className="text-xs text-purple-500">总天数</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-xl">
                        <div className="text-lg font-bold text-green-600">{isCompleted ? 0 : daysRemaining}</div>
                        <div className="text-xs text-green-500">剩余天数</div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
      
      <BottomNavigation onNavigate={onNavigate} currentPage="study-plan" />
    </div>
  );
};

export default StudyPlan;