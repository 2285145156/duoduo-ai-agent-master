import React, { useRef, useState, useEffect } from 'react';
import { getAllSubjects, getUIConfig } from '../config/ui';
import { getConstants } from '../config/constants';
import { getUploadConfig, validateUploadFile } from '../config/upload';
import BottomNavigation from './BottomNavigation';
import { createLogger } from '../config/logger';
import { storage } from '../config/storage'; // 🆕 导入storage

// 获取配置
const uiConfig = getUIConfig();
const constants = getConstants();
const uploadConfig = getUploadConfig();
const allSubjects = getAllSubjects(); // 🆕 重命名为allSubjects

// 创建组件日志器
const logger = createLogger('CameraInterface');

const CameraInterface = ({ onCapture, loading, currentSubject, onSubjectChange, onNavigate, error }) => {
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const subjectScrollRef = useRef(null);
  
  const [isUsingCamera, setIsUsingCamera] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [flashEnabled, setFlashEnabled] = useState(false);
  const [flashSupported, setFlashSupported] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // 🆕 添加科目过滤状态
  const [filteredSubjects, setFilteredSubjects] = useState(allSubjects);

  // 🆕 加载科目偏好
  useEffect(() => {
    const loadSubjectPreferences = () => {
      try {
        const preferences = storage.get(constants.STORAGE_KEYS.SUBJECT_PREFERENCES);
        if (preferences && Array.isArray(preferences) && preferences.length > 0) {
          // 根据用户偏好过滤科目
          const filtered = allSubjects.filter(subject => preferences.includes(subject.name));
          setFilteredSubjects(filtered);
          logger.info('已加载科目偏好:', preferences);
          
          // 如果当前选择的科目不在用户偏好中，切换到第一个可用科目
          if (!preferences.includes(currentSubject) && filtered.length > 0) {
            onSubjectChange(filtered[0].name);
          }
        } else {
          // 默认显示所有科目
          setFilteredSubjects(allSubjects);
          logger.info('使用默认科目设置');
        }
      } catch (error) {
        logger.error('加载科目偏好失败:', error);
        setFilteredSubjects(allSubjects);
      }
    };

    loadSubjectPreferences();
  }, [currentSubject, onSubjectChange]);

  // 拖拽处理函数
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - subjectScrollRef.current.offsetLeft);
    setScrollLeft(subjectScrollRef.current.scrollLeft);
    if (subjectScrollRef.current) {
      subjectScrollRef.current.style.cursor = 'grabbing';
    }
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
    if (subjectScrollRef.current) {
      subjectScrollRef.current.style.cursor = 'grab';
    }
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    if (subjectScrollRef.current) {
      subjectScrollRef.current.style.cursor = 'grab';
    }
  };

  // 启动摄像头
  useEffect(() => {
    let mounted = true;
    
    const startCamera = async () => {
      try {
        // 检查HTTPS环境
        if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost') {
          throw new Error('摄像头需要在HTTPS环境下使用');
        }
        
        // 首先检查是否支持getUserMedia
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error('浏览器不支持摄像头访问');
        }
    
        logger.info('开始请求摄像头权限...');
        
        const constraints = {
          video: {
            facingMode: 'environment',
            width: { ideal: 1920 },
            height: { ideal: 1080 }
          }
        };
        
        const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
        logger.success('摄像头权限获取成功');
        
        if (!mounted) {
          mediaStream.getTracks().forEach(track => track.stop());
          return;
        }
        
        streamRef.current = mediaStream;
        
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
          
          // 增强的video元素事件监听
          videoRef.current.onloadedmetadata = () => {
            logger.info('视频元数据加载完成', {
              width: videoRef.current.videoWidth,
              height: videoRef.current.videoHeight,
              readyState: videoRef.current.readyState
            });
          };
          
          videoRef.current.oncanplay = () => {
            setIsUsingCamera(true);
            setCameraError(false);
            logger.success('视频流设置成功，可以播放');
          };
          
          // 添加错误处理
          videoRef.current.onerror = (e) => {
            logger.error('视频元素错误:', e);
            setCameraError(true);
          };
          
          // 检查是否支持闪光灯
          const videoTrack = mediaStream.getVideoTracks()[0];
          if (videoTrack && typeof videoTrack.getCapabilities === 'function') {
            try {
              const capabilities = videoTrack.getCapabilities();
              setFlashSupported(!!capabilities.torch);
              logger.info('闪光灯支持状态:', !!capabilities.torch);
            } catch (capError) {
              logger.warn('获取设备能力失败:', capError);
              setFlashSupported(false);
            }
          } else {
            logger.info('设备不支持getCapabilities API');
            setFlashSupported(false);
          }
        }
      } catch (error) {
        logger.error('摄像头访问失败:', {
          name: error.name,
          message: error.message,
          constraint: error.constraint
        });
        
        // 尝试降级方案
        if (error.name === 'OverconstrainedError' || error.name === 'ConstraintNotSatisfiedError') {
          logger.info('尝试使用基础摄像头设置...');
          try {
            const basicConstraints = { video: true };
            const basicMediaStream = await navigator.mediaDevices.getUserMedia(basicConstraints);
            
            if (!mounted) {
              basicMediaStream.getTracks().forEach(track => track.stop());
              return;
            }
            
            streamRef.current = basicMediaStream;
            
            if (videoRef.current) {
              videoRef.current.srcObject = basicMediaStream;
              videoRef.current.onloadedmetadata = () => {
                setIsUsingCamera(true);
                setCameraError(false);
                logger.success('基础摄像头设置成功');
              };
            }
          } catch (basicError) {
            logger.error('基础摄像头访问也失败:', basicError);
            setCameraError(true);
          }
        } else {
          setCameraError(true);
        }
      }
    };

    startCamera();
    
    return () => {
      mounted = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
    };
  }, []);

  // 切换闪光灯
  const toggleFlash = async () => {
    logger.info('尝试切换闪光灯, 当前状态:', {
      flashSupported,
      isUsingCamera,
      cameraError,
      flashEnabled
    });

    if (!flashSupported) {
      logger.warn('设备不支持闪光灯功能');
      return;
    }

    if (!streamRef.current) {
      logger.warn('摄像头流不可用');
      return;
    }

    try {
      const videoTrack = streamRef.current.getVideoTracks()[0];
      if (!videoTrack) {
        logger.warn('未找到视频轨道');
        return;
      }

      const newFlashState = !flashEnabled;
      
      await videoTrack.applyConstraints({
        advanced: [{ torch: newFlashState }]
      });
      
      setFlashEnabled(newFlashState);
      logger.info('闪光灯状态切换成功:', newFlashState ? '开启' : '关闭');
      
    } catch (error) {
      logger.error('切换闪光灯失败:', error);
    }
  };

  // 重新设计的拍照功能 - 立即重置状态
  const capturePhoto = () => {
    if (isCapturing) {
      logger.warn('正在拍照中，忽略重复点击');
      return;
    }
    
    logger.info('开始拍照');
    
    // 立即设置拍照状态并在很短时间后重置
    setIsCapturing(true);
    
    // 200ms后立即重置状态，给用户视觉反馈
    setTimeout(() => {
      setIsCapturing(false);
    }, 200);
    
    // 异步处理拍照逻辑，不影响UI状态
    setTimeout(() => {
      handleCaptureAsync();
    }, 50);
  };

  // 异步处理拍照的实际逻辑
  const handleCaptureAsync = async () => {
    try {
      // 简化的状态检查
      if (!streamRef.current || !videoRef.current) {
        throw new Error('摄像头未初始化');
      }
      
      if (videoRef.current.videoWidth === 0 || videoRef.current.videoHeight === 0) {
        throw new Error('视频尺寸无效');
      }
      
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      
      // 绘制当前视频帧
      context.drawImage(videoRef.current, 0, 0);
      
      // 使用同步方式获取DataURL，然后转换为File
      const dataUrl = canvas.toDataURL(constants.FILE_TYPES.IMAGE_JPEG, uploadConfig.compression.quality);
      
      // 将DataURL转换为Blob
      const response = await fetch(dataUrl);
      const blob = await response.blob();
      
      const file = new File([blob], 'camera-photo.jpg', { 
        type: constants.FILE_TYPES.IMAGE_JPEG 
      });
      
      logger.info('拍照成功，文件大小:', blob.size);
      onCapture(file, currentSubject);
      
    } catch (error) {
      logger.error('拍照过程出错:', error);
      logger.info('摄像头不可用，打开相册选择');
      selectFromGallery();
    }
  };

  // 选择相册图片
  const selectFromGallery = () => {
    fileInputRef.current?.click();
  };

  // 处理科目更改并滚动到中心
  const handleSubjectChange = (subject) => {
    if (!isDragging) {
      onSubjectChange(subject);
      
      // 自动滚动到选中的科目
      setTimeout(() => {
        if (subjectScrollRef.current) {
          const activeElement = subjectScrollRef.current.querySelector('.bg-green-500');
          if (activeElement) {
            activeElement.scrollIntoView({
              behavior: 'smooth',
              block: 'nearest',
              inline: 'center'
            });
          }
        }
      }, 100);
    }
  };

  // 处理文件选择
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const validation = validateUploadFile(file);
      
      if (!validation.valid) {
        logger.warn('文件验证失败:', validation.errors.join(', '));
        return;
      }
      
      onCapture(file, currentSubject);
    }
  };

  // 加载状态渲染
  if (loading) {
    return (
      <div className={`${uiConfig.camera.loadingScreen} ${uiConfig.layouts.card}`}>
        <div className={uiConfig.camera.loadingContent}>
          <div className={`${uiConfig.icons.xxl} mx-auto mb-6 relative`}>
            <div className={`absolute inset-0 border-4 ${uiConfig.colors.success.border} opacity-20 rounded-full`}></div>
            <div className={`absolute inset-0 border-4 ${uiConfig.colors.success.border} rounded-full border-t-transparent animate-spin`}></div>
          </div>
          <h3 className={`${uiConfig.text.subtitle} mb-2`}>{constants.MESSAGES.INFO.AI_ANALYZING}</h3>
          <p className={`${uiConfig.text.caption} ${uiConfig.text.centered} mb-4`}>
            正在识别{currentSubject}题目内容并生成解答
          </p>
          <div className={`${uiConfig.layouts.flexCenter} ${uiConfig.spacing.sm}`}>
            <div className={`${uiConfig.loading.dots} ${uiConfig.colors.success.bg}`} style={{animationDelay: constants.ANIMATION.LOADING_DOT_DELAY_1}}></div>
            <div className={`${uiConfig.loading.dots} ${uiConfig.colors.success.bg}`} style={{animationDelay: constants.ANIMATION.LOADING_DOT_DELAY_2}}></div>
          </div>
        </div>
      </div>
    );
  }

  // 错误状态渲染
  if (error) {
    return (
      <div className={`${uiConfig.layouts.fullScreen} ${uiConfig.layouts.flexCenter}`}>
        <div className={uiConfig.layouts.card}>
          <h3 className={uiConfig.text.subtitle}>{constants.MESSAGES.ERROR.UPLOAD_FAILED}</h3>
          <p className={uiConfig.text.caption}>{error}</p>
          <button
            onClick={() => window.location.reload()}
            className={`${uiConfig.buttons.primary} mt-4`}
          >
            重试
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`${uiConfig.layouts.fullScreen} ${uiConfig.camera.container}`}>
      {/* 科目选择器 - 支持鼠标拖拽滚动 */}
      <div className={uiConfig.camera.subjectSelector.container}>
        <div className={uiConfig.camera.subjectSelector.wrapper}>
          <div 
            ref={subjectScrollRef}
            className={uiConfig.camera.subjectSelector.scroll}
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
            {/* 🆕 使用filteredSubjects替换subjects */}
            {filteredSubjects.map((subject) => (
              <button
                key={subject.name}
                onClick={() => handleSubjectChange(subject.name)}
                className={`flex-shrink-0 ${uiConfig.buttons.subjectButton} whitespace-nowrap pointer-events-auto ${
                  currentSubject === subject.name 
                    ? uiConfig.buttons.subjectActive
                    : uiConfig.buttons.subjectInactive
                }`}
                style={{ userSelect: constants.INLINE_STYLES.USER_SELECT_NONE }}
              >
                <span className="mr-2">{subject.icon}</span>
                {subject.name}
              </button>
            ))}
          </div>
        </div>
        
        {/* 滚动指示器 - 🆕 使用filteredSubjects的长度 */}
        <div className={uiConfig.camera.subjectSelector.indicator}>
          <div className={uiConfig.camera.subjectSelector.indicatorContainer}>
            {Array.from({length: Math.ceil(filteredSubjects.length / 3)}).map((_, index) => (
              <div 
                key={index}
                className={uiConfig.camera.subjectSelector.indicatorDot}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 🆕 如果没有选择任何科目，显示提示 */}
      {filteredSubjects.length === 0 && (
        <div className="px-4 py-2 bg-yellow-50 border border-yellow-200 rounded-lg mx-4 mb-4">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 15.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <div className="text-sm text-yellow-800">
              <span>未选择任何科目。请前往</span>
              <button 
                onClick={() => onNavigate('user')}
                className="ml-1 text-yellow-900 font-medium underline hover:no-underline"
              >
                个人中心 → 科目选择
              </button>
              <span>进行设置。</span>
            </div>
          </div>
        </div>
      )}

      {/* 相机预览区域 */}
      <div className={uiConfig.camera.preview.container}>
        {/* video元素始终渲染，但通过样式控制显示 */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`${uiConfig.camera.preview.video} ${
            isUsingCamera && !cameraError ? 'block' : 'hidden'
          }`}
        />
        
        {/* 占位符只在需要时显示 */}
        {(!isUsingCamera || cameraError) && (
          <div className={uiConfig.camera.preview.placeholder}>
            <div className={uiConfig.camera.preview.errorContent}>
              <svg className={`${uiConfig.icons.hero} mx-auto mb-4 opacity-50`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {cameraError ? (
                <>
                  <p className={`${uiConfig.text.caption} mb-2`}>无法访问摄像头</p>
                  <p className={`${uiConfig.text.cameraHint} mb-4`}>请点击下方相册按钮选择图片</p>
                </>
              ) : (
                <>
                  <p className={`${uiConfig.text.caption} mb-2`}>正在启动摄像头...</p>
                  <p className={uiConfig.text.cameraHint}>请稍等片刻</p>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 拍照引导框 - 只在摄像头工作时显示 */}
      {isUsingCamera && !cameraError && (
        <div className={uiConfig.camera.guide.overlay}>
          <div className={uiConfig.camera.guide.container}>
            <div className={uiConfig.camera.guide.crosshair}>
              {/* 十字引导线 */}
              <div className={uiConfig.camera.guide.horizontalLine}>
                <div className={uiConfig.camera.guide.hLine}></div>
              </div>
              <div className={uiConfig.camera.guide.verticalLine}>
                <div className={uiConfig.camera.guide.vLine}></div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* 拍照提示 */}
      {isUsingCamera && !cameraError && (
        <div className={uiConfig.camera.hint.container}>
          <p className={`${uiConfig.text.subtitle} ${uiConfig.camera.hint.text}`}>
            请对齐题目
          </p>
        </div>
      )}

      {/* 底部控制区域 */}
      <div className={uiConfig.camera.controls.container}>
        <div className={uiConfig.camera.controls.buttonArea}>
          {/* 相册按钮 - 修改为更亮的样式 */}
          <button 
            onClick={selectFromGallery}
            className="w-12 h-12 bg-white bg-opacity-90 rounded-lg flex items-center justify-center text-gray-700 hover:bg-opacity-100 hover:scale-105 transition-all duration-200 shadow-lg"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>

          {/* 简洁的手机相机风格拍照按钮 */}
          <button 
            onClick={capturePhoto}
            disabled={loading || isCapturing}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`${uiConfig.camera.controls.captureButton} ${
              isHovered ? 'scale-105' : ''
            }`}
          >
            <div className={uiConfig.camera.controls.captureInner}>
              <div className={uiConfig.camera.controls.captureCenter}></div>
            </div>
          </button>

          {/* 闪光灯按钮 */}
          <button 
            onClick={toggleFlash}
            className={`
              w-12 h-12 rounded-lg flex items-center justify-center 
              transition-all duration-200 hover:scale-105 shadow-lg
              ${flashEnabled 
                ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200' 
                : 'bg-white bg-opacity-90 text-gray-700 hover:bg-opacity-100'
              }
              ${!flashSupported ? 'opacity-50 cursor-not-allowed' : ''}
            `}
            disabled={!flashSupported}
            title={
              !flashSupported 
                ? '设备不支持闪光灯' 
                : flashEnabled 
                  ? '关闭闪光灯' 
                  : '开启闪光灯'
            }
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {flashEnabled ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              ) : !flashSupported ? (
                <>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 6L6 18M6 6l12 12" />
                </>
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* 隐藏的文件输入 */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* 底部导航 */}
      <BottomNavigation onNavigate={onNavigate} currentPage="camera" />
    </div>
  );
};

export default CameraInterface;