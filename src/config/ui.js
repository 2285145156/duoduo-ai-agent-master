/**
 * UI和界面相关配置
 * 集中管理所有样式、颜色、布局等UI配置
 */

const uiConfig = {
  // 学科配置
  subjects: [
    { name: '语文', code: 'chinese', icon: '📚', color: 'red' },
    { name: '数学', code: 'math', icon: '🔢', color: 'blue' },
    { name: '英语', code: 'english', icon: '🇬🇧', color: 'green' },
    { name: '物理', code: 'physics', icon: '⚡', color: 'purple' },
    { name: '化学', code: 'chemistry', icon: '🧪', color: 'orange' },
    { name: '生物', code: 'biology', icon: '🧬', color: 'teal' },
    { name: '道德与法治', code: 'politics', icon: '⚖️', color: 'gray' },
    { name: '历史', code: 'history', icon: '📜', color: 'yellow' },
    { name: '其他', code: 'other', icon: '📖', color: 'indigo' }
  ],

  // 默认科目索引
  defaultSubjectIndex: 1, // 默认数学

  // 学科样式映射 - 用于标签显示
  subjectStyles: {
    '语文': 'bg-red-100 text-red-800',
    '数学': 'bg-blue-100 text-blue-800',
    '英语': 'bg-green-100 text-green-800',
    '物理': 'bg-purple-100 text-purple-800',
    '化学': 'bg-orange-100 text-orange-800',
    '生物': 'bg-teal-100 text-teal-800',
    '道德与法治': 'bg-gray-100 text-gray-800',
    '历史': 'bg-yellow-100 text-yellow-800',
    '其他': 'bg-indigo-100 text-indigo-800',
    'default': 'bg-gray-100 text-gray-800'
  },

  // 学科颜色映射（用于其他场景）
  subjectColors: {
    '语文': { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200' },
    '数学': { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200' },
    '英语': { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200' },
    '物理': { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-200' },
    '化学': { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-200' },
    '生物': { bg: 'bg-teal-100', text: 'text-teal-800', border: 'border-teal-200' },
    '道德与法治': { bg: 'bg-gray-100', text: 'text-gray-800', border: 'border-gray-200' },
    '历史': { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-200' },
    '其他': { bg: 'bg-indigo-100', text: 'text-indigo-800', border: 'border-indigo-200' },
    'default': { bg: 'bg-gray-100', text: 'text-gray-800', border: 'border-gray-200' }
  },

  // 答题结果状态样式
  resultStyles: {
    '正确': 'bg-green-100 text-green-800',
    '错误': 'bg-red-100 text-red-800',
    '部分正确': 'bg-yellow-100 text-yellow-800',
    '未选择': 'bg-gray-100 text-gray-800',
    '未评判': 'bg-gray-100 text-gray-800'
  },

  // 通用状态样式映射
  statusStyles: {
    'completed': 'bg-green-100 text-green-600',
    'in_progress': 'bg-orange-100 text-orange-600',
    'not_started': 'bg-gray-100 text-gray-600',
    'paused': 'bg-yellow-100 text-yellow-600',
    'cancelled': 'bg-red-100 text-red-600',
    'success': 'bg-green-100 text-green-600',
    'error': 'bg-red-100 text-red-600',
    'warning': 'bg-yellow-100 text-yellow-600',
    'info': 'bg-blue-100 text-blue-600'
  },



  // 主题颜色配置
  colors: {
    primary: {
      bg: 'bg-green-500',
      text: 'text-green-600',
      border: 'border-green-500',
      hover: 'hover:bg-green-600',
      focus: 'focus:ring-green-500',
      toggle: 'bg-green-500',
      light: 'bg-green-50',
      dark: 'bg-green-800'
    },
    secondary: {
      bg: 'bg-gray-500',
      text: 'text-gray-600',
      border: 'border-gray-500',
      hover: 'hover:bg-gray-600',
      focus: 'focus:ring-gray-500',
      light: 'bg-gray-50',
      dark: 'bg-gray-800'
    },
    success: {
      bg: 'bg-green-500',
      text: 'text-green-600',
      border: 'border-green-500',
      light: 'bg-green-50',
      hover: 'hover:bg-green-600',
      dark: 'bg-green-800'
    },
    error: {
      bg: 'bg-red-500',
      text: 'text-red-600',
      border: 'border-red-500',
      light: 'bg-red-50',
      hover: 'hover:bg-red-600',
      dark: 'bg-red-800'
    },
    warning: {
      bg: 'bg-yellow-500',
      text: 'text-yellow-600',
      border: 'border-yellow-500',
      light: 'bg-yellow-50',
      hover: 'hover:bg-yellow-600',
      dark: 'bg-yellow-800'
    },
    blue: {
      bg: 'bg-blue-500',
      text: 'text-blue-600',
      border: 'border-blue-500',
      light: 'bg-blue-50',
      hover: 'hover:bg-blue-600',
      dark: 'bg-blue-800'
    }
  },

  // 布局样式配置
  layouts: {
    fullScreen: 'min-h-screen bg-gray-50',
    centered: 'min-h-screen bg-gray-50 flex items-center justify-center',
    centeredWithPadding: 'min-h-screen bg-gray-50 flex items-center justify-center p-4',
    scrollable: 'h-screen overflow-y-auto pb-20',
    card: 'bg-white rounded-lg shadow-md',
    cardWithPadding: 'bg-white rounded-lg shadow-md p-4',
    cardWithBorder: 'bg-white rounded-lg shadow-md border border-gray-200',
    header: 'bg-white border-b border-gray-200 px-4 py-4',
    headerWithBack: 'bg-white border-b border-gray-200 px-4 py-4 flex items-center',
    
    // 新增的布局样式
    textCentered: 'text-center',
    flexBetween: 'flex items-center justify-between',
    flexCenter: 'flex items-center justify-center',
    flexCenterSpaced: 'flex items-center space-x-1',
    flexStart: 'flex items-start justify-between mb-4',
    flex1: 'flex-1',
    flexSpaced: 'flex space-x-3 mt-6',
    flexSpacedBottom: 'flex space-x-3 pt-4',
    
    // 容器样式
    container: 'px-4 space-y-3',
    contentSpaced: 'space-y-4',
    paddedContainer: 'px-4 py-6 pb-32 space-y-6',
    absoluteTop: 'absolute top-4 left-0 right-0 z-20',
    absoluteBottom: 'absolute bottom-0 left-0 right-0 bg-white bg-opacity-95 backdrop-blur-sm border-t border-gray-200',
    
    // 相对定位
    relative: 'relative',
    absolute: 'absolute inset-0 flex items-center justify-center bg-gray-100 mt-16',
    
    // 固定定位
    fixedBottom: 'fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200',
    
    // 模态框相关
    modalOverlay: 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4',
    modalContainer: 'bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto',
    modalPadding: 'p-6',
    
    // CameraInterface 特定样式
    cameraContainer: 'relative overflow-hidden',
    cameraPreview: 'object-cover',
    cameraPlaceholder: 'bg-gray-200 flex items-center justify-center',
    cameraError: 'text-center px-8',
    cameraHintText: 'bg-opacity-90 px-4 py-2 rounded-lg inline-block shadow-sm',
    cameraGuide: 'absolute inset-0 pointer-events-none',
    cameraGuideContainer: 'w-full h-full flex items-center justify-center',
    cameraCrosshair: 'relative',
    cameraCrosshairH: 'w-8 h-0.5 bg-white opacity-80 shadow-sm',
    cameraCrosshairV: 'w-0.5 h-8 bg-white opacity-80 shadow-sm',
    cameraBottomHint: 'absolute bottom-40 left-0 right-0 text-center',
    
    // 滚动相关
    subjectScroll: 'flex space-x-3 overflow-x-auto scrollbar-hide pb-2 select-none'
  },

  // 文本样式配置
  text: {
    title: 'text-2xl font-bold text-gray-800',
    titleLarge: 'text-xl font-bold text-gray-900',
    subtitle: 'text-lg font-semibold text-gray-900',
    body: 'text-gray-700',
    bodyBold: 'font-medium text-gray-900',
    caption: 'text-sm text-gray-500',
    captionBold: 'text-sm font-medium text-gray-600',
    error: 'text-red-600',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    required: 'text-red-500',
    
    // 新增文本样式
    centered: 'text-center',
    cardTitle: 'text-lg font-semibold text-gray-900 mb-2',
    statValue: 'text-2xl font-bold',
    statLabel: 'text-sm text-gray-500',
    
    // 相机界面相关
    cameraHint: 'text-gray-400 text-sm',
    errorTitle: 'font-medium',
    errorDescription: 'text-sm mt-1'
  },

  // 按钮样式配置
  buttons: {
    primary: 'bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors',
    success: 'bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors',
    error: 'bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors',
    secondary: 'bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors',
    outline: 'border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors',
    ghost: 'text-gray-600 hover:text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors',
    
    // 特殊按钮样式
    cameraButton: 'w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white shadow-xl hover:bg-green-600 transition-all transform hover:scale-105',
    subjectButton: 'px-4 py-2 rounded-full text-sm font-medium transition-colors',
    subjectActive: 'bg-green-500 text-white shadow-lg',
    subjectInactive: 'bg-gray-100 text-gray-600 hover:bg-gray-200',
    
    // 大小变体
    small: 'px-3 py-1 text-sm rounded-md',
    large: 'px-6 py-3 text-lg rounded-lg',
    
    // 图标按钮
    iconOnly: 'w-8 h-8 rounded-lg flex items-center justify-center',
    iconWithText: 'flex items-center px-3 py-2 rounded-lg',
    
    // 新增按钮样式
    link: 'text-blue-600 hover:text-blue-800',
    icon: 'mr-3',
    close: 'text-gray-400 hover:text-gray-600',
    
    // 相机相关按钮
    cameraShutter: 'w-16 h-16 border-4 border-white rounded-full flex items-center justify-center',
    cameraShutterInner: 'w-12 h-12 bg-white rounded-full',
    
    // 错误提示相关
    errorDismiss: 'ml-auto p-1 rounded-md hover:bg-red-200 transition-colors'
  },

  // 图标样式配置
  icons: {
    tiny: 'w-3 h-3',
    small: 'w-4 h-4',
    medium: 'w-6 h-6',
    large: 'w-8 h-8',
    xl: 'w-8 h-8',
    xxl: 'w-12 h-12',
    hero: 'w-16 h-16',
    avatar: 'w-20 h-20 rounded-full object-cover border-2 border-gray-200'
  },

  // 加载样式配置
  loading: {
    spinner: 'animate-spin rounded-full border-b-2',
    dots: 'w-2 h-2 rounded-full animate-pulse',
    primary: 'border-blue-600',
    success: 'border-green-600',
    container: 'text-center py-12',
    spinnerLarge: 'inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-500 mb-4',
    text: 'text-gray-500'
  },

  // 间距配置
  spacing: {
    xs: 'space-x-1',
    sm: 'space-x-2',
    md: 'space-x-3',
    lg: 'space-x-4',
    xl: 'space-x-6',
    xxl: 'space-x-8',
    spaceBetween: 'justify-between',
    
    // 垂直间距
    vxs: 'space-y-1',
    vsm: 'space-y-2',
    vmd: 'space-y-3',
    vlg: 'space-y-4',
    vxl: 'space-y-6',
    vxxl: 'space-y-8'
  },

  // 响应式网格配置
  grids: {
    cols2: 'grid grid-cols-2 gap-4',
    cols3: 'grid grid-cols-3 gap-4',
    stats: 'grid grid-cols-3 gap-4 pt-4 border-t border-gray-100'
  },

  // 表单样式配置
  forms: {
    input: 'w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
    textarea: 'w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none',
    select: 'w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
    label: 'block text-sm font-medium text-gray-700 mb-2',
    error: 'text-red-500 text-sm mt-1'
  },

  // 错误和警告样式
  alerts: {
    error: 'bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg shadow-lg',
    success: 'bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg shadow-lg',
    warning: 'bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded-lg shadow-lg',
    info: 'bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded-lg shadow-lg'
  },

  // 特殊效果样式
  effects: {
    currentUser: 'bg-green-50 border-l-4 border-green-500',
    hover: 'hover:bg-gray-50 cursor-pointer transition-colors',
    disabled: 'opacity-50 cursor-not-allowed',
    shadow: 'shadow-lg',
    rounded: 'rounded-lg',
    border: 'border border-gray-200'
  },

  // 徽章和标签样式
  badges: {
    default: 'inline-block px-3 py-1 rounded-full text-sm font-medium',
    success: 'bg-green-100 text-green-800',
    error: 'bg-red-100 text-red-800',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800',
    gray: 'bg-gray-100 text-gray-800'
  },

  // 分页配置
  pagination: {
    defaultPageSize: 10,
    maxPageSize: 50,
    showSizeChanger: true,
    showQuickJumper: true,
    maxVisiblePages: 5,
    styles: {
      container: 'fixed bottom-16 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 shadow-lg',
      button: 'flex items-center px-3 py-2 text-sm rounded-lg',
      activeButton: 'bg-green-500 text-white',
      disabledButton: 'text-gray-400 cursor-not-allowed',
      normalButton: 'text-gray-700 hover:bg-gray-100',
      pageInfo: 'text-center text-xs text-gray-500 mt-2'
    }
  },

  // 空状态配置
  emptyState: {
    styles: {
      container: 'text-center py-12',
      icon: 'w-16 h-16 text-gray-300 mx-auto mb-4',
      title: 'text-lg font-medium text-gray-900 mb-2',
      description: 'text-gray-500 mb-4',
      button: 'px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors'
    },
    messages: {
      noRecords: '暂无学习记录',
      noFilteredRecords: '该时间段暂无记录',
      noRecordsDescription: '开始拍照学习，记录就会出现在这里',
      noFilteredDescription: '试试选择其他时间段',
      actionText: '去拍照学习'
    }
  },

  // 卡片样式配置
  card: {
    styles: {
      container: 'bg-white rounded-lg p-4 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow',
      header: 'flex items-start justify-between mb-2',
      tags: 'flex items-center space-x-2',
      indexTag: 'text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded',
      subjectTag: 'px-2 py-1 rounded text-xs font-medium',
      resultTag: 'px-2 py-1 rounded text-xs font-medium',
      specialTag: 'px-2 py-1 rounded text-xs font-medium bg-orange-100 text-orange-600',
      title: 'font-medium text-gray-900 mb-2 line-clamp-2',
      footer: 'flex items-center justify-between text-sm text-gray-500',
      chevron: 'w-5 h-5 text-gray-400'
    }
  },

  // 筛选器样式配置
  filter: {
    container: 'bg-white px-4 py-3 border-b border-gray-200',
    buttonGroup: 'flex space-x-4',
    activeButton: 'bg-green-500 text-white',
    inactiveButton: 'bg-gray-100 text-gray-600 hover:bg-gray-200',
    button: 'px-4 py-2 rounded-full text-sm font-medium transition-colors'
  },

  // 等级系统配置
  gradeSystem: {
    levels: {
      '学霸之王': {
        minScore: 4000,
        color: 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white',
        icon: '👑'
      },
      '超级学者': {
        minScore: 3000,
        color: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white',
        icon: '🔥'
      },
      '资深学者': {
        minScore: 2000,
        color: 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white',
        icon: '⭐'
      },
      '进阶学者': {
        minScore: 1000,
        color: 'bg-gradient-to-r from-green-500 to-teal-500 text-white',
        icon: '📚'
      },
      '初级学者': {
        minScore: 0,
        color: 'bg-gradient-to-r from-gray-400 to-gray-500 text-white',
        icon: '🌱'
      }
    }
  },

  // 访问拒绝页面样式
  styles: {
    accessDenied: {
      container: 'min-h-screen bg-gray-50 flex items-center justify-center p-4',
      content: 'bg-white rounded-lg shadow-md p-8 max-w-md w-full text-center',
      icon: 'text-red-500 text-6xl mb-4',
      title: 'text-2xl font-bold text-gray-800 mb-4',
      description: 'text-gray-600 mb-6',
      code: 'bg-gray-100 px-2 py-1 rounded text-sm',
      debugInfo: 'text-xs text-gray-500 mb-4',
      button: 'bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600'
    },
    
    // UserProfile 样式配置
    userProfile: {
      // 容器和布局
      container: 'min-h-screen bg-gray-50',
      scrollContainer: 'overflow-y-auto cursor-grab select-none',
      content: 'px-4 py-6 pb-32 space-y-6',
      
      // 用户信息卡片
      userCard: {
        container: 'bg-white rounded-lg shadow-md p-6',
        userInfo: 'flex items-center space-x-4 mb-4',
        avatarContainer: 'relative',
        avatar: 'w-20 h-20 rounded-full object-cover border-2 border-gray-200',
        statusBadge: 'absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center',
        statusIcon: 'text-white text-xs',
        userDetails: 'flex-1',
        userName: 'text-2xl font-bold text-gray-800',
        userSchool: 'text-gray-600 text-base',
        userGrade: 'text-gray-500 text-sm',
        userCode: 'text-gray-400 text-sm mt-1'
      },
      
      // 统计数据
      stats: {
        container: 'grid grid-cols-3 gap-4 pt-4 border-t border-gray-100',
        item: 'text-center',
        value: 'text-2xl font-bold',
        label: 'text-xs text-gray-500',
        studyDays: 'text-blue-600',
        questions: 'text-green-600',
        accuracy: 'text-orange-600'
      },
      
      // 菜单列表
      menu: {
        container: 'bg-white rounded-lg shadow-md divide-y divide-gray-100',
        item: 'flex items-center p-4 hover:bg-gray-50 cursor-pointer transition-colors',
        icon: 'text-gray-400 mr-4',
        iconSize: 'w-6 h-6',
        content: 'flex-1',
        title: 'font-medium text-gray-800',
        subtitle: 'text-sm text-gray-500',
        arrow: 'w-5 h-5 text-gray-400'
      },
      
      // 底部导航容器
      navigation: {
        container: 'fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200',
        content: 'px-4 py-2'
      },
      
      // 调试信息
      debug: {
        container: 'mt-4 p-2 bg-gray-100 rounded text-xs text-gray-500 text-center'
      },
      
      // 错误状态
      error: {
        container: 'min-h-screen bg-gray-50 flex items-center justify-center p-4',
        content: 'bg-white rounded-lg shadow-md p-8 text-center max-w-md w-full',
        icon: 'w-16 h-16 text-red-500 mx-auto mb-4',
        title: 'text-xl font-bold text-gray-800 mb-2',
        description: 'text-gray-600 mb-4',
        details: 'text-sm text-gray-500 mb-4',
        code: 'bg-gray-100 px-2 py-1 rounded text-xs',
        button: 'bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors'
      },
      
      // 加载状态
      loading: {
        container: 'min-h-screen bg-gray-50 flex items-center justify-center',
        content: 'text-center',
        spinner: 'animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4',
        text: 'text-gray-600',
        userId: 'text-sm text-gray-500 mt-2'
      }
    },

    // AboutUs 样式配置
    aboutUs: {
      container: 'min-h-screen bg-gray-50',
      header: 'bg-white border-b border-gray-200 px-4 py-4 flex items-center',
      backButton: 'mr-4 p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors',
      title: 'text-xl font-semibold text-gray-900',
      content: 'px-4 py-6',
      
      // 应用Logo卡片
      logoCard: {
        container: 'bg-white rounded-lg p-8 text-center mb-6 shadow-sm',
        logo: 'w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl mx-auto mb-4 flex items-center justify-center',
        logoIcon: 'w-10 h-10 text-white',
        appName: 'text-2xl font-bold text-gray-900 mb-2',
        appDescription: 'text-gray-600 mb-4',
        version: 'inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium'
      },
      
      // 通用卡片
      card: {
        container: 'bg-white rounded-lg p-6 mb-6 shadow-sm',
        title: 'text-lg font-semibold text-gray-900 mb-4',
        text: 'text-gray-600 leading-relaxed mb-4',
        textLast: 'text-gray-600 leading-relaxed'
      },
      
      // 功能列表
      featureList: {
        container: 'space-y-4',
        item: 'flex items-start',
        iconContainer: 'w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3 mt-0.5',
        icon: 'w-4 h-4 text-green-600',
        content: 'flex-1',
        title: 'font-medium text-gray-900',
        description: 'text-sm text-gray-600 mt-1'
      },
      
      // 技术栈
      techStack: {
        container: 'space-y-3',
        item: 'flex justify-between items-center',
        label: 'text-gray-600',
        value: 'text-gray-900 font-medium'
      },
      
      // 联系方式
      contact: {
        container: 'space-y-4',
        item: 'flex items-center',
        icon: 'w-5 h-5 text-gray-400 mr-3',
        text: 'text-gray-600'
      },
      
      // 版权信息
      copyright: {
        container: 'text-center',
        text: 'text-gray-600 text-sm mb-2',
        slogan: 'text-gray-500 text-xs'
      }
    },

    // Leaderboard 样式配置
    leaderboard: {
      container: 'min-h-screen bg-gray-50',
      header: 'bg-white border-b border-gray-200 px-4 py-4 flex items-center',
      backButton: 'mr-4 p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors',
      title: 'text-xl font-semibold text-gray-900',
      content: 'pb-20',
      
      // 加载状态
      loading: {
        container: 'min-h-screen bg-gray-50 flex items-center justify-center',
        content: 'text-center',
        spinner: 'w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4',
        text: 'text-gray-600'
      },
      
      // 空状态
      empty: {
        container: 'flex items-center justify-center h-96',
        content: 'text-center',
        icon: 'text-6xl mb-4',
        title: 'text-lg font-medium text-gray-900 mb-2',
        description: 'text-gray-500 mb-4',
        button: 'bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors'
      },
      
      // 时间段选择器
      periodSelector: {
        container: 'bg-white px-4 py-3 border-b border-gray-200',
        buttonGroup: 'flex space-x-2 overflow-x-auto',
        button: 'flex-shrink-0 px-4 py-2 rounded-full font-medium text-sm transition-all',
        activeButton: 'bg-green-500 text-white',
        inactiveButton: 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      },
      
      // 我的排名卡片
      myRankCard: {
        container: 'mx-4 mt-4 mb-6',
        content: 'bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-4 text-white',
        userInfo: 'flex items-center justify-between',
        leftSection: 'flex items-center space-x-3',
        avatar: 'w-14 h-14 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-lg',
        avatarImg: 'w-full h-full rounded-full object-cover',
        details: 'flex-1',
        userName: 'font-bold text-lg',
        userSubtitle: 'text-green-100 text-sm',
        rightSection: 'text-right',
        rank: 'text-2xl font-bold',
        rankLabel: 'text-green-100 text-xs',
        stats: 'flex items-center justify-between mt-3 pt-3 border-t border-green-400',
        statItem: 'text-center',
        statValue: 'font-bold',
        statLabel: 'text-green-100 text-xs'
      },
      
      // 排行榜列表
      rankList: {
        container: 'mx-4 bg-white rounded-lg shadow-sm overflow-hidden',
        header: 'px-4 py-3 bg-gray-50 border-b border-gray-100',
        headerTitle: 'font-semibold text-gray-900',
        item: 'flex items-center px-4 py-3 border-b border-gray-50 last:border-b-0',
        currentUserItem: 'bg-green-50',
        rank: 'w-8 text-center font-bold text-lg',
        goldRank: 'text-yellow-500',
        silverRank: 'text-gray-400',
        bronzeRank: 'text-orange-400',
        normalRank: 'text-gray-600',
        avatar: 'w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center ml-3',
        avatarImg: 'w-full h-full rounded-full object-cover',
        avatarText: 'text-sm font-medium text-gray-600',
        userInfo: 'flex-1 ml-3',
        userName: 'font-medium text-gray-900',
        userDetails: 'text-sm text-gray-500',
        score: 'text-right',
        scoreValue: 'font-bold text-gray-900',
        scoreLabel: 'text-xs text-gray-500',
        levelBadge: 'text-xs px-2 py-1 rounded-full font-medium ml-2'
      }
    },

    // StudyStats 样式配置
    studyStats: {
      container: 'min-h-screen bg-gray-50',
      scrollContainer: 'h-screen overflow-y-auto pb-20',
      header: 'bg-white border-b border-gray-200 px-4 py-4',
      headerContent: 'flex items-center',
      backButton: 'mr-3',
      title: 'text-xl font-bold text-gray-900',
      content: 'px-4 py-6 space-y-6',
      
      // 加载状态
      loading: {
        container: 'min-h-screen bg-gray-50 flex items-center justify-center',
        content: 'text-center',
        spinner: 'animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4',
        text: 'text-gray-600'
      },
      
      // 时间段选择
      periodSelector: {
        container: 'bg-white mx-4 mt-4 rounded-lg shadow',
        buttonGroup: 'flex border-b border-gray-200',
        button: 'flex-1 py-3 px-4 text-sm font-medium border-b-2 transition-colors',
        activeButton: 'border-green-500 text-green-600',
        inactiveButton: 'border-transparent text-gray-500 hover:text-gray-700'
      },
      
      // 统计卡片
      statsCard: {
        container: 'bg-white rounded-lg shadow p-6',
        title: 'text-lg font-semibold text-gray-900 mb-4',
        statsGrid: 'grid grid-cols-3 gap-4 mb-6',
        statItem: 'text-center',
        statValue: 'text-2xl font-bold',
        statLabel: 'text-sm text-gray-500',
        totalValue: 'text-gray-900',
        correctValue: 'text-green-600',
        incorrectValue: 'text-red-600'
      },
      
      // 进度条
      progressBar: {
        container: 'mb-4',
        header: 'flex justify-between text-sm text-gray-600 mb-2',
        track: 'w-full bg-gray-200 rounded-full h-2',
        fill: 'h-2 rounded-full transition-all duration-300'
      },
      
      // 鼓励信息
      encouragement: {
        container: 'text-center p-3 rounded-lg',
        text: 'text-sm text-gray-600'
      },
      
      // 科目分析
      subjectAnalysis: {
        container: 'space-y-4',
        item: 'mb-4',
        header: 'flex items-center justify-between mb-2',
        subjectName: 'font-medium text-gray-900',
        stats: 'text-sm text-gray-500',
        progressTrack: 'w-full bg-gray-200 rounded-full h-2',
        progressFill: 'h-2 rounded-full transition-all duration-300'
      },
      
      // 总体统计
      overallStats: {
        grid: 'grid grid-cols-2 gap-4',
        item: 'text-center p-4 bg-gray-50 rounded-lg',
        value: 'text-xl font-bold text-gray-900',
        label: 'text-sm text-gray-500'
      },
      
      // 底部导航
      navigation: {
        container: 'fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200'
      }
    },

    // StudyRecord 样式配置
    studyRecord: {
      container: 'min-h-screen bg-gray-50 pb-20',
      loading: {
        container: 'min-h-screen flex items-center justify-center',
        content: 'text-center',
        spinner: 'w-8 h-8 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin',
        text: 'mt-4 text-gray-600'
      },
      header: {
        container: 'bg-white border-b border-gray-200 sticky top-0 z-10',
        content: 'flex items-center px-4 py-4',
        title: 'text-xl font-bold text-gray-900 ml-4',
        backButton: 'text-gray-600 hover:text-gray-800'
      },
      content: 'px-4 py-6 space-y-6',
      dateFilter: {
        container: 'bg-white rounded-lg shadow p-4 mb-6',
        buttonGroup: 'flex space-x-2',
        button: 'px-4 py-2 rounded-full text-sm font-medium transition-colors',
        activeButton: 'bg-green-500 text-white',
        inactiveButton: 'bg-gray-100 text-gray-600 hover:bg-gray-200'
      },
      stats: {
        container: 'bg-white rounded-lg shadow p-4',
        content: 'flex items-center justify-center space-x-4',
        item: 'text-center',
        label: 'text-sm text-gray-500',
        value: 'text-lg font-semibold text-gray-900',
        separator: 'text-gray-300'
      },
      list: {
        container: 'space-y-4',
        item: 'bg-white rounded-lg shadow',
        itemContent: 'p-4',
        imageContainer: 'mb-4',
        image: 'w-full h-48 object-cover rounded-lg',
        info: 'space-y-3',
        header: 'flex items-center justify-between',
        subject: 'px-3 py-1 rounded-full text-sm font-medium',
        result: 'px-3 py-1 rounded-full text-sm font-medium',
        question: 'text-gray-700',
        meta: 'flex items-center justify-between text-sm',
        time: 'text-gray-500',
        viewButton: 'text-blue-600 hover:text-blue-800'
      },
      pagination: {
        container: 'mt-6',
        content: 'flex items-center justify-center space-x-2',
        button: 'px-4 py-2 text-sm font-medium rounded-lg transition-colors',
        numbers: 'flex space-x-2',
        numberButton: 'w-8 h-8 flex items-center justify-center rounded-full text-sm transition-colors',
        activeNumber: 'bg-green-500 text-white',
        disabledButton: 'opacity-50 cursor-not-allowed'
      },
      empty: {
        container: 'text-center py-12',
        content: 'inline-block',
        icon: 'text-4xl mb-4',
        title: 'text-xl font-semibold text-gray-900 mb-2',
        description: 'text-gray-600 mb-6',
        button: 'px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors'
      }
    },

    // Settings 样式配置
    settings: {
      container: 'min-h-screen bg-gray-50',
      header: 'bg-white border-b border-gray-200 px-4 py-4',
      headerContent: 'flex items-center',
      backButton: 'mr-3',
      title: 'text-xl font-bold text-gray-900',
      content: 'px-4 py-6 pb-32 space-y-6',
      
      // 设置组
      group: {
        container: 'bg-white rounded-lg shadow-sm overflow-hidden',
        header: 'px-4 py-3 bg-gray-50 border-b border-gray-100',
        headerContent: 'flex items-center space-x-2',
        headerIcon: 'w-5 h-5',
        headerTitle: 'text-sm font-semibold text-gray-900',
        itemsContainer: 'divide-y divide-gray-100'
      },
      
      // 设置项
      item: {
        container: 'px-4 py-4',
        content: 'flex items-center justify-between',
        details: 'flex-1',
        header: 'flex items-center justify-between',
        title: 'text-base font-medium text-gray-900',
        description: 'text-sm text-gray-500 mt-1'
      },
      
      // 切换开关
      toggle: {
        container: 'relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
        enabledBg: 'bg-green-500',
        disabledBg: 'bg-gray-300',
        slider: 'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
        sliderEnabled: 'translate-x-6',
        sliderDisabled: 'translate-x-1'
      },
      
      // 快捷操作
      quickActions: {
        container: 'bg-white rounded-lg shadow-sm p-4',
        grid: 'grid grid-cols-2 gap-3',
        button: 'flex items-center justify-center px-3 py-2 rounded-lg transition-colors',
        helpButton: 'bg-blue-50 text-blue-700 hover:bg-blue-100',
        aboutButton: 'bg-gray-50 text-gray-700 hover:bg-gray-100',
        icon: 'w-4 h-4 mr-2'
      },
      
      // 底部导航
      navigation: {
        container: 'fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200'
      }
    },

    // QuestionDisplay 样式配置
    questionDisplay: {
      container: 'min-h-screen bg-gray-50',
      scrollContainer: 'h-screen overflow-y-auto pb-20',
      
      // 顶部导航
      header: {
        container: 'bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between',
        backButton: 'flex items-center text-gray-600 hover:text-gray-800',
        spacer: 'w-16'
      },
      
      // 科目标签
      subject: {
        container: 'flex items-center',
        tag: 'inline-block px-3 py-1 rounded-full text-sm font-medium'
      },
      
      // 内容卡片
      card: {
        container: 'bg-white rounded-lg shadow-sm p-6 mb-6',
        header: 'p-4 border-b border-gray-200',
        content: 'p-4',
        title: 'text-lg font-semibold text-gray-900 mb-4'
      },
      
      // 图片显示
      image: {
        container: 'w-full h-auto rounded-lg border border-gray-200'
      },
      
      // AI解答
      aiAnswer: {
        container: 'text-gray-700 leading-relaxed p-4 rounded-lg border-l-4',
        bgLight: 'bg-green-50',
        borderColor: 'border-green-500'
      },
      
      // 反馈按钮
      feedback: {
        container: 'flex space-x-3',
        button: 'flex-1 flex items-center justify-center px-4 py-3 rounded-lg transition-colors',
        correctButton: 'bg-green-50 text-green-700 hover:bg-green-200',
        incorrectButton: 'bg-red-50 text-red-700 hover:bg-red-200',
        selectedRing: 'ring-2',
        correctRing: 'ring-green-500',
        incorrectRing: 'ring-red-500',
        icon: 'w-5 h-5 mr-2'
      },
      
      // 状态显示
      status: {
        container: 'p-4 rounded-lg',
        correct: 'bg-green-50',
        incorrect: 'bg-red-50',
        correctBg: 'bg-green-50',
        warningBg: 'bg-yellow-50',
        content: 'flex items-center',
        icon: 'w-6 h-6 mr-2',
        iconSvg: 'w-6 h-6',
        text: 'font-medium'
      },
      
      // 添加缺少的explanation配置
      explanation: {
        container: 'mt-4 p-4 bg-gray-50 rounded-lg'
      },
      
      // 导航按钮
      navigation: {
        container: 'flex justify-center space-x-4 mt-8',
        button: 'px-6 py-3 rounded-lg font-medium transition-colors',
        retakeButton: 'bg-blue-500 text-white hover:bg-blue-600',
        errorBankButton: 'bg-orange-500 text-white hover:bg-orange-600'
      }
    },

    // ErrorBank 样式配置
    errorBank: {
      container: 'min-h-screen bg-gray-50 pb-20',
      header: 'bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10',
      headerContent: 'flex items-center justify-between',
      backButton: 'flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors',
      title: 'text-xl font-semibold text-gray-900',
      content: 'px-4 py-6 space-y-6',
      
      // 加载状态
      loading: {
        container: 'min-h-screen bg-gray-50 flex items-center justify-center',
        content: 'text-center',
        spinner: 'animate-spin rounded-full h-8 w-8 border-b-2 border-green-500 mx-auto mb-4',
        text: 'text-gray-600'
      },
      
      // 科目筛选器
      subjectFilter: {
        container: 'mb-4',
        scrollContainer: 'flex space-x-3 overflow-x-auto scrollbar-hide pb-2',
        button: 'flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap',
        activeButton: 'bg-green-500 text-white',
        inactiveButton: 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      },
      
      // 搜索框
      search: {
        container: 'mb-6',
        inputWrapper: 'relative',
        icon: 'absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400',
        input: 'w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent'
      },
      
      // 空状态
      empty: {
        container: 'flex items-center justify-center py-20',
        content: 'text-center',
        icon: 'text-6xl mb-4',
        title: 'text-xl font-semibold text-gray-900 mb-2',
        description: 'text-gray-600 mb-6',
        button: 'bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors'
      },
      
      // 错题列表
      list: {
        container: 'space-y-4',
        item: 'bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden',
        itemContent: 'p-4',
        imageContainer: 'mb-4',
        image: 'w-full h-48 object-cover rounded-lg',
        info: 'space-y-3',
        header: 'flex items-center justify-between',
        subject: 'px-2 py-1 rounded-full text-xs font-medium',
        difficulty: 'px-2 py-1 rounded-full text-xs font-medium',
        question: 'text-gray-900 text-sm',
        meta: 'flex items-center justify-between text-sm text-gray-500',
        date: 'text-gray-500',
        viewButton: 'text-green-600 hover:text-green-700 font-medium'
      },
      
      // 分页
      pagination: {
        container: 'mt-8 flex flex-col items-center space-y-4',
        content: 'flex items-center space-x-2',
        button: 'px-4 py-2 text-sm font-medium rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed',
        disabledButton: 'opacity-50 cursor-not-allowed',
        numbers: 'flex items-center space-x-1',
        numberButton: 'px-3 py-2 text-sm font-medium rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50',
        activeNumber: 'bg-green-500 text-white border-green-500',
        ellipsis: 'px-2 py-2 text-sm text-gray-500',
        info: 'text-sm text-gray-500'
      },
      
      // 详情页面
      detail: {
        container: 'min-h-screen bg-gray-50',
        scrollContainer: 'pb-20',
        header: 'bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10',
        headerContent: 'flex items-center justify-between',
        backButton: 'flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors',
        title: 'text-xl font-semibold text-gray-900',
        content: 'px-4 py-6 space-y-6',
        
        // 信息卡片
        infoCard: {
          container: 'bg-white rounded-lg shadow-sm border border-gray-200 p-4',
          title: 'text-lg font-semibold text-gray-900 mb-4',
          grid: 'grid grid-cols-2 gap-4',
          label: 'text-sm font-medium text-gray-600',
          value: 'text-sm text-gray-900'
        },
        
        // 章节
        section: {
          container: 'bg-white rounded-lg shadow-sm border border-gray-200 p-4',
          title: 'text-lg font-semibold text-gray-900 mb-4',
          content: 'text-gray-700'
        },
        
        // 图片卡片
        imageCard: {
          container: 'bg-gray-50 rounded-lg p-4',
          image: 'w-full h-auto rounded-lg'
        },
        
        // 答案卡片
        answerCard: {
          container: 'bg-green-50 rounded-lg p-4'
        },
        
        // 操作按钮
        actions: {
          container: 'flex justify-end space-x-3',
          deleteButton: 'bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors'
        }
      }
    },

    // PhotoUpload 样式配置
    photoUpload: {
      container: 'max-w-md mx-auto',
      
      // 加载状态
      loading: {
        container: 'flex flex-col items-center justify-center h-64 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300',
        spinnerContainer: 'w-16 h-16 rounded-full flex items-center justify-center',
        spinner: 'animate-spin rounded-full h-8 w-8 border-b-2',
        title: 'mt-4 text-lg font-medium text-gray-900',
        description: 'mt-2 text-sm text-gray-500',
        dots: {
          container: 'flex justify-center space-x-2 mt-4',
          dot: 'w-2 h-2 rounded-full animate-pulse'
        }
      },
      
      // 上传区域
      uploadArea: {
        container: 'relative border-2 border-dashed rounded-lg p-6 text-center transition-all',
        defaultBorder: 'border-gray-300 hover:border-gray-400',
        input: 'absolute inset-0 w-full h-full opacity-0 cursor-pointer',
        content: 'flex flex-col items-center',
        iconContainer: 'w-12 h-12 rounded-full flex items-center justify-center mb-4',
        icon: 'w-6 h-6',
        title: 'text-lg font-medium text-gray-900 mb-2',
        description: 'text-sm text-gray-500 mb-4',
        fileInfo: 'text-xs text-gray-400'
      },
      
      // 提示信息
      tips: {
        container: 'mt-8 rounded-lg p-4 w-full',
        title: 'font-medium text-gray-900 mb-2',
        list: 'text-sm text-gray-600 space-y-1'
      }
    },

    // LatexRenderer 样式配置
    latexRenderer: {
      container: 'whitespace-pre-wrap math-content',
      styles: {
        lineHeight: '1.8',
        fontSize: '16px',
        fontFamily: 'Times New Roman, serif'
      }
    }
  },

  // 相机界面样式配置
  camera: {
    container: 'relative overflow-hidden',
    loadingScreen: 'fixed inset-0 bg-white z-50 flex items-center justify-center',
    loadingContent: 'text-center',
    subjectSelector: {
      container: 'absolute top-4 left-0 right-0 z-20',
      wrapper: 'px-4',
      scroll: 'flex space-x-3 overflow-x-auto scrollbar-hide pb-2 select-none',
      indicator: 'flex justify-center mt-2',
      indicatorContainer: 'flex space-x-1',
      indicatorDot: 'w-2 h-2 rounded-full bg-gray-300'
    },
    preview: {
      container: 'absolute inset-0 flex items-center justify-center bg-gray-100 mt-16',
      video: 'w-full h-full object-cover',
      placeholder: 'w-full h-full bg-gray-200 flex items-center justify-center',
      errorContent: 'text-center px-8'
    },
    guide: {
      overlay: 'absolute inset-0 pointer-events-none',
      container: 'w-full h-full flex items-center justify-center',
      crosshair: 'relative',
      horizontalLine: 'absolute inset-0 flex items-center justify-center',
      verticalLine: 'absolute inset-0 flex items-center justify-center',
      hLine: 'w-8 h-0.5 bg-white opacity-80 shadow-sm',
      vLine: 'w-0.5 h-8 bg-white opacity-80 shadow-sm'
    },
    hint: {
      container: 'absolute bottom-40 left-0 right-0 text-center',
      text: 'bg-white bg-opacity-90 px-4 py-2 rounded-lg inline-block shadow-sm'
    },
    controls: {
      container: 'absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-20',
      buttonArea: 'flex items-center justify-center px-6 py-6 space-x-8',
      transparentContainer: 'absolute bottom-0 left-0 right-0 bg-transparent pb-20',
      wideButtonArea: 'flex items-center justify-center px-8 py-6 space-x-8',
      galleryButton: 'w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-200 hover:scale-105 transition-all duration-200',
      captureButton: 'w-20 h-20 bg-white border-4 border-gray-300 rounded-full flex items-center justify-center hover:border-green-500 hover:shadow-xl hover:scale-105 transition-all duration-200 active:scale-95',
      captureInner: 'w-16 h-16 bg-green-500 rounded-full flex items-center justify-center transition-all duration-200',
      captureCenter: 'w-12 h-12 bg-white rounded-full',
      flashButton: 'w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105',
      flashActive: 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200 shadow-md',
      flashInactive: 'bg-gray-100 text-gray-600 hover:bg-gray-200',
      flashDisabled: 'bg-gray-50 text-gray-300 cursor-not-allowed',
      navigation: 'border-t border-gray-200 bg-white',
      navContainer: 'max-w-md mx-auto px-4'
    },
    error: {
      container: 'absolute top-20 left-4 right-4 z-50',
      alert: 'bg-red-100 border border-red-200 rounded-lg p-4',
      content: 'flex items-start',
      icon: 'w-5 h-5 text-red-500 mt-0.5 mr-3 flex-shrink-0',
      text: 'flex-1',
      title: 'font-medium',
      description: 'text-sm mt-1'
    }
  },

  // 底部导航样式
  bottomNav: {
    container: 'fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200',
    navGrid: 'grid grid-cols-3 gap-4 py-3 px-4',
    button: 'flex flex-col items-center space-y-1 py-2',
    iconContainer: 'w-8 h-8 rounded-lg flex items-center justify-center transition-colors',
    text: 'text-xs transition-colors',
    inactiveIconBg: 'bg-gray-100',
    inactiveText: 'text-gray-600'
  },

  // 通用颜色配置
  commonColors: {
    gray: {
      bg100: 'bg-gray-100',
      bg200: 'bg-gray-200',
      bg300: 'bg-gray-300',
      text500: 'text-gray-500',
      text600: 'text-gray-600',
      text700: 'text-gray-700',
      text800: 'text-gray-800',
      border300: 'border-gray-300',
      border400: 'border-gray-400',
      hover: 'hover:bg-gray-50'
    },
    white: 'bg-white text-gray-900',
    transparent: 'bg-transparent'
  },

  // 结果颜色配置
  resultColors: {
    correct: 'text-green-600',
    incorrect: 'text-red-600',
    partial: 'text-yellow-600',
    default: 'text-gray-600'
  },

  // 通用布局类名
  commonStyles: {
    relative: 'relative',
    padding4: 'px-4',
    paddingY4: 'py-4',
    margin4: 'm-4',
    width100: 'w-full',
    height100: 'h-full'
  }
};

/**
 * 获取所有学科
 */
export function getAllSubjects() {
  return uiConfig.subjects;
}

/**
 * 获取学科信息
 * @param {string} subjectName - 学科名称
 */
export function getSubjectInfo(subjectName) {
  return uiConfig.subjects.find(subject => subject.name === subjectName);
}

/**
 * 获取学科样式
 * @param {string} subjectName - 学科名称
 */
export function getSubjectStyle(subjectName) {
  return uiConfig.subjectStyles[subjectName] || uiConfig.subjectStyles.default;
}

/**
 * 获取学科颜色
 * @param {string} subjectName - 学科名称
 */
export function getSubjectColors(subjectName) {
  return uiConfig.subjectColors[subjectName] || uiConfig.subjectColors.default;
}

/**
 * 获取答题结果样式
 * @param {string} result - 结果（正确/错误等）
 */
export function getResultStyle(result) {
  return uiConfig.resultStyles[result] || uiConfig.resultStyles['未评判'];
}

/**
 * 获取状态样式
 * @param {string} status - 状态
 */
export function getStatusStyle(status) {
  return uiConfig.statusStyles[status] || uiConfig.statusStyles['info'];
}



/**
 * 获取等级信息
 * @param {number} score - 积分
 */
export function getGradeLevel(score) {
  const levels = uiConfig.gradeSystem.levels;
  
  for (const [levelName, levelInfo] of Object.entries(levels)) {
    if (score >= levelInfo.minScore) {
      return {
        name: levelName,
        ...levelInfo
      };
    }
  }
  
  return {
    name: '初级学者',
    ...levels['初级学者']
  };
}

/**
 * 获取等级图标
 * @param {string} levelName - 等级名称
 */
export function getGradeLevelIcon(levelName) {
  const level = uiConfig.gradeSystem.levels[levelName];
  return level ? level.icon : '🌱';
}

/**
 * 获取等级颜色
 * @param {string} levelName - 等级名称
 */
export function getGradeLevelColor(levelName) {
  const level = uiConfig.gradeSystem.levels[levelName];
  return level ? level.color : uiConfig.gradeSystem.levels['初级学者'].color;
}

/**
 * 获取UI配置
 */
export function getUIConfig() {
  return uiConfig;
}

export { uiConfig };
export default uiConfig;
