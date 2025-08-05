import React from 'react';
import { getUIConfig } from '../config';

// 获取配置
const uiConfig = getUIConfig();
const aboutStyles = uiConfig.styles.aboutUs;

const AboutUs = ({ onBack }) => {
  return (
    <div className={aboutStyles.container}>
      {/* 顶部导航栏 */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="flex items-center text-gray-600 hover:text-gray-800">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            返回
          </button>
          <h1 className="text-xl font-bold text-gray-900">关于我们</h1>
          <div className="w-16"></div>
        </div>
      </div>
      <div className={aboutStyles.header}>
        <button 
          onClick={onBack}
          className={aboutStyles.backButton}
        >
          <svg className={uiConfig.icons.large} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className={aboutStyles.title}>关于我们</h1>
      </div>

      <div className={aboutStyles.content}>
        {/* 应用Logo和名称 */}
        <div className={aboutStyles.logoCard.container}>
          <div className={aboutStyles.logoCard.logo}>
            <svg className={aboutStyles.logoCard.logoIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h2 className={aboutStyles.logoCard.appName}>EduHui</h2>
          <p className={aboutStyles.logoCard.appDescription}>智能拍照答题助手</p>
          <div className={aboutStyles.logoCard.version}>
            v1.0.0
          </div>
        </div>

        {/* 应用介绍 */}
        <div className={aboutStyles.card.container}>
          <h3 className={aboutStyles.card.title}>应用介绍</h3>
          <p className={aboutStyles.card.text}>
            EduHui 是一款专为学生打造的智能学习助手，通过先进的AI技术，为您提供便捷的拍照答题服务。只需拍摄题目照片，即可获得详细的解题步骤和知识点解析。
          </p>
          <p className={aboutStyles.card.textLast}>
            我们致力于让学习变得更加简单高效，帮助每一位学生在学习路上走得更远。
          </p>
        </div>

        {/* 核心功能 */}
        <div className={aboutStyles.card.container}>
          <h3 className={aboutStyles.card.title}>核心功能</h3>
          <div className={aboutStyles.featureList.container}>
            <div className={aboutStyles.featureList.item}>
              <div className={aboutStyles.featureList.iconContainer}>
                <svg className={aboutStyles.featureList.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className={aboutStyles.featureList.content}>
                <h4 className={aboutStyles.featureList.title}>智能拍照识别</h4>
                <p className={aboutStyles.featureList.description}>高精度OCR技术，快速识别题目内容</p>
              </div>
            </div>
            
            <div className={aboutStyles.featureList.item}>
              <div className={aboutStyles.featureList.iconContainer}>
                <svg className={aboutStyles.featureList.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div className={aboutStyles.featureList.content}>
                <h4 className={aboutStyles.featureList.title}>AI智能解答</h4>
                <p className={aboutStyles.featureList.description}>基于通义千问大模型，提供准确答案</p>
              </div>
            </div>
            
            <div className={aboutStyles.featureList.item}>
              <div className={aboutStyles.featureList.iconContainer}>
                <svg className={aboutStyles.featureList.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className={aboutStyles.featureList.content}>
                <h4 className={aboutStyles.featureList.title}>详细解析</h4>
                <p className={aboutStyles.featureList.description}>步骤清晰的解题过程，帮助理解知识点</p>
              </div>
            </div>
            
            <div className={aboutStyles.featureList.item}>
              <div className={aboutStyles.featureList.iconContainer}>
                <svg className={aboutStyles.featureList.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div className={aboutStyles.featureList.content}>
                <h4 className={aboutStyles.featureList.title}>错题收集</h4>
                <p className={aboutStyles.featureList.description}>自动收集错题，便于复习巩固</p>
              </div>
            </div>
          </div>
        </div>

        {/* 技术支持 */}
        <div className={aboutStyles.card.container}>
          <h3 className={aboutStyles.card.title}>技术支持</h3>
          <div className={aboutStyles.techStack.container}>
            <div className={aboutStyles.techStack.item}>
              <span className={aboutStyles.techStack.label}>前端框架</span>
              <span className={aboutStyles.techStack.value}>React 18</span>
            </div>
            <div className={aboutStyles.techStack.item}>
              <span className={aboutStyles.techStack.label}>UI框架</span>
              <span className={aboutStyles.techStack.value}>Tailwind CSS</span>
            </div>
            <div className={aboutStyles.techStack.item}>
              <span className={aboutStyles.techStack.label}>后端框架</span>
              <span className={aboutStyles.techStack.value}>Spring Boot 3</span>
            </div>
            <div className={aboutStyles.techStack.item}>
              <span className={aboutStyles.techStack.label}>AI模型</span>
              <span className={aboutStyles.techStack.value}>通义千问</span>
            </div>
          </div>
        </div>

        {/* 联系我们 */}
        <div className={aboutStyles.card.container}>
          <h3 className={aboutStyles.card.title}>联系我们</h3>
          <div className={aboutStyles.contact.container}>
            <div className={aboutStyles.contact.item}>
              <svg className={aboutStyles.contact.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className={aboutStyles.contact.text}>support@eduhui.com</span>
            </div>
            <div className={aboutStyles.contact.item}>
              <svg className={aboutStyles.contact.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className={aboutStyles.contact.text}>400-123-4567</span>
            </div>
            <div className={aboutStyles.contact.item}>
              <svg className={aboutStyles.contact.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className={aboutStyles.contact.text}>北京市海淀区中关村大街1号</span>
            </div>
          </div>
        </div>

        {/* 版权信息 */}
        <div className={aboutStyles.card.container}>
          <div className={aboutStyles.copyright.container}>
            <p className={aboutStyles.copyright.text}>
              © 2024 EduHui. All rights reserved.
            </p>
            <p className={aboutStyles.copyright.slogan}>
              让每个学生都能享受智能学习的乐趣
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;