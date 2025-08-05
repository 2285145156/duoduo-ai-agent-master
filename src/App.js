import React, { useState, useEffect } from 'react';
import CameraInterface from './components/CameraInterface';
import QuestionDisplay from './components/QuestionDisplay';
import ErrorBank from './components/ErrorBank';
import UserProfile from './components/UserProfile';
import StudyRecord from './components/StudyRecord';
import StudyStats from './components/StudyStats';
import StudyPlan from './components/StudyPlan';
import Leaderboard from './components/Leaderboard';
import Settings from './components/Settings';
import HelpFeedback from './components/HelpFeedback';
import AboutUs from './components/AboutUs';
import SubjectSelection from './components/SubjectSelection'; // 🆕 导入新组件
import urlHelper from './utils/urlHelper';
import axios from 'axios';
import userManager from './utils/userManager';
import CompanyFileUploader from './services/CompanyFileUploader';
import { 
  getApiConfig, 
  getEndpointConfig, 
  getUIConfig, 
  getConstants,
  getDefaultSubject 
} from './config';
import { storage } from './config/storage';
import './index.css';

// 获取配置
const apiConfig = getApiConfig();
const ocrEndpoint = getEndpointConfig('ocr');
const uiConfig = getUIConfig();
const constants = getConstants();

// 🔧 创建专门用于OCR的axios实例
const ocrApiClient = axios.create({
  baseURL: ocrEndpoint.baseUrl,
  timeout: ocrEndpoint.timeout,
  // 删除固定的Content-Type，让axios自动设置
});

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentSubject, setCurrentSubject] = useState(getDefaultSubject().name);
  const [currentPage, setCurrentPage] = useState(constants.DEFAULT_PAGE);
  const [error, setError] = useState(null);
  const [validAccess, setValidAccess] = useState(false);

  // 在组件加载时检查用户ID并保存到localStorage
  useEffect(() => {
    try {
      const userId = userManager.getCurrentUserId();
      
      // 将用户ID保存到localStorage，供其他组件使用
      storage.set(constants.STORAGE_KEYS.CURRENT_USER_ID, userId);
      
      setValidAccess(true);
      console.log(constants.MESSAGES.SUCCESS.USER_VALIDATED, userId);
    } catch (error) {
      setValidAccess(false);
      console.error(constants.MESSAGES.ERROR.USER_VALIDATION_FAILED, error.message);
      
      // 清除可能存在的无效用户ID
      storage.remove(constants.STORAGE_KEYS.CURRENT_USER_ID);
    }
  }, []);

  // 监听URL变化，重新验证用户ID
  useEffect(() => {
    const handlePopState = () => {
      userManager.revalidate();
      try {
        const userId = userManager.getCurrentUserId();
        storage.set(constants.STORAGE_KEYS.CURRENT_USER_ID, userId);
        setValidAccess(true);
      } catch (error) {
        storage.remove(constants.STORAGE_KEYS.CURRENT_USER_ID);
        setValidAccess(false);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handlePhotoUpload = async (file, subject) => {
    setLoading(true);
    setError(null);
    
    let qiniuImageUrl = null;
    
    try {
      // 1. 尝试上传到七牛云
      try {
        console.log(constants.MESSAGES.INFO.UPLOADING_TO_QINIU);
        const uploadResult = await CompanyFileUploader.uploadFile(file);
        // 🔧 修复：从返回的对象中提取真正的图片URL
        qiniuImageUrl = uploadResult.imageUrl;
        console.log(constants.MESSAGES.SUCCESS.QINIU_UPLOAD_SUCCESS, qiniuImageUrl);
      } catch (uploadError) {
        console.warn(constants.MESSAGES.WARNING.QINIU_UPLOAD_FAILED, uploadError.message);
      }

      // 2. 发送OCR请求 - 🔧 使用专门的axios实例
      const formData = new FormData();
      formData.append('image', file);
      formData.append('subject', subject);
      formData.append('userId', userManager.getCurrentUserId()); // 添加userId
      
      if (qiniuImageUrl) {
        formData.append('imageUrl', qiniuImageUrl);
      }

      console.log(constants.MESSAGES.INFO.SENDING_OCR_REQUEST, { 
        subject, 
        hasQiniuUrl: !!qiniuImageUrl,
        qiniuUrl: qiniuImageUrl 
      });
      
      // 🔧 使用专门的OCR客户端而不是全局axios
      const response = await ocrApiClient.post(apiConfig.paths.ocrSolve, formData);

      const responseData = response.data;
      
      // 使用后端返回的图片URL（可能是七牛云或本地）
      const resultData = {
        imageUrl: responseData.imageUrl || qiniuImageUrl || URL.createObjectURL(file),
        subject: String(responseData.subject || subject),
        question: String(responseData.question || constants.MESSAGES.DEFAULT.NO_QUESTION_RECOGNIZED),
        answer: String(responseData.answer || constants.MESSAGES.DEFAULT.NO_ANSWER_GENERATED),
        explanation: String(responseData.explanation || constants.MESSAGES.DEFAULT.NO_EXPLANATION_GENERATED)
      };

      console.log(constants.MESSAGES.SUCCESS.FINAL_RESULT, resultData);
      setResult(resultData);

    } catch (error) {
      console.error(constants.MESSAGES.ERROR.PROCESSING_FAILED, error);
      
      let errorMessage = constants.MESSAGES.ERROR.DEFAULT_PROCESSING_ERROR;
      if (error.response) {
        errorMessage = error.response.data || `${constants.MESSAGES.ERROR.SERVER_ERROR} (${error.response.status})`;
      } else if (error.request) {
        errorMessage = constants.MESSAGES.ERROR.CONNECTION_FAILED;
      }
      
      setResult({
        imageUrl: qiniuImageUrl || URL.createObjectURL(file),
        subject: subject,
        question: constants.MESSAGES.ERROR.PROCESSING_FAILED_TITLE,
        answer: constants.MESSAGES.ERROR.RETRY_MESSAGE,
        explanation: `${constants.MESSAGES.ERROR.ERROR_PREFIX}${errorMessage}`
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRetake = () => {
    setResult(null);
    setError(null);
    setCurrentPage(constants.DEFAULT_PAGE);
  };

  const handleNavigate = (page) => {
    if (!urlHelper.hasValidUserId()) {
      urlHelper.showInvalidAccessWarning();
      return;
    }

    setCurrentPage(page);
    setResult(null);
    setError(null);
    
    // 更新URL，保持userId参数
    urlHelper.navigateWithUserId(`?page=${page}`);
  };

  const handleBack = () => {
    handleNavigate(constants.PAGES.USER);
  };

  // 为帮助反馈和关于我们页面创建专门的返回处理函数
  const handleBackToUser = () => {
    handleNavigate(constants.PAGES.USER);
  };

  // 渲染当前页面
  const renderCurrentPage = () => {
    if (result) {
      return (
        <QuestionDisplay 
          result={result} 
          onRetake={handleRetake}
          onNavigate={handleNavigate}
        />
      );
    }

    // 如果没有有效的用户ID，显示错误页面
    if (!validAccess) {
      return (
        <div className={uiConfig.styles.accessDenied.container}>
          <div className={uiConfig.styles.accessDenied.content}>
            <div className={uiConfig.styles.accessDenied.icon}>
              {constants.ICONS.ACCESS_DENIED}
            </div>
            <h1 className={uiConfig.styles.accessDenied.title}>
              {constants.MESSAGES.ACCESS_DENIED.TITLE}
            </h1>
            <p className={uiConfig.styles.accessDenied.description}>
              {constants.MESSAGES.ACCESS_DENIED.DESCRIPTION}
              <br/>
              {constants.MESSAGES.ACCESS_DENIED.LINK_FORMAT}
              <br/>
              <code className={uiConfig.styles.accessDenied.code}>
                {constants.MESSAGES.ACCESS_DENIED.URL_EXAMPLE}
              </code>
            </p>
            <div className={uiConfig.styles.accessDenied.debugInfo}>
              {constants.MESSAGES.ACCESS_DENIED.DEBUG_INFO}{JSON.stringify(userManager.getDebugInfo(), null, 2)}
            </div>
            <button 
              onClick={() => window.history.back()}
              className={uiConfig.styles.accessDenied.button}
            >
              {constants.MESSAGES.ACCESS_DENIED.BACK_BUTTON}
            </button>
          </div>
        </div>
      );
    }

    // 页面路由映射
    const pageComponents = {
      [constants.PAGES.CAMERA]: () => (
        <CameraInterface 
          onCapture={handlePhotoUpload}
          loading={loading}
          currentSubject={currentSubject}
          onSubjectChange={setCurrentSubject}
          onNavigate={handleNavigate}
          error={error}
        />
      ),
      [constants.PAGES.ERROR_BANK]: () => 
        <ErrorBank onNavigate={handleNavigate} onBack={handleBack} />,
      [constants.PAGES.USER]: () => 
        <UserProfile onNavigate={handleNavigate} />,
      [constants.PAGES.STUDY_RECORD]: () => 
        <StudyRecord onNavigate={handleNavigate} onBack={handleBack} />,
      [constants.PAGES.STUDY_STATS]: () => 
        <StudyStats onNavigate={handleNavigate} onBack={handleBack} />,
      [constants.PAGES.STUDY_PLAN]: () => 
        <StudyPlan onNavigate={handleNavigate} onBack={handleBack} />,
      [constants.PAGES.LEADERBOARD]: () => 
        <Leaderboard onNavigate={handleNavigate} onBack={handleBack} />,
      [constants.PAGES.SETTINGS]: () => 
        <Settings onNavigate={handleNavigate} onBack={handleBack} />,
      [constants.PAGES.SUBJECT_SELECTION]: () => 
        <SubjectSelection onNavigate={handleNavigate} onBack={handleBack} />,
      [constants.PAGES.HELP]: () => 
        <HelpFeedback onNavigate={handleNavigate} onBack={handleBackToUser} />,
      [constants.PAGES.ABOUT]: () => 
        <AboutUs onNavigate={handleNavigate} onBack={handleBackToUser} />
    };

    // 渲染对应页面，如果页面不存在则渲染默认页面
    const PageComponent = pageComponents[currentPage] || pageComponents[constants.DEFAULT_PAGE];
    return PageComponent();
  };

  return (
    <div className="App">
      {renderCurrentPage()}
    </div>
  );
}

export default App;