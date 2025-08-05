import React, { useState, useRef, useEffect } from 'react';
import { getUserDetailById } from '../services/userApi';
import { getUserStats } from '../services/studentDataApi';
import BottomNavigation from './BottomNavigation';
import { getConstants, getUIConfig } from '../config';
import { createLogger } from '../config/logger';

// 获取配置
const constants = getConstants();
const uiConfig = getUIConfig();
const profileStyles = uiConfig.styles.userProfile;
// 删除：const configConstants = getConfigConstants();

// 创建组件日志器
const logger = createLogger('UserProfile');

const UserProfile = ({ onNavigate }) => {
  // 用户信息状态
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(null);
  const [noUserId, setNoUserId] = useState(false);

  const scrollContainerRef = useRef(null);
  
  // 拖拽相关状态
  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);
  const [scrollTop, setScrollTop] = useState(0);

  // 从URL获取userId的函数
  const getUserIdFromUrl = () => {
    const searchParams = new URLSearchParams(window.location.search);
    const userIdParam = searchParams.get('userid') || searchParams.get('userId');
    
    logger.debug('从URL获取userId:', {
      fullUrl: window.location.href,
      search: window.location.search,
      extractedUserId: userIdParam
    });
    
    return userIdParam;
  };

  // 组件加载时获取userId并加载用户信息
  useEffect(() => {
    const urlUserId = getUserIdFromUrl();
    
    if (!urlUserId) {
      logger.warn('URL中未找到userId参数');
      setNoUserId(true);
      setLoading(false);
      return;
    }
    
    setUserId(urlUserId);
    logger.info('从URL获取到userId:', urlUserId);
  }, []);

  // 当userId确定后，获取用户信息和统计数据
  useEffect(() => {
    if (!userId) return;
    
    const fetchUserInfo = async () => {
      setLoading(true);
      setError(null);
      
      logger.info('开始获取用户信息，userId:', userId);
      
      try {
        // 并行获取用户信息和统计数据
        const [userResponse, statsResponse] = await Promise.all([
          getUserDetailById(userId),
          getUserStats(userId)
        ]);

        if (userResponse.success && userResponse.data) {
          // 使用 userResponse.data 来获取实际的用户数据
          setUser({
            ...userResponse.data,  // 用户基本信息
            stats: statsResponse   // 统计数据
          });
        } else {
          setError('获取用户信息失败');
        }
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserInfo();
  }, [userId]);

  // 添加鼠标拖拽滚动功能
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleMouseDown = (e) => {
      setIsDragging(true);
      setStartY(e.pageY - container.offsetTop);
      setScrollTop(container.scrollTop);
    };

    const handleMouseMove = (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const y = e.pageY - container.offsetTop;
      const walk = (y - startY) * 2;
      container.scrollTop = scrollTop - walk;
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    const handleMouseLeave = () => {
      setIsDragging(false);
    };

    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseup', handleMouseUp);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousedown', handleMouseDown);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseup', handleMouseUp);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isDragging, startY, scrollTop]);

  // 简化：删除getUserLevel函数，因为我们不再显示等级
  // const getUserLevel = (stats) => {
  //   const totalQuestions = stats?.totalQuestions || 0;
  //   if (totalQuestions >= 1000) return { level: '', icon: '👑', color: 'text-yellow-600' };
  //   if (totalQuestions >= 500) return { level: '', icon: '🏆', color: 'text-purple-600' };
  //   if (totalQuestions >= 200) return { level: '', icon: '🎖️', color: 'text-blue-600' };
  //   if (totalQuestions >= 50) return { level: '', icon: '📚', color: 'text-green-600' };
  //   return { level: '', icon: '🌟', color: 'text-gray-600' };
  // };

  // 删除：const userLevel = getUserLevel(user?.stats);

  // 增强的菜单配置
  const menuItems = [
    {
      icon: '📊',
      title: '学习记录',
      subtitle: '查看学习历史和进度',
      page: 'studyRecord',
      badge: '',
      color: 'bg-blue-500',
      priority: 'high'
    },
    {
      icon: '📈',
      title: '学习统计',
      subtitle: '详细的学习数据分析',
      page: 'studyStats',
      badge: '',
      color: 'bg-green-500',
      priority: 'high'
    },
    {
      icon: '🏆',
      title: '排行榜',
      subtitle: '查看错题排行与趋势',
      page: 'leaderboard',
      badge: '',
      color: 'bg-purple-500',
      priority: 'high'
    },
    {
      icon: '📚',
      title: '学习计划',
      subtitle: '制定和管理学习目标',
      page: 'studyPlan',
      color: 'bg-orange-500',
      priority: 'medium'
    },
    {
      icon: '��', // 🆕 改变图标
      title: '科目选择', // 🆕 改变标题
      subtitle: '自定义显示的学科', // 🆕 改变副标题
      page: 'subjectSelection', // 🆕 改变页面路由
      color: 'bg-gray-500',
      priority: 'medium'
    },
    {
      icon: '💬',
      title: '帮助反馈',
      subtitle: '问题反馈和功能建议',
      page: 'help',  // 修改为 'help'
      color: 'bg-indigo-500',
      priority: 'low'
    },
    {
      icon: 'ℹ️',
      title: '关于我们',
      subtitle: '了解更多关于应用的信息',
      page: 'about',  // 修改为 'about'
      color: 'bg-teal-500',
      priority: 'low'
    }
  ];

  // 删除：const handleMenuClick = (page) => {
  //   logger.info(constants.LOG_MESSAGES.MENU_CLICK, page);
  //   onNavigate(page);
  // };

  // 无效访问页面
  if (noUserId) {
    return (
      <div className={profileStyles.error.container}>
        <div className={profileStyles.error.content}>
          <svg className={profileStyles.error.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <h2 className={profileStyles.error.title}>{constants.STATUS_TEXT.INVALID_ACCESS}</h2>
          <p className={profileStyles.error.description}>
            {constants.STATUS_TEXT.ACCESS_DENIED_DESC}
          </p>
          <p className={profileStyles.error.details}>
            {constants.STATUS_TEXT.ACCESS_FORMAT}
            <br />
            <code className={profileStyles.error.code}>
              {window.location.origin}?userid=用户ID
            </code>
          </p>
          <button
            onClick={() => window.history.back()}
            className={profileStyles.error.button}
          >
            {constants.STATUS_TEXT.BACK}
          </button>
        </div>
      </div>
    );
  }

  // 加载状态
  if (loading) {
    return (
      <div className={profileStyles.loading.container}>
        <div className={profileStyles.loading.content}>
          <div className={profileStyles.loading.spinner}></div>
          <p className={profileStyles.loading.text}>{constants.STATUS_TEXT.LOADING}</p>
          {userId && (
            <p className={profileStyles.loading.userId}>用户ID: {userId}</p>
          )}
        </div>
      </div>
    );
  }

  // 错误状态
  if (error && !user) {
    return (
      <div className={profileStyles.error.container}>
        <div className={profileStyles.error.content}>
          <svg className={profileStyles.error.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h2 className={profileStyles.error.title}>{constants.STATUS_TEXT.LOAD_FAILED}</h2>
          <p className={profileStyles.error.description}>{constants.STATUS_TEXT.NO_USER_INFO}</p>
          <p className={profileStyles.error.details}>{constants.STATUS_TEXT.ERROR_DETAILS} {error}</p>
          <button
            onClick={() => window.location.reload()}
            className={profileStyles.error.button}
          >
            {constants.STATUS_TEXT.RELOAD}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* 顶部装饰 */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-blue-600 to-purple-600 opacity-10"></div>
      
      {/* 滚动内容区域 */}
      <div 
        ref={scrollContainerRef}
        className="relative z-10 pb-24"
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        <div className="px-4 py-6 space-y-6">
          
          {/* 用户信息卡片 - 全新设计 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 relative overflow-hidden">
            {/* 背景装饰 */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full opacity-10 transform translate-x-8 -translate-y-8"></div>
            
            <div className="relative z-10">
              {/* 头像和基本信息 */}
              <div className="flex items-start space-x-4 mb-6">
                <div className="relative">
                  <img
                    src={user?.avatar || constants.DEFAULTS.AVATAR_URL}
                    alt="用户头像"
                    className="w-16 h-16 rounded-full border-4 border-white shadow-lg"
                    onError={(e) => {
                      e.target.src = constants.DEFAULTS.AVATAR_URL;
                    }}
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                </div>
                
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900 mb-1">
                    {user?.realName || user?.userName || '未知用户'}
                  </h2>
                  <p className="text-gray-600 mb-2">
                    {user?.grade || '未知年级'} • {user?.className || user?.class || '未知班级'}
                  </p>
                </div>
              </div>

              {/* 完全删除学习统计卡片区域 */}
            </div>
          </div>

          {/* 功能菜单 - 分优先级展示 */}
          <div className="space-y-4">
            {/* 高优先级功能 */}
            <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <span className="mr-2">⭐</span>
                核心功能
              </h3>
              {/* 功能菜单项的点击处理直接使用 onNavigate */}
              <div className="grid grid-cols-1 gap-3">
                {menuItems.filter(item => item.priority === 'high').map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-200 cursor-pointer transform hover:scale-[1.02]"
                    onClick={() => onNavigate(item.page)} // 直接使用onNavigate
                  >
                    <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center text-white text-xl shadow-lg`}>
                      {item.icon}
                    </div>
                    <div className="ml-4 flex-1">
                      <h4 className="font-semibold text-gray-900">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.subtitle}</p>
                    </div>
                    {item.badge && (
                      <div className="px-3 py-1 bg-red-500 text-white text-sm rounded-full ml-2">
                        {item.badge}
                      </div>
                    )}
                    <div className="text-gray-400 ml-2">
                      →
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 中等优先级功能 */}
            <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <span className="mr-2">🛠️</span>
                工具设置
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {menuItems.filter(item => item.priority === 'medium').map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-200 cursor-pointer transform hover:scale-[1.02]"
                    onClick={() => onNavigate(item.page)}
                  >
                    <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center text-white text-xl shadow-lg mb-3`}>
                      {item.icon}
                    </div>
                    <h4 className="font-semibold text-gray-900 text-center text-sm">{item.title}</h4>
                    <p className="text-xs text-gray-600 text-center mt-1">{item.subtitle}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 低优先级功能 */}
            <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <span className="mr-2">📋</span>
                其他功能
              </h3>
              <div className="space-y-2">
                {menuItems.filter(item => item.priority === 'low').map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all duration-200 cursor-pointer"
                    onClick={() => onNavigate(item.page)}
                  >
                    <div className={`w-8 h-8 ${item.color} rounded-lg flex items-center justify-center text-white text-sm shadow-sm`}>
                      {item.icon}
                    </div>
                    <div className="ml-3 flex-1">
                      <h4 className="font-medium text-gray-900">{item.title}</h4>
                      <p className="text-xs text-gray-600">{item.subtitle}</p>
                    </div>
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 底部装饰 */}
          <div className="text-center py-4">
            <p className="text-sm text-gray-500">
              继续努力，成为更好的自己！ 🌟
            </p>
          </div>
        </div>
      </div>

      {/* 底部导航 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-20">
        <BottomNavigation currentPage="user" onNavigate={onNavigate} />
      </div>
    </div>
  );
};

export default UserProfile;