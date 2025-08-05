/**
 * 应用常量定义
 */

const constants = {
  // HTTP状态码
  HTTP_STATUS: {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    SERVER_ERROR: 500
  },

  // 错误类型
  ERROR_TYPES: {
    NETWORK: 'network',
    VALIDATION: 'validation',
    AUTH: 'auth',
    SERVER: 'server',
    UNKNOWN: 'unknown'
  },

  // 题目类型
  QUESTION_TYPES: {
    CHOICE: 'choice',
    FILL: 'fill',
    ESSAY: 'essay',
    CALCULATION: 'calculation'
  },

  // 学习状态
  STUDY_STATUS: {
    NOT_SELECTED: '未选择',
    CORRECT: '正确', 
    INCORRECT: '错误',
    NOT_STARTED: '未开始',
    IN_PROGRESS: '进行中',
    COMPLETED: '已完成',
    PAUSED: '暂停',
    CANCELLED: '已取消'
  },

  // 文件类型
  FILE_TYPES: {
    IMAGE_JPEG: 'image/jpeg',
    IMAGE_PNG: 'image/png',
    IMAGE_JPG: 'image/jpg'
  },

  // 正则表达式
  REGEX: {
    EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PHONE: /^1[3-9]\d{9}$/,
    USER_ID: /^[A-Za-z0-9_-]+$/
  },

  // 默认URL和资源
  DEFAULTS: {
    AVATAR_URL: 'http://file.xueduoduo.com/icon/boy.png',
    COMPANY_DOMAIN: 'xueduoduo.com'
  },

  // 学科难度映射
  // DIFFICULTY_LEVELS: ['简单', '中等', '困难'], // 删除这一行

  // 结果状态
  RESULT_STATUS: {
    CORRECT: '正确',
    INCORRECT: '错误',
    PARTIAL: '部分正确'
  },

  // HTTP Content Types
  HTTP_CONTENT_TYPES: {
    MULTIPART_FORM_DATA: 'multipart/form-data',
    APPLICATION_JSON: 'application/json',
    APPLICATION_FORM_URLENCODED: 'application/x-www-form-urlencoded',
    TEXT_PLAIN: 'text/plain'
  },

  // 页面常量
  PAGES: {
    CAMERA: 'camera',
    ERROR_BANK: 'errorBank',
    USER: 'user',
    STUDY_RECORD: 'studyRecord',
    STUDY_STATS: 'studyStats',
    STUDY_PLAN: 'studyPlan',
    LEADERBOARD: 'leaderboard',
    SETTINGS: 'settings',
    SUBJECT_SELECTION: 'subjectSelection', // 🆕 添加科目选择页面
    HELP: 'help',
    ABOUT: 'about'
  },

  // 🔧 新增：导航标签配置
  NAVIGATION: {
    ERROR_BANK: '错题本',
    CAMERA: '拍题',
    USER: '我的'
  },

  // 默认配置
  DEFAULT_PAGE: 'camera',

  // 图标
  ICONS: {
    ACCESS_DENIED: '🚫',
    SUCCESS: '✅',
    ERROR: '❌',
    WARNING: '⚠️',
    INFO: 'ℹ️',
    LOADING: '⏳',
    CHECKMARK: '✓'
  },

  // 时间配置
  TIMING: {
    FEEDBACK_DELAY: 2000, // 反馈延迟时间
    AUTO_SAVE_INTERVAL: 5000, // 自动保存间隔
    RETRY_DELAY: 1000, // 重试延迟
    DEBOUNCE_DELAY: 300 // 防抖延迟
  },

  // 🔧 新增：分页配置
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 10,
    ERROR_BANK_PAGE_SIZE: 10,
    STUDY_RECORD_PAGE_SIZE: 10,
    LEADERBOARD_PAGE_SIZE: 20,
    MAX_VISIBLE_PAGES: 5,
    SCROLL_TO_TOP_ON_PAGE_CHANGE: true
  },

  // 🔧 新增：数值限制配置
  NUMERIC_LIMITS: {
    MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
    TIMEOUT_REQUESTS: 30000,        // 30秒
    RETRY_ATTEMPTS: 3,
    MIN_USER_ID_LENGTH: 3,
    MAX_PLAN_TITLE_LENGTH: 50,
    MAX_FEEDBACK_LENGTH: 500,
    MIN_DAILY_TARGET: 1,
    MAX_DAILY_TARGET: 100
  },

  // 🔧 新增：时间格式配置
  TIME_CONFIG: {
    LOCALE: 'zh-CN',
    TIME_FORMAT: {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit'
    },
    DATE_FORMAT: 'YYYY-MM-DD',
    DATETIME_FORMAT: 'YYYY-MM-DD HH:mm:ss',
    SHORT_DATE_FORMAT: 'MM-DD'
  },

  // 🔧 新增：动画配置
  ANIMATION_CONFIG: {
    DURATION: {
      FAST: 150,
      NORMAL: 300,
      SLOW: 500
    },
    EASING: {
      EASE_OUT: 'ease-out',
      EASE_IN: 'ease-in',
      EASE_IN_OUT: 'ease-in-out'
    },
    LOADING_DOTS: {
      DELAY_1: '0.2s',
      DELAY_2: '0.4s',
      DELAY_3: '0.6s'
    }
  },

  // 🔧 新增：通知配置
  NOTIFICATION_CONFIG: {
    ENABLED: true,
    AUTO_DISMISS: true,
    DISMISS_DELAY: 3000,
    TYPES: {
      SUCCESS: { icon: '✅', color: 'green' },
      ERROR: { icon: '❌', color: 'red' },
      WARNING: { icon: '⚠️', color: 'yellow' },
      INFO: { icon: 'ℹ️', color: 'blue' }
    }
  },

  // 全局变量配置
  GLOBAL_VARS: {
    WINDOW_VAR_NAME: 'myVar',
    REQUIRED_FIELDS: ['userId', 'schoolCode', 'userType']
  },

  // 消息常量
  MESSAGES: {
    SUCCESS: {
      USER_VALIDATED: '✅ 用户ID验证成功并已保存:',
      QINIU_UPLOAD_SUCCESS: '✅ 七牛云上传成功:',
      FINAL_RESULT: '✅ 最终结果:',
      RECORD_SAVED: '记录已保存',
      UPLOAD_SUCCESS: '上传成功'
    },
    ERROR: {
      USER_VALIDATION_FAILED: '❌ 用户ID验证失败:',
      PROCESSING_FAILED: '❌ 处理失败:',
      DEFAULT_PROCESSING_ERROR: '处理图片时发生错误',
      SERVER_ERROR: '服务器错误',
      CONNECTION_FAILED: '无法连接到服务器',
      PROCESSING_FAILED_TITLE: '处理失败',
      RETRY_MESSAGE: '请重新尝试',
      ERROR_PREFIX: '错误：',
      LOAD_FAILED: '加载失败',
      SAVE_FAILED: '保存失败',
      NETWORK_ERROR: '网络连接错误'
    },
    WARNING: {
      QINIU_UPLOAD_FAILED: '⚠️ 七牛云上传失败，将使用本地存储:',
      NO_DATA: '暂无数据'
    },
    INFO: {
      UPLOADING_TO_QINIU: '🔄 尝试上传到七牛云...',
      SENDING_OCR_REQUEST: '📤 发送OCR请求...',
      LOADING: '加载中...',
      UPLOADING: '上传中...',
      PROCESSING: '处理中...',
      LOADING_RECORDS: '正在加载学习记录...',
      LOADING_STATS: '正在加载学习统计...',
      AI_ANALYZING: 'AI正在分析中...'
    },
    DEFAULT: {
      NO_QUESTION_RECOGNIZED: '无法识别题目内容',
      NO_ANSWER_GENERATED: '无法生成答案',
      NO_EXPLANATION_GENERATED: '无法生成解析'
    },
    ACCESS_DENIED: {
      TITLE: '访问受限',
      DESCRIPTION: '请通过正确的链接进入系统',
      LINK_FORMAT: '链接格式：',
      URL_EXAMPLE: '?userid=您的用户ID',
      DEBUG_INFO: '调试信息：',
      BACK_BUTTON: '返回上一页'
    },
    PLACEHOLDERS: {
      PLAN_NAME: '例如：数学训练',
      PLAN_DESCRIPTION: '描述你的学习目标和计划...',
      FEEDBACK_CONTENT: '请描述您遇到的问题或建议...',
      SEARCH: '搜索...',
      SEARCH_QUESTIONS: '搜索题目、答案或解析...'
    }
  },

  // 用户提示消息
  USER_MESSAGES: {
    SUCCESS: {
      ANSWER_CORRECT: '太棒了！你答对了这道题！',
      ANSWER_INCORRECT_FEEDBACK: '已记录到错题本，继续加油！',
      PLAN_CREATED: '学习计划创建成功！',
      FEEDBACK_SENT: '反馈提交成功，感谢您的建议！'
    },
    ERROR: {
      ACCESS_ERROR: '访问错误',
      NO_USER_ID: '未找到有效的用户标识',
      INVALID_ACCESS: '请通过正确的链接访问此页面',
      LOADING_USER_INFO: '加载用户信息中...',
      NO_USER_INFO: '无法获取用户信息',
      ERROR_DETAILS: '错误详情:'
    },
    INFO: {
      LOADING: '加载中...',
      PROCESSING: '处理中...',
      SAVING: '保存中...'
    }
  },

  // 存储键名
  STORAGE_KEYS: {
    USER_ID: 'userId',
    USER_SETTINGS: 'userSettings',
    ERROR_BANK: 'errorBank',
    STUDY_RECORDS: 'studyRecords',
    STUDY_PLANS: 'studyPlans',
    RECENT_SUBJECTS: 'recentSubjects',
    SUBJECT_PREFERENCES: 'subjectPreferences' // 🆕 添加科目偏好存储键
  },

  // 设置页面配置
  SETTINGS: {
    TITLE: '设置',
    GROUPS: {
      NOTIFICATIONS: {
        TITLE: '通知设置',
        ITEMS: {
          NOTIFICATIONS: {
            LABEL: '推送通知',
            DESCRIPTION: '接收学习提醒和成就通知'
          },
          NIGHT_MODE: {
            LABEL: '夜间静音模式', 
            DESCRIPTION: '夜晚时段不发送通知'
          }
        }
      },
      LEARNING: {
        TITLE: '学习设置',
        ITEMS: {
          SOUND_EFFECTS: {
            LABEL: '音效反馈',
            DESCRIPTION: '答题时播放音效'
          }
        }
      },
      INTERFACE: {
        TITLE: '界面设置',
        ITEMS: {
          DARK_MODE: {
            LABEL: '深色模式',
            DESCRIPTION: '使用深色主题护眼'
          }
        }
      }
    },
    QUICK_ACTIONS: {
      HELP: '帮助反馈',
      ABOUT: '关于我们'
    }
  },

  // ErrorBank 页面配置
  ERROR_BANK: {
    TITLE: '错题本',
    DETAIL_TITLE: '题目详情',
    EMPTY_MESSAGE: '暂无错题数据',
    EMPTY_DESCRIPTION: '开始学习答题，答错的题目会自动加入错题本',
    SEARCH_PLACEHOLDER: '搜索题目、答案或解析...',
    LOADING_MESSAGE: '加载错题数据中...',
    DELETE_CONFIRM: '确定要删除这道错题吗？',
    SECTIONS: {
      IMAGE: '📷 题目图片',
      QUESTION: '📝 题目',
      ANSWER: '✅ 答案',
      EXPLANATION: '💡 解析',
      INFO: '📊 题目信息'
    },
    INFO_LABELS: {
      SUBJECT: '科目：',
      // 完全删除这行注释: // DIFFICULTY: '难度：', // 删除这一行
      DATE: '添加日期：'
    }
  },

  // PhotoUpload 页面配置
  PHOTO_UPLOAD: {
    LOADING: {
      TITLE: 'AI正在分析中...',
      DESCRIPTION: '请耐心等待，正在识别题目内容'
    },
    UPLOAD: {
      TITLE: '上传题目图片',
      DESCRIPTION: '拖拽图片到此处，或点击选择文件',
      FILE_INFO: '支持 JPG、PNG 格式，文件大小不超过 5MB'
    },
    TIPS: {
      TITLE: '📸 拍摄技巧',
      LIST: [
        '确保题目清晰可见，光线充足',
        '保持画面水平，避免倾斜',
        '包含完整的题目内容',
        '避免手指或阴影遮挡'
      ]
    }
  },

  // StudyPlan 页面配置
  STUDY_PLAN: {
    TITLE: '学习计划',
    DELETE_CONFIRM: '确定要删除这个学习计划吗？',
    TABS: {
      CURRENT: '进行中',
      COMPLETED: '已完成'
    },
    EMPTY: {
      NO_CURRENT: '暂无进行中的计划',
      NO_CURRENT_DESC: '创建一个学习计划来开始你的学习之旅',
      NO_COMPLETED: '暂无已完成的计划',
      NO_COMPLETED_DESC: '完成的学习计划会在这里显示',
      CREATE_BUTTON: '创建学习计划'
    },
    FORM: {
      CREATE_TITLE: '创建学习计划',
      NAME_LABEL: '计划名称',
      SUBJECT_LABEL: '学科',
      TARGET_LABEL: '每日目标（题数）',
      DESCRIPTION_LABEL: '计划描述（可选）',
      TARGET_PLACEHOLDER: '例如：10',
      DESCRIPTION_PLACEHOLDER: '描述一下你的学习计划...',
      CREATE_BUTTON: '创建计划',
      CANCEL_BUTTON: '取消'
    },
    STATUS: {
      MARK_COMPLETED: '标记为已完成',
      REACTIVATE: '重新激活',
      TARGET_PREFIX: '每日目标: ',
      TARGET_SUFFIX: ' 题',
      REMAINING_TODAY: '今日剩余',
      DAILY_TARGET: '每日目标'
    }
  },

  // HelpFeedback 页面配置
  HELP_FEEDBACK: {
    TITLE: '帮助与反馈',
    SECTIONS: {
      FAQ: '❓ 常见问题',
      FEEDBACK: '💭 意见反馈',
      CONTACT: '📞 联系我们'
    },
    FAQ: {
      ACCURACY: {
        QUESTION: '如何获得更准确的识别结果？',
        ANSWER: '1. 确保光线充足，避免阴影遮挡\n2. 将题目完整地放在画面中央\n3. 保持手机稳定，避免模糊\n4. 选择正确的学科类型'
      },
      RECOGNITION: {
        QUESTION: '为什么有时识别不准确？',
        ANSWER: '识别准确性受到图片质量、字迹清晰度、光线条件等因素影响。建议重新拍照或手动调整。'
      },
      RECORDS: {
        QUESTION: '如何查看学习记录？',
        ANSWER: '在用户中心点击"学习记录"即可查看您的学习历史，包括答题记录和错题本。'
      }
    },
    FORM: {
      TYPE_LABEL: '反馈类型',
      CONTENT_LABEL: '反馈内容',
      CONTACT_LABEL: '联系方式',
      OPTIONAL: '可选',
      CONTACT_PLACEHOLDER: 'QQ号/微信号/邮箱 (便于我们联系您)',
      SUBMIT: '提交反馈'
    },
    VALIDATION: {
      REQUIRED_CONTENT: '请输入反馈内容'
    },
    CONTACT: {
      EMAIL: '📧 邮箱：support@eduhui.com',
      WECHAT: '💬 微信群：扫码加入用户交流群',
      HOURS: '🕒 服务时间：周一至周五 9:00-18:00'
    },
    VERSION_INFO: '关于我们 · 版本 1.0.0'
  },

  // 🔧 添加统计标签定义
  // 统计标签
  STATS_LABELS: {
    STUDY_DAYS: '学习天数',
    QUESTIONS_ANSWERED: '答题数量', 
    ACCURACY: '正确率'
  },

  // 用户菜单配置
  USER_MENU: {
    STUDY_RECORD: {
      title: '学习记录',
      subtitle: '查看学习历史和进度'
    },
    STUDY_STATS: {
      title: '学习统计',
      subtitle: '详细的学习数据分析'
    },
    LEADERBOARD: {
      title: '排行榜',
      subtitle: '查看错题排行与趋势'
    },
    STUDY_PLAN: {
      title: '学习计划',
      subtitle: '制定和管理学习目标'
    },
    SETTINGS: {
      title: '设置',
      subtitle: '个人偏好和系统设置'
    },
    HELP_FEEDBACK: {
      title: '帮助反馈',
      subtitle: '问题反馈和功能建议'
    },
    ABOUT_US: {
      title: '关于我们',
      subtitle: '了解更多关于应用的信息'
    }
  },

  // 状态文本
  STATUS_TEXT: {
    LOADING: '正在加载用户信息...',
    INVALID_ACCESS: '无效访问',
    ACCESS_DENIED_DESC: '页面URL中缺少必要的用户ID参数。请通过正确的链接访问此页面。',
    ACCESS_FORMAT: '正确的访问格式：',
    LOAD_FAILED: '加载失败',
    NO_USER_INFO: '无法获取用户信息',
    RELOAD: '重新加载',
    BACK: '返回上一页'
  },

  // Console 日志消息（可选配置化）
  LOG_MESSAGES: {
    USER_ID_SUCCESS: '✅ 用户ID验证成功:',
    USER_ID_NOT_FOUND: '❌ 未找到有效的用户ID参数',
    STATS_SUCCESS: '✅ 统计数据获取成功:',
    API_FAILED: '❌ API调用失败，错误详情:',
    MENU_CLICK: '点击菜单项:'
  },

  // 弹窗确认消息
  CONFIRM_MESSAGES: {
    DELETE_PLAN: '确定要删除这个学习计划吗？',
    DELETE_ERROR_QUESTION: '确定要删除这道错题吗？',
    SAVE_PLAN: '学习计划已创建成功！',
    FEEDBACK_SENT: '反馈提交成功，感谢您的建议！',
    UNSAVED_CHANGES: '您有未保存的更改，确定要离开吗？'
  },

  // 用户管理相关错误
  USER_MANAGER_ERRORS: {
    INVALID_USER_ID: '用户ID未找到或无效，请通过正确的链接访问系统',
    ACCESS_ERROR: '⚠️ 访问错误：未找到有效的用户标识\n\n请确保：\n1. 通过正确的链接访问\n2. URL中包含用户ID参数\n\n如果问题持续存在，请联系客服。'
  },

  // 图片alt文本配置
  ALT_TEXTS: {
    USER_AVATAR: '用户头像',
    QUESTION_IMAGE: '题目图片',
    ERROR_QUESTION_IMAGE: '错题图片',
    LEADERBOARD_AVATAR: '头像'
  },

  // 动画延迟配置
  ANIMATION: {
    LOADING_DOT_DELAY_1: '0.2s',
    LOADING_DOT_DELAY_2: '0.4s',
    LOADING_DOT_DELAY_3: '0.6s'
  },

  // 内联样式配置
  INLINE_STYLES: {
    CURSOR_GRAB: 'grab',
    CURSOR_GRABBING: 'grabbing',
    USER_SELECT_NONE: 'none',
    SCROLLBAR_WIDTH_NONE: 'none',
    MS_OVERFLOW_STYLE_NONE: 'none'
  },

  // 通用样式类名
  COMMON_STYLES: {
    HIDDEN: 'hidden',
    VISIBLE: 'visible',
    BLOCK: 'block',
    INLINE: 'inline',
    INLINE_BLOCK: 'inline-block'
  },

  // 学习鼓励文本
  ENCOURAGEMENT_MESSAGES: {
    EXCELLENT: '🎉 优秀！你的学习状态很棒！',
    GOOD: '👏 不错的成绩，再接再厉！',
    AVERAGE: '📚 继续努力，你会有更大进步！',
    NEEDS_IMPROVEMENT: '💪 加油！多练习会有进步的！'
  },

  // 反馈类型
  FEEDBACK_TYPES: ['问题反馈', '功能建议', '其他'],

  // 默认文本
  DEFAULT_TEXTS: {
    PLAN_STATUS: '进行中',
    MY_RANKING: '我的排名',
    // MEDIUM_DIFFICULTY: '中等', // 删除这一行
    UNKNOWN_ERROR: '未知错误',
    USER_INFO_FAILED: '用户信息获取失败',
    TOKEN_FAILED: '获取Token失败'
  },

  // Mock 数据配置
  MOCK_DATA: {
    SAMPLE_QUESTION: '计算 2x + 3 = 7 的解',
    SAMPLE_PHYSICS_QUESTION: '一个物体从高度h自由落下，求落地时的速度',
    SAMPLE_PLAN_TITLE: '期末数学复习计划',
    SAMPLE_PLAN_TARGET: '提高成绩到95分以上',
    UPLOAD_SUCCESS_RECORDS: '学习记录上传成功',
    UPLOAD_FAILED_RECORDS: '学习记录上传失败',
    UPLOAD_SUCCESS_ERROR: '错题上传成功',
    UPLOAD_FAILED_ERROR: '错题上传失败',
    UPLOAD_SUCCESS_PLANS: '学习计划上传成功',
    UPLOAD_FAILED_PLANS: '学习计划上传失败',
    UPLOAD_SUCCESS_SETTINGS: '用户设置上传成功',
    UPLOAD_FAILED_SETTINGS: '用户设置上传失败'
  },

  // 学科数组配置
  SUBJECTS: ['数学', '物理', '化学', '英语', '语文'],

  // 答题结果配置
  ANSWER_RESULTS: ['正确', '错误'],

  // Console 日志消息扩展
  CONSOLE_MESSAGES: {
    // Mock API 测试相关
    MOCK_API_TEST_START: '🧪 开始测试所有Mock API接口...',
    MOCK_API_TEST_SUCCESS: '✅ 所有Mock API接口测试通过！',
    MOCK_API_TEST_FAILED: '❌ Mock API测试失败:',
    MOCK_API_RESULTS: '📊 Mock API 测试结果:',
    
    // 统计信息
    STATS_RECORDS_COUNT: '- 学习记录数:',
    STATS_ERROR_COUNT: '- 错题数:',
    STATS_PLANS_COUNT: '- 学习计划数:',
    STATS_SETTINGS_COUNT: '- 用户设置:',
    STATS_DATA: '- 统计数据:',
    
    // 用户管理相关
    USER_ID_FORMAT_INVALID: '❌ 用户ID格式无效:',
    USER_ID_FROM_STORAGE: '👤 从localStorage获取用户ID:',
    USER_ID_FROM_URL: '👤 从URL获取用户ID:',
    API_USER_ID_FAILED: '❌ 获取API用户ID失败:',
    
    // 错题本相关
    ERROR_BANK_SAVE_SUCCESS: '✅ 错题已保存到本地存储',
    ERROR_BANK_SAVE_FAILED: '❌ 保存错题失败:',
    STUDY_RECORD_SAVE_SUCCESS: '✅ 学习记录已保存到本地存储',
    STUDY_RECORD_SAVE_FAILED: '❌ 保存学习记录失败:',
    LOCAL_STORAGE_READ_FAILED: '读取本地存储失败:',
    
    // 代理设置
    PROXY_LOADING: '🟢 setupProxy.js 正在加载...',
    
    // API请求相关
    COMPANY_API_REQUEST: '🔍 发送公司API请求:',
    COMPANY_API_SUCCESS: '✅ 公司API响应成功:',
    COMPANY_API_ERROR: '❌ 公司API响应错误:',
    COMPANY_API_CALL_START: '🔍 开始调用公司用户API，userId:',
    COMPANY_API_CALL_SUCCESS: '✅ 公司API调用成功',
    COMPANY_API_CALL_FAILED: '❌ 公司用户API请求失败:',
    COMPANY_API_FALLBACK: '🔄 公司API无法访问，使用基础用户信息',
    
    // 学生数据API
    STUDENT_DATA_REQUEST: '📤 发送请求:',
    STUDENT_DATA_FAILED: '❌ 请求失败:',
    STUDENT_STATS_GET: '📊 获取用户统计数据:',
    STUDENT_STATS_SUCCESS: '✅ 用户统计数据获取成功:',
    STUDENT_STATS_FAILED: '❌ 获取用户统计数据失败:',
    STUDENT_DATA_SAVE: '💾 保存学生数据:',
    STUDENT_DATA_SAVE_SUCCESS: '✅ 学生数据保存成功:',
    STUDENT_DATA_SAVE_FAILED: '❌ 保存学生数据失败:',
    STUDENT_DATA_GET_SUCCESS: '✅ 学生数据获取成功:',
    STUDENT_DATA_GET_FAILED: '❌ 获取学生数据失败:',
    
    // 排行榜API
    LEADERBOARD_API_FAILED: '排行榜API请求失败:',
    LEADERBOARD_GET_DATA: '获取排行榜数据:',
    LEADERBOARD_CURRENT_USER: '当前用户ID:',
    LEADERBOARD_DATA_SUCCESS: '排行榜数据获取成功:',
    LEADERBOARD_DATA_FAILED: '获取排行榜数据失败:',
    LEADERBOARD_USER_RANK: '获取用户排名:',
    LEADERBOARD_USER_RANK_SUCCESS: '用户排名获取成功:',
    LEADERBOARD_USER_RANK_FAILED: '获取用户排名失败:'
  },

  // 本地存储成功消息
  LOCAL_STORAGE_MESSAGES: {
    ERROR_BANK_SAVE_SUCCESS: '错题保存成功',
    STUDY_RECORD_SAVE_SUCCESS: '学习记录保存成功'
  },

  // 错误消息配置
  ERROR_MESSAGES: {
    USER_INFO_FAILED: '用户信息获取失败',
    TOKEN_FAILED: '获取Token失败',
    UNKNOWN_ERROR: '未知错误'
  },

  // 🔧 新增：Mock数据配置
  MOCK_DATA_CONFIG: {
    STUDY_RECORDS_COUNT: 20,
    ERROR_QUESTIONS_COUNT: 15,
    STUDY_PLANS_COUNT: 8,
    DEFAULT_STATS_COUNT: 10
  },

  // 🔧 新增：UI提示配置
  UI_PROMPTS: {
    ALERT_CONFIG: {
      USE_NATIVE: false, // 是否使用原生alert
      CUSTOM_MODAL: true
    },
    CONFIRM_CONFIG: {
      USE_NATIVE: false,
      CUSTOM_MODAL: true
    }
  },

  // 用户信息相关常量
  USER_PROFILE: {
    DEFAULT_USER_ID: 'guest',
    DEFAULT_NAME: '游客用户',
    DEFAULT_NAME_PREFIX: '学生',
    DEFAULT_GRADE: '未设置',
    DEFAULT_SCHOOL: '未设置学校'
  },

  // 摄像头界面相关常量  
  CAMERA_INTERFACE: {
    DEFAULT_QUESTION: '无法识别题目内容',
    DEFAULT_ANSWER: '暂无答案',
    DEFAULT_EXPLANATION: '暂无解析',
    UPLOAD_ERROR: '上传失败，请重试',
    VALIDATION: {
      INVALID_TYPE: '请选择图片文件（JPG、PNG格式）',
      FILE_TOO_LARGE: '文件大小不能超过{size}MB'
    }
  }
};

/**
 * 获取常量配置
 */
export function getConstants() {
  return constants;
}

// 同时导出 constants 和 default
export { constants };
export default constants;
