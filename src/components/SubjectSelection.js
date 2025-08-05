import React, { useState, useEffect } from 'react';
import BottomNavigation from './BottomNavigation';
import { getAllSubjects, getUIConfig, getConstants } from '../config';
import { storage } from '../config/storage';
import { createLogger } from '../config/logger';

// 获取配置
const uiConfig = getUIConfig();
const constants = getConstants();
const subjects = getAllSubjects();

// 创建组件日志器
const logger = createLogger('SubjectSelection');

const SubjectSelection = ({ onNavigate, onBack }) => {
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // 加载已保存的科目偏好
  useEffect(() => {
    loadSubjectPreferences();
  }, []);

  const loadSubjectPreferences = () => {
    try {
      const saved = storage.get(constants.STORAGE_KEYS.SUBJECT_PREFERENCES);
      if (saved && Array.isArray(saved)) {
        setSelectedSubjects(saved);
      } else {
        // 默认选择所有科目
        const allSubjectNames = subjects.map(s => s.name);
        setSelectedSubjects(allSubjectNames);
      }
    } catch (error) {
      logger.error('加载科目偏好失败:', error);
      // 默认选择所有科目
      const allSubjectNames = subjects.map(s => s.name);
      setSelectedSubjects(allSubjectNames);
    } finally {
      setLoading(false);
    }
  };

  const saveSubjectPreferences = (newSelection) => {
    try {
      storage.set(constants.STORAGE_KEYS.SUBJECT_PREFERENCES, newSelection);
      logger.info('科目偏好已保存:', newSelection);
    } catch (error) {
      logger.error('保存科目偏好失败:', error);
    }
  };

  const handleSubjectToggle = (subjectName) => {
    const newSelection = selectedSubjects.includes(subjectName)
      ? selectedSubjects.filter(name => name !== subjectName)
      : [...selectedSubjects, subjectName];
    
    setSelectedSubjects(newSelection);
    saveSubjectPreferences(newSelection);
  };

  const handleSelectAll = () => {
    const allSubjectNames = subjects.map(s => s.name);
    setSelectedSubjects(allSubjectNames);
    saveSubjectPreferences(allSubjectNames);
  };

  const handleDeselectAll = () => {
    setSelectedSubjects([]);
    saveSubjectPreferences([]);
  };

  const handleReset = () => {
    const allSubjectNames = subjects.map(s => s.name);
    setSelectedSubjects(allSubjectNames);
    saveSubjectPreferences(allSubjectNames);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <div className="text-gray-600">正在加载...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* 顶部导航栏 */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button 
              onClick={onBack}
              className="flex items-center text-gray-600 hover:text-gray-800"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              返回
            </button>
            <h1 className="ml-3 text-xl font-semibold text-gray-900">科目选择</h1>
          </div>
          
          {/* 操作按钮 */}
          <div className="flex space-x-2">
            <button
              onClick={handleSelectAll}
              className="px-3 py-1.5 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              全选
            </button>
            <button
              onClick={handleDeselectAll}
              className="px-3 py-1.5 text-sm bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              全不选
            </button>
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="px-4 py-6 space-y-6">
        
        {/* 说明卡片 */}
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
          <div className="flex items-start space-x-3">
            <div className="text-2xl">💡</div>
            <div>
              <h3 className="text-lg font-semibold text-blue-900 mb-2">科目显示设置</h3>
              <p className="text-blue-800 text-sm leading-relaxed">
                选择您想要在拍照界面显示的科目。取消选择的科目将不会出现在科目选择器中，让您的学习更加专注。
              </p>
            </div>
          </div>
        </div>

        {/* 统计信息 */}
        <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-lg">📊</span>
              <span className="font-medium text-gray-900">
                已选择 {selectedSubjects.length} / {subjects.length} 个科目
              </span>
            </div>
            <button
              onClick={handleReset}
              className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
            >
              重置为默认
            </button>
          </div>
          
          {/* 进度条 */}
          <div className="mt-3">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(selectedSubjects.length / subjects.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* 科目列表 */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">可选科目</h2>
          </div>
          
          <div className="divide-y divide-gray-100">
            {subjects.map((subject, index) => (
              <div key={index} className="px-6 py-4">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedSubjects.includes(subject.name)}
                    onChange={() => handleSubjectToggle(subject.name)}
                    className="sr-only"
                  />
                  
                  <div className="flex items-center space-x-4 flex-1">
                    {/* 科目图标和信息 */}
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl shadow-lg ${
                        uiConfig.subjectColors[subject.name]?.bg.replace('bg-', 'bg-') || 'bg-gray-500'
                      }`}>
                        {subject.icon}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{subject.name}</h3>
                        <p className="text-sm text-gray-500">{subject.code}</p>
                      </div>
                    </div>
                    
                    {/* 自定义复选框 */}
                    <div className="ml-auto">
                      <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${
                        selectedSubjects.includes(subject.name)
                          ? 'bg-blue-500 border-blue-500'
                          : 'border-gray-300 hover:border-blue-400'
                      }`}>
                        {selectedSubjects.includes(subject.name) && (
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </div>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* 保存提示 */}
        <div className="bg-green-50 rounded-2xl p-4 border border-green-100">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-green-800 text-sm">
              您的选择将自动保存，并立即在拍照界面生效
            </span>
          </div>
        </div>
      </div>

      <BottomNavigation currentPage="user" onNavigate={onNavigate} />
    </div>
  );
};

export default SubjectSelection;