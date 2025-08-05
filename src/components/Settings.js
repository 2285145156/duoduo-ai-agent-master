import React, { useState, useEffect, useCallback } from 'react';
import BottomNavigation from './BottomNavigation';
import { userSettingsApi } from '../services/studentDataApi';
import { getCurrentUserIdForApi } from '../utils/userManager';
import { getConstants } from '../config';
import { createLogger } from '../config/logger';

const constants = getConstants();
const logger = createLogger('Settings');

const Settings = ({ onNavigate, onBack }) => {
  const [settings, setSettings] = useState({
    darkMode: false,
    pushNotifications: true,
    autoSaveErrorBank: true,
    voiceRecognition: false,
    fontSize: 'medium',
    language: 'zh-CN',
    studyReminders: true,
    soundEffects: true,
    vibration: true,
    autoBackup: true
  });

  const [user, setUser] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const loadSettings = useCallback(async () => {
    try {
      const userId = getCurrentUserIdForApi();
      const savedSettings = await userSettingsApi.get(userId);
      if (savedSettings) {
        setSettings(prev => ({ ...prev, ...savedSettings }));
      }
    } catch (error) {
      logger.error('加载设置失败:', error);
    }
  }, []);

  const loadUserInfo = useCallback(async () => {
    try {
      const userId = getCurrentUserIdForApi();
      setUser({
        id: userId,
        name: '用户' + userId.slice(-4),
        avatar: constants.DEFAULTS.AVATAR_URL
      });
    } catch (error) {
      logger.error('加载用户信息失败:', error);
    }
  }, []);

  useEffect(() => {
    loadSettings();
    loadUserInfo();
  }, [loadSettings, loadUserInfo]);

  const saveSettings = async (newSettings) => {
    try {
      const userId = getCurrentUserIdForApi();
      await userSettingsApi.save(newSettings, userId);
      setSettings(newSettings);
      
      if (newSettings.darkMode !== settings.darkMode) {
        logger.info('主题已切换:', newSettings.darkMode ? '深色' : '浅色');
      }
    } catch (error) {
      logger.error('保存设置失败:', error);
    }
  };

  const handleToggle = async (key) => {
    const newSettings = { ...settings, [key]: !settings[key] };
    await saveSettings(newSettings);
  };

  const handleSelectChange = async (key, value) => {
    const newSettings = { ...settings, [key]: value };
    await saveSettings(newSettings);
  };

  const settingGroups = [
    {
      title: '通知设置',
      icon: '🔔',
      items: [
        {
          key: 'pushNotifications',
          label: '推送通知',
          description: '接收学习提醒和重要通知',
          type: 'toggle'
        },
        {
          key: 'studyReminders',
          label: '学习提醒',
          description: '定时提醒学习计划',
          type: 'toggle'
        },
        {
          key: 'soundEffects',
          label: '声音效果',
          description: '开启操作音效',
          type: 'toggle'
        },
        {
          key: 'vibration',
          label: '震动反馈',
          description: '操作时的震动反馈',
          type: 'toggle'
        }
      ]
    },
    {
      title: '学习设置',
      icon: '📚',
      items: [
        {
          key: 'autoSaveErrorBank',
          label: '自动保存错题',
          description: '答错的题目自动加入错题本',
          type: 'toggle'
        },
        {
          key: 'voiceRecognition',
          label: '语音识别',
          description: '启用语音输入功能',
          type: 'toggle'
        },
        {
          key: 'autoBackup',
          label: '自动备份',
          description: '自动备份学习数据',
          type: 'toggle'
        }
      ]
    },
    {
      title: '界面设置',
      icon: '🎨',
      items: [
        {
          key: 'darkMode',
          label: '深色模式',
          description: '切换为深色主题',
          type: 'toggle'
        },
        {
          key: 'fontSize',
          label: '字体大小',
          description: '调整界面字体大小',
          type: 'select',
          options: [
            { value: 'small', label: '小' },
            { value: 'medium', label: '中' },
            { value: 'large', label: '大' }
          ]
        },
        {
          key: 'language',
          label: '语言',
          description: '选择界面语言',
          type: 'select',
          options: [
            { value: 'zh-CN', label: '简体中文' },
            { value: 'en', label: 'English' }
          ]
        }
      ]
    }
  ];

  const quickActions = [
    {
      title: '清除缓存',
      description: '清除应用缓存数据',
      icon: '🗑️',
      action: () => {
        if (window.confirm('确定要清除缓存吗？')) {
          localStorage.clear();
          alert('缓存已清除');
        }
      }
    },
    {
      title: '数据导出',
      description: '导出学习数据',
      icon: '📤',
      action: () => {
        alert('数据导出功能即将上线');
      }
    },
    {
      title: '意见反馈',
      description: '向我们反馈问题和建议',
      icon: '💭',
      action: () => onNavigate('helpFeedback')
    },
    {
      title: '关于我们',
      description: '了解更多应用信息',
      icon: 'ℹ️',
      action: () => onNavigate('aboutUs')
    }
  ];

  const renderToggle = (key, isEnabled) => (
    <button
      onClick={() => handleToggle(key)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        isEnabled ? 'bg-blue-500' : 'bg-gray-200'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          isEnabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );

  const renderSelect = (key, options) => (
    <select
      value={settings[key]}
      onChange={(e) => handleSelectChange(key, e.target.value)}
      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    >
      {options.map(option => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );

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
          <h1 className="text-xl font-bold text-gray-900">设置</h1>
          <div className="w-16"></div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* 用户信息卡片 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center space-x-4 mb-4">
            <img
              src={user?.avatar || constants.DEFAULTS.AVATAR_URL}
              alt="用户头像"
              className="w-16 h-16 rounded-full border-4 border-white shadow-lg"
            />
            <div>
              <h2 className="text-xl font-bold text-gray-900">{user?.name || '用户'}</h2>
              <p className="text-gray-600">ID: {user?.id}</p>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <button
              onClick={() => onNavigate('user')}
              className="flex-1 py-2 px-4 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
            >
              个人中心
            </button>
            <button
              onClick={() => setShowLogoutModal(true)}
              className="flex-1 py-2 px-4 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
            >
              退出登录
            </button>
          </div>
        </div>

        {/* 设置组 */}
        {settingGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <span className="mr-2 text-xl">{group.icon}</span>
                {group.title}
              </h2>
            </div>
            
            <div className="divide-y divide-gray-100">
              {group.items.map((item, itemIndex) => (
                <div key={item.key} className="px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{item.label}</h3>
                      <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                    </div>
                    <div className="ml-4">
                      {item.type === 'toggle' && renderToggle(item.key, settings[item.key])}
                      {item.type === 'select' && renderSelect(item.key, item.options)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* 快捷操作 */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <span className="mr-2 text-xl">⚡</span>
              快捷操作
            </h2>
          </div>
          
          <div className="divide-y divide-gray-100">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{action.icon}</span>
                  <div className="text-left">
                    <h3 className="font-medium text-gray-900">{action.title}</h3>
                    <p className="text-sm text-gray-500">{action.description}</p>
                  </div>
                </div>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        </div>

        {/* 版本信息 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">EduHui 智能学习助手</h3>
            <p className="text-gray-600 mb-4">版本 1.0.0</p>
            <div className="flex justify-center space-x-4 text-sm text-gray-500">
              <span>© 2024 EduHui</span>
              <span>•</span>
              <button 
                onClick={() => onNavigate('aboutUs')}
                className="text-blue-600 hover:text-blue-800"
              >
                服务条款
              </button>
              <span>•</span>
              <button 
                onClick={() => onNavigate('aboutUs')}
                className="text-blue-600 hover:text-blue-800"
              >
                隐私政策
              </button>
            </div>
          </div>
        </div>

        {/* 开发者信息 */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 border border-purple-200">
          <div className="text-center">
            <div className="text-3xl mb-2">🚀</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">持续改进中</h3>
            <p className="text-gray-600 text-sm">
              我们正在不断优化产品体验，如有问题或建议，欢迎反馈给我们！
            </p>
          </div>
        </div>
      </div>

      {/* 退出登录确认模态框 */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm">
            <div className="p-6 text-center">
              <div className="text-5xl mb-4">👋</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">确定要退出登录吗？</h3>
              <p className="text-gray-600 mb-6">退出后需要重新登录才能使用完整功能</p>
              
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowLogoutModal(false)}
                  className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    // 清除用户数据
                    localStorage.clear();
                    sessionStorage.clear();
                    // 重定向到登录页面或刷新页面
                    window.location.href = '/';
                  }}
                  className="flex-1 py-3 px-4 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors"
                >
                  确定退出
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <BottomNavigation currentPage="settings" onNavigate={onNavigate} />
    </div>
  );
};

export default Settings;