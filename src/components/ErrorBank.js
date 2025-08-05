import React, { useState, useRef, useEffect, useCallback } from 'react';
import BottomNavigation from './BottomNavigation';
import LatexRenderer from './LatexRenderer';
import { errorBankApi } from '../services/studentDataApi';
import { getCurrentUserIdForApi } from '../utils/userManager';
import { 
  getSubjectStyle, 
  // 删除 getDifficultyStyle 导入
  getAllSubjects, 
  getUIConfig,
  getConstants
} from '../config';
import { createLogger } from '../config/logger';

// 获取配置
const uiConfig = getUIConfig();
const constants = getConstants();
const subjects = getAllSubjects();
const errorBankStyles = uiConfig.styles.errorBank;

// 创建组件日志器
const logger = createLogger('ErrorBank');

const ErrorBank = ({ onNavigate, onBack }) => {
  const [selectedSubject, setSelectedSubject] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [errorQuestions, setErrorQuestions] = useState([]);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const subjectScrollRef = useRef(null);
  
  // 🔧 使用配置化的分页设置
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = constants.PAGINATION.ERROR_BANK_PAGE_SIZE;
  
  // 拖拽相关状态
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // 保存操作状态
  const [saveOperationInProgress, setSaveOperationInProgress] = useState(false);

  // 科目选项 - 使用配置化科目
  const subjectOptions = ['全部', ...subjects.map(s => s.name)];

  // 添加去重函数
  const removeDuplicateQuestions = useCallback((questions) => {
    const seen = new Set();
    return questions.filter(question => {
      const key = `${question.subject}_${question.question}`;
      if (seen.has(key)) {
        logger.debug('发现重复题目，已过滤:', question.id);
        return false;
      }
      seen.add(key);
      return true;
    });
  }, []);

  // 初始化错题函数
  // 在initializeNewErrorQuestion函数中删除difficulty字段
  const initializeNewErrorQuestion = useCallback((questionData) => {
    const currentTime = new Date();
    const dateString = currentTime.toISOString().split('T')[0];
    
    return {
      id: questionData.id || `${getCurrentUserIdForApi()}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      studentId: getCurrentUserIdForApi(),
      subject: questionData.subject || subjects[0]?.name || constants.SUBJECTS[0],
      question: questionData.question || '',
      answer: questionData.answer || '',
      explanation: questionData.explanation || '',
      imageUrl: questionData.imageUrl || '',
      // 删除 difficulty: questionData.difficulty || constants.DEFAULT_TEXTS.MEDIUM_DIFFICULTY,
      mastered: questionData.mastered || false,
      date: questionData.date || dateString,
      addedAt: questionData.addedAt || currentTime.toISOString(),
      createdAt: questionData.createdAt || currentTime.toISOString(),
      updatedAt: questionData.updatedAt || currentTime.toISOString(),
      reviewCount: 0
    };
  }, []);

  // 保存函数
  const saveErrorQuestions = useCallback(async (questions) => {
    if (saveOperationInProgress) {
      logger.warn('保存操作正在进行中，跳过本次保存');
      return;
    }
    
    try {
      const userId = getCurrentUserIdForApi();
      logger.debug('保存时使用用户ID:', userId);
      setSaveOperationInProgress(true);
      logger.info('开始保存错题数据...');
      await errorBankApi.save(questions, userId);
      logger.success('错题数据保存成功');
    } catch (error) {
      logger.error('保存错题数据失败:', error);
      throw error;
    } finally {
      setSaveOperationInProgress(false);
    }
  }, [saveOperationInProgress]);

  // 数据加载函数
  const loadErrorQuestions = useCallback(async () => {
    logger.info('开始加载错题数据...');
    setLoading(true);
    
    try {
      const data = await errorBankApi.get();
      
      if (data && Array.isArray(data) && data.length > 0) {
        logger.success('成功获取错题数据，数量:', data.length);
        
        const normalizedData = data.map(question => initializeNewErrorQuestion(question));
        const deduplicatedData = removeDuplicateQuestions(normalizedData);
        
        setErrorQuestions(deduplicatedData);
        
        if (deduplicatedData.length !== data.length) {
          logger.info('自动保存标准化后的数据...');
          try {
            await errorBankApi.save(deduplicatedData);
          } catch (saveError) {
            logger.error('保存标准化数据失败:', saveError);
          }
        }
      } else {
        logger.warn('获取到空数据');
        setErrorQuestions([]);
      }
      
    } catch (error) {
      logger.error('加载错题数据失败', error);
      setErrorQuestions([]);
    } finally {
      setLoading(false);
    }
  }, [initializeNewErrorQuestion, removeDuplicateQuestions]);

  // 组件加载时自动加载错题数据
  useEffect(() => {
    loadErrorQuestions();
  }, [loadErrorQuestions]);

  // 删除错题函数
  const handleDeleteQuestion = useCallback(async (questionId) => {
    if (window.confirm(constants.ERROR_BANK.DELETE_CONFIRM)) {
      try {
        const updatedQuestions = errorQuestions.filter(q => q.id !== questionId);
        setErrorQuestions(updatedQuestions);
        await saveErrorQuestions(updatedQuestions);
        setSelectedQuestion(null);
        logger.success('错题删除成功');
      } catch (error) {
        logger.error('删除错题失败:', error);
        await loadErrorQuestions();
      }
    }
  }, [errorQuestions, saveErrorQuestions, loadErrorQuestions]);

  // 拖拽处理函数
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - subjectScrollRef.current.offsetLeft);
    setScrollLeft(subjectScrollRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - subjectScrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    subjectScrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  // 筛选错题
  const filteredQuestions = errorQuestions.filter(question => {
    const matchesSubject = selectedSubject === '全部' || question.subject === selectedSubject;
    const matchesSearch = searchQuery === '' || 
      question.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      question.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      question.explanation.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSubject && matchesSearch;
  });

  // 分页计算
  const totalPages = Math.ceil(filteredQuestions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentQuestions = filteredQuestions.slice(startIndex, endIndex);

  // 当筛选条件改变时重置到第一页
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedSubject, searchQuery]);

  // 分页控制函数
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      // 🔧 使用配置决定是否滚动到顶部
      if (constants.PAGINATION.SCROLL_TO_TOP_ON_PAGE_CHANGE) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };

  // 生成页码数组
  const getPageNumbers = () => {
    const pages = [];
    // 🔧 使用配置化的最大可见页数
    const maxVisiblePages = constants.PAGINATION.MAX_VISIBLE_PAGES;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const startPage = Math.max(1, currentPage - 2);
      const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
      
      if (startPage > 1) {
        pages.push(1);
        if (startPage > 2) {
          pages.push('...');
        }
      }
      
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
      
      if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
          pages.push('...');
        }
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  // 查看错题详情
  const handleViewDetail = (question) => {
    console.log('🔍 查看错题详情:', {
      id: question.id,
      subject: question.subject,
      question: question.question,
      answer: question.answer,
      explanation: question.explanation,
      hasQuestion: !!question.question,
      hasAnswer: !!question.answer,
      hasExplanation: !!question.explanation,
      questionLength: question.question?.length || 0,
      answerLength: question.answer?.length || 0,
      explanationLength: question.explanation?.length || 0
    });
    setSelectedQuestion(question);
  };

  // 关闭详细视图
  const handleCloseDetail = () => {
    setSelectedQuestion(null);
  };

  // 详细页面组件
  if (selectedQuestion) {
    return (
      <div className={errorBankStyles.detail.container}>
        <div className={errorBankStyles.detail.scrollContainer}>
          {/* 详细页面头部 - 简化返回按钮 */}
          <div className={errorBankStyles.detail.header}>
            <div className={errorBankStyles.detail.headerContent}>
              <button
                onClick={handleCloseDetail}
                className={errorBankStyles.detail.backButton}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  backgroundColor: '#f3f4f6',
                  border: '1px solid #d1d5db',
                  borderRadius: '50%',
                  color: '#374151',
                  transition: 'all 0.2s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#e5e7eb';
                  e.target.style.borderColor = '#9ca3af';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#f3f4f6';
                  e.target.style.borderColor = '#d1d5db';
                }}
              >
                <svg 
                  className="w-5 h-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h1 className={errorBankStyles.detail.title}>{constants.ERROR_BANK.DETAIL_TITLE}</h1>
              <div style={{ width: '40px' }}></div> {/* 占位元素保持布局平衡 */}
            </div>
          </div>

          {/* 错题详情内容 */}
          <div className={errorBankStyles.detail.content}>
            {/* 题目信息 */}
            <div className={errorBankStyles.detail.infoCard.container}>
              <h2 className={errorBankStyles.detail.infoCard.title}>{constants.ERROR_BANK.SECTIONS.INFO}</h2>
              <div className={errorBankStyles.detail.infoCard.grid}>
                <div>
                  <span className={errorBankStyles.detail.infoCard.label}>{constants.ERROR_BANK.INFO_LABELS.SUBJECT}</span>
                  <span className={`${errorBankStyles.detail.infoCard.value} ${getSubjectStyle(selectedQuestion.subject)}`}>
                    {selectedQuestion.subject}
                  </span>
                </div>
                {/* 删除难度显示部分 */}
                <div>
                  <span className={errorBankStyles.detail.infoCard.label}>{constants.ERROR_BANK.INFO_LABELS.DATE}</span>
                  <span className={errorBankStyles.detail.infoCard.value}>
                    {selectedQuestion.date}
                  </span>
                </div>
              </div>
            </div>

            {/* 题目图片 */}
            {selectedQuestion.imageUrl && (
              <div className={errorBankStyles.detail.section.container}>
                <h2 className={errorBankStyles.detail.section.title}>{constants.ERROR_BANK.SECTIONS.IMAGE}</h2>
                <div className={errorBankStyles.detail.section.content}>
                  <div className={errorBankStyles.detail.imageCard.container}>
                    <img
                      src={selectedQuestion.imageUrl}
                      alt={constants.ALT_TEXTS.ERROR_QUESTION_IMAGE}
                      className={errorBankStyles.detail.imageCard.image}
                      onError={(e) => {
                        console.warn('图片加载失败:', selectedQuestion.imageUrl);
                        e.target.style.display = 'none';
                        // 可以显示一个占位符或错误提示
                        const errorDiv = document.createElement('div');
                        errorDiv.textContent = '图片加载失败';
                        errorDiv.className = 'image-error-placeholder';
                        e.target.parentNode.appendChild(errorDiv);
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 题目内容 - 去掉调试信息 */}
            <div className={errorBankStyles.detail.section.container}>
              <h2 className={errorBankStyles.detail.section.title}>{constants.ERROR_BANK.SECTIONS.QUESTION}</h2>
              <div className={errorBankStyles.detail.section.content}>
                <LatexRenderer content={selectedQuestion.question} />
              </div>
            </div>

            {/* 正确答案 - 去掉调试信息 */}
            <div className={errorBankStyles.detail.section.container}>
              <h2 className={errorBankStyles.detail.section.title}>{constants.ERROR_BANK.SECTIONS.ANSWER}</h2>
              <div className={errorBankStyles.detail.section.content}>
                <div className={errorBankStyles.detail.answerCard.container}>
                  <LatexRenderer content={selectedQuestion.answer} />
                </div>
              </div>
            </div>

            {/* 详细解析 - 去掉调试信息 */}
            <div className={errorBankStyles.detail.section.container}>
              <h2 className={errorBankStyles.detail.section.title}>{constants.ERROR_BANK.SECTIONS.EXPLANATION}</h2>
              <div className={errorBankStyles.detail.section.content}>
                <LatexRenderer content={selectedQuestion.explanation} />
              </div>
            </div>

            {/* 操作按钮 */}
            <div className={errorBankStyles.detail.actions.container}>
              <button
                onClick={() => handleDeleteQuestion(selectedQuestion.id)}
                className={errorBankStyles.detail.actions.deleteButton}
              >
                删除错题
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 加载状态
  if (loading) {
    return (
      <div className={errorBankStyles.loading.container}>
        <div className={errorBankStyles.loading.content}>
          <div className={errorBankStyles.loading.spinner}></div>
          <p className={errorBankStyles.loading.text}>{constants.ERROR_BANK.LOADING_MESSAGE}</p>
        </div>
      </div>
    );
  }

  // 主页面渲染
  return (
    <div className={errorBankStyles.container}>
      {/* 顶部导航栏 */}
      <div className={errorBankStyles.header}>
        <div className={errorBankStyles.headerContent}>
          <button
            onClick={onBack}
            className={errorBankStyles.backButton}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className={errorBankStyles.title}>{constants.ERROR_BANK.TITLE}</h1>
          <div></div>
        </div>
      </div>

      <div className={errorBankStyles.content}>
        {/* 科目筛选器 */}
        <div className={errorBankStyles.subjectFilter.container}>
          <div
            ref={subjectScrollRef}
            className={errorBankStyles.subjectFilter.scrollContainer}
            style={{
              scrollbarWidth: constants.INLINE_STYLES.SCROLLBAR_WIDTH_NONE,
              msOverflowStyle: constants.INLINE_STYLES.MS_OVERFLOW_STYLE_NONE,
              cursor: constants.INLINE_STYLES.CURSOR_GRAB
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
          >
            {subjectOptions.map((subject) => (
              <button
                key={subject}
                onClick={() => setSelectedSubject(subject)}
                className={`${errorBankStyles.subjectFilter.button} ${
                  selectedSubject === subject 
                    ? errorBankStyles.subjectFilter.activeButton
                    : errorBankStyles.subjectFilter.inactiveButton
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </div>

        {/* 搜索框 */}
        <div className={errorBankStyles.search.container}>
          <div className={errorBankStyles.search.inputWrapper}>
            <svg className={errorBankStyles.search.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder={constants.ERROR_BANK.SEARCH_PLACEHOLDER}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={errorBankStyles.search.input}
            />
          </div>
        </div>

        {/* 错题列表 */}
        {currentQuestions.length === 0 ? (
          <div className={errorBankStyles.empty.container}>
            <div className={errorBankStyles.empty.content}>
              <div className={errorBankStyles.empty.icon}>📝</div>
              <h3 className={errorBankStyles.empty.title}>{constants.ERROR_BANK.EMPTY_MESSAGE}</h3>
              <p className={errorBankStyles.empty.description}>{constants.ERROR_BANK.EMPTY_DESCRIPTION}</p>
              <button
                onClick={() => onNavigate(constants.PAGES.CAMERA)}
                className={errorBankStyles.empty.button}
              >
                开始学习
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* 错题卡片列表 */}
            <div className={errorBankStyles.list.container}>
              {currentQuestions.map((question, index) => (
                <div key={question.id} className={errorBankStyles.list.item}>
                  <div className={errorBankStyles.list.itemContent}>
                    {/* 题目图片 */}
                    {question.imageUrl && (
                      <div className={errorBankStyles.list.imageContainer}>
                        <img
                          src={question.imageUrl}
                          alt={constants.ALT_TEXTS.ERROR_QUESTION_IMAGE}
                          className={errorBankStyles.list.image}
                        />
                      </div>
                    )}

                    {/* 题目信息 */}
                    <div className={errorBankStyles.list.header}>
                      <span className={`${errorBankStyles.list.subject} ${getSubjectStyle(question.subject)}`}>
                        {question.subject}
                      </span>
                      {/* 删除难度显示 */}
                    </div>

                    <div className={errorBankStyles.list.question}>
                      <LatexRenderer 
                        content={question.question.length > 100 ? 
                          question.question.substring(0, 100) + '...' : 
                          question.question
                        } 
                      />
                    </div>

                    <div className={errorBankStyles.list.meta}>
                      <span className={errorBankStyles.list.date}>{question.date}</span>
                      <button
                        onClick={() => handleViewDetail(question)}
                        className={errorBankStyles.list.viewButton}
                      >
                        查看详情
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 分页控件 */}
            {totalPages > 1 && (
              <div className={errorBankStyles.pagination.container}>
                <div className={errorBankStyles.pagination.content}>
                  <button
                    onClick={goToPrevPage}
                    disabled={currentPage === 1}
                    className={`${errorBankStyles.pagination.button} ${
                      currentPage === 1 ? errorBankStyles.pagination.disabledButton : ''
                    }`}
                  >
                    上一页
                  </button>

                  <div className={errorBankStyles.pagination.numbers}>
                    {getPageNumbers().map((page, index) => (
                      <React.Fragment key={index}>
                        {page === '...' ? (
                          <span className={errorBankStyles.pagination.ellipsis}>...</span>
                        ) : (
                          <button
                            onClick={() => goToPage(page)}
                            className={`${errorBankStyles.pagination.numberButton} ${
                              currentPage === page ? errorBankStyles.pagination.activeNumber : ''
                            }`}
                          >
                            {page}
                          </button>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <button
                    onClick={goToNextPage}
                    disabled={currentPage === totalPages}
                    className={`${errorBankStyles.pagination.button} ${
                      currentPage === totalPages ? errorBankStyles.pagination.disabledButton : ''
                    }`}
                  >
                    下一页
                  </button>
                </div>

                <div className={errorBankStyles.pagination.info}>
                  第 {currentPage} 页，共 {totalPages} 页，总计 {filteredQuestions.length} 道错题
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* 底部导航 */}
      <BottomNavigation currentPage={constants.PAGES.ERROR_BANK} onNavigate={onNavigate} />
    </div>
  );
};

export default ErrorBank;