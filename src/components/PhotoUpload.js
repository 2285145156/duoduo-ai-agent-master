import React, { useState } from 'react';
import { getUIConfig, getConstants } from '../config';

// 获取配置
const uiConfig = getUIConfig();
const constants = getConstants();
const photoUploadStyles = uiConfig.styles.photoUpload;

const PhotoUpload = ({ onFileSelect, loading }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragOver(false);
    
    const files = event.dataTransfer.files;
    if (files && files[0]) {
      onFileSelect(files[0]);
    }
  };

  if (loading) {
    return (
      <div className={photoUploadStyles.loading.container}>
        <div className={`${photoUploadStyles.loading.spinnerContainer} ${uiConfig.colors.primary.light}`}>
          <div className={`${photoUploadStyles.loading.spinner} ${uiConfig.colors.primary.border}`}></div>
        </div>
        <h3 className={photoUploadStyles.loading.title}>{constants.PHOTO_UPLOAD.LOADING.TITLE}</h3>
        <p className={photoUploadStyles.loading.description}>{constants.PHOTO_UPLOAD.LOADING.DESCRIPTION}</p>
        
        <div className={photoUploadStyles.loading.dots.container}>
          <div className={`${photoUploadStyles.loading.dots.dot} ${uiConfig.colors.primary.bg}`} style={{animationDelay: constants.ANIMATION.LOADING_DOT_DELAY_1}}></div>
          <div className={`${photoUploadStyles.loading.dots.dot} ${uiConfig.colors.primary.bg}`} style={{animationDelay: constants.ANIMATION.LOADING_DOT_DELAY_2}}></div>
        </div>
      </div>
    );
  }

  return (
    <div className={photoUploadStyles.container}>
      {/* 文件上传区域 */}
      <div
        className={`${photoUploadStyles.uploadArea.container} ${
          isDragOver 
            ? `${uiConfig.colors.primary.border} ${uiConfig.colors.primary.light}` 
            : photoUploadStyles.uploadArea.defaultBorder
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className={photoUploadStyles.uploadArea.input}
        />
        
        <div className={photoUploadStyles.uploadArea.content}>
          <div className={`${photoUploadStyles.uploadArea.iconContainer} ${uiConfig.colors.primary.light}`}>
            <svg className={`${photoUploadStyles.uploadArea.icon} ${uiConfig.colors.primary.text}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </div>
          
          <h3 className={photoUploadStyles.uploadArea.title}>{constants.PHOTO_UPLOAD.UPLOAD.TITLE}</h3>
          <p className={photoUploadStyles.uploadArea.description}>
            {constants.PHOTO_UPLOAD.UPLOAD.DESCRIPTION}
          </p>
          
          <div className={photoUploadStyles.uploadArea.fileInfo}>
            {constants.PHOTO_UPLOAD.UPLOAD.FILE_INFO}
          </div>
        </div>
      </div>

      {/* 提示信息 */}
      <div className={`${photoUploadStyles.tips.container} ${uiConfig.colors.primary.light}`}>
        <h4 className={photoUploadStyles.tips.title}>{constants.PHOTO_UPLOAD.TIPS.TITLE}</h4>
        <ul className={photoUploadStyles.tips.list}>
          {constants.PHOTO_UPLOAD.TIPS.LIST.map((tip, index) => (
            <li key={index}>• {tip}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PhotoUpload; 