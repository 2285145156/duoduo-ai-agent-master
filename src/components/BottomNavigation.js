import React from 'react';
import { getUIConfig } from '../config/ui';
import { getConstants } from '../config/constants';

// 获取配置
const uiConfig = getUIConfig();
const constants = getConstants();

const BottomNavigation = ({ currentPage, onNavigate }) => {
  const getButtonStyle = (page) => {
    return currentPage === page 
      ? uiConfig.colors.primary.bg 
      : uiConfig.bottomNav.inactiveIconBg;
  };

  const getTextStyle = (page) => {
    return currentPage === page 
      ? `${uiConfig.colors.primary.text} font-medium` 
      : uiConfig.bottomNav.inactiveText;
  };

  const getIconStyle = (page) => {
    return currentPage === page 
      ? 'w-5 h-5 text-white'
      : 'w-5 h-5 text-gray-600';
  };

  return (
    <div className={uiConfig.bottomNav.container}>
      <div className={uiConfig.bottomNav.navGrid}>
        <button 
          onClick={() => onNavigate('errorBank')}
          className={uiConfig.bottomNav.button}
        >
          <div className={`${uiConfig.bottomNav.iconContainer} ${getButtonStyle('errorBank')}`}>
            <svg className={getIconStyle('errorBank')} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <span className={`${uiConfig.bottomNav.text} ${getTextStyle('errorBank')}`}>
            {constants.NAVIGATION.ERROR_BANK}
          </span>
        </button>
        
        <button 
          onClick={() => onNavigate('camera')}
          className={uiConfig.bottomNav.button}
        >
          <div className={`${uiConfig.bottomNav.iconContainer} ${getButtonStyle('camera')}`}>
            <svg className={getIconStyle('camera')} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <span className={`${uiConfig.bottomNav.text} ${getTextStyle('camera')}`}>
            {constants.NAVIGATION.CAMERA}
          </span>
        </button>
        
        <button 
          onClick={() => onNavigate('user')}
          className={uiConfig.bottomNav.button}
        >
          <div className={`${uiConfig.bottomNav.iconContainer} ${getButtonStyle('user')}`}>
            <svg className={getIconStyle('user')} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <span className={`${uiConfig.bottomNav.text} ${getTextStyle('user')}`}>
            {constants.NAVIGATION.USER}
          </span>
        </button>
      </div>
    </div>
  );
};

export default BottomNavigation; 