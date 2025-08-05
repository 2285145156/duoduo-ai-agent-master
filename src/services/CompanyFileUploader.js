import axios from 'axios';
import { upload, compressImage, region } from 'qiniu-js';
import { getCurrentUserIdForApi } from '../utils/userManager';
import { getUserDetailById } from './userApi';
import { getApiConfig, getEndpointConfig } from '../config/api';
import { getUploadConfig } from '../config/upload';
import { getAuthConfig } from '../config/auth';
import { getConstants } from '../config/constants';

// 获取配置
const apiConfig = getApiConfig();
const companyEndpoint = getEndpointConfig('company');
const uploadConfig = getUploadConfig();
const authConfig = getAuthConfig();
const constants = getConstants();

class CompanyFileUploader {
  constructor() {
    this.axiosInstance = axios.create({
      baseURL: companyEndpoint.baseUrl,
      timeout: companyEndpoint.timeout
    });

    // 🔧 自动调试七牛云SDK
    this.debugQiniuSDK();

    // 🔧 添加详细的请求拦截器
    this.axiosInstance.interceptors.request.use(
      config => {
        console.log('🚀 CompanyFileUploader 发送请求:');
        console.log('   📍 完整URL:', `${config.baseURL}${config.url}`);
        console.log('   📋 方法:', config.method?.toUpperCase());
        console.log('   📋 Headers:', JSON.stringify(config.headers, null, 2));
        console.log('   📋 参数:', config.params);
        console.log('   📋 数据:', config.data);
        return config;
      },
      error => {
        console.error('❌ CompanyFileUploader 请求拦截器错误:', error);
        return Promise.reject(error);
      }
    );

    // 🔧 添加详细的响应拦截器
    this.axiosInstance.interceptors.response.use(
      response => {
        console.log('✅ CompanyFileUploader 收到响应:');
        console.log('   📍 状态码:', response.status);
        console.log('   📋 响应数据:', JSON.stringify(response.data, null, 2));
        return response;
      },
      error => {
        console.error('❌ CompanyFileUploader 响应错误:');
        console.error('   📍 状态码:', error.response?.status);
        console.error('   📍 响应数据:', error.response?.data);
        return Promise.reject(error);
      }
    );
  }

  /**
   * 调试七牛云SDK
   */
  debugQiniuSDK() {
    console.log('🔍 调试七牛云SDK:');
    console.log('   upload方法:', typeof upload);
    console.log('   compressImage方法:', typeof compressImage);
    console.log('   region对象:', region);
  }

  /**
   * 检查登录状态 - 基于技术主管的认证机制
   */
  checkLoginStatus() {
    try {
      console.log('🔍 检查登录状态...');
      
      const userId = getCurrentUserIdForApi();
      console.log('👤 用户ID:', userId);
      
      const sign = localStorage.getItem(authConfig.storageKey);
      
      if (!sign || sign === "") {
        throw new Error('未找到认证token，用户未登录');
      }
      console.log('🔑 找到认证token:', sign.substring(0, 20) + '...');
      
      if (!window.myVar) {
        throw new Error('未找到全局用户变量，用户未登录');
      }
      
      if (!window.myVar.userId || window.myVar.userId === "") {
        throw new Error('全局用户变量中缺少用户ID');
      }
      
      if (!window.myVar.schoolCode || window.myVar.schoolCode === "") {
        console.warn('⚠️ 缺少学校代码，可能影响API调用');
      }
      
      console.log('🌐 全局用户变量:', window.myVar);
      
      if (window.myVar.userId !== userId) {
        console.warn('⚠️ 用户ID不一致，更新全局变量');
        window.myVar.userId = userId;
      }
      
      const loginStatus = {
        isLoggedIn: true,
        userId: userId,
        userName: window.myVar.userName || '',
        userType: window.myVar.userType || authConfig.userTypes.student,
        schoolCode: window.myVar.schoolCode || '',
        schoolName: window.myVar.schoolName || '',
        sign: sign
      };
      
      console.log('✅ 登录状态验证成功:', loginStatus);
      return loginStatus;
      
    } catch (error) {
      console.error('❌ 登录状态检查失败:', error);
      return {
        isLoggedIn: false,
        error: error.message
      };
    }
  }

  /**
   * 初始化登录状态 - 基于真实的API响应数据
   */
  async initializeLoginStatus() {
    try {
      console.log('🔧 初始化登录状态...');
      
      const userId = getCurrentUserIdForApi();
      const userResponse = await getUserDetailById(userId);
      
      if (!userResponse.success || userResponse.resultCode !== apiConfig.statusCodes.success) {
        throw new Error(`${constants.DEFAULT_TEXTS.USER_INFO_FAILED}: ${userResponse.msg || constants.DEFAULT_TEXTS.UNKNOWN_ERROR}`);
      }
      
      const userData = userResponse.data;
      console.log('📋 获取到的用户数据:', userData);
      
      if (userData.userStatus !== 'NORMAL') {
        throw new Error(`用户状态异常: ${userData.userStatus}`);
      }
      
      if (!window.myVar) {
        window.myVar = {};
      }
      
      window.myVar.userId = userData.userId;
      window.myVar.schoolCode = userData.schoolCode;
      window.myVar.userType = userData.userType;
      window.myVar.userName = userData.userName;
      window.myVar.schoolName = userData.schoolName;
      window.myVar.grade = userData.grade;
      window.myVar.className = userData.className;
      
      console.log('✅ 全局用户变量已设置:', window.myVar);
      
      let sign = localStorage.getItem(authConfig.storageKey);
      if (!sign || sign === "") {
        sign = this.generateTemporarySign(userData.userId);
        localStorage.setItem(authConfig.storageKey, sign);
        console.log('⚠️ 生成临时认证token（生产环境需要真实登录）:', sign);
      }
      
      return {
        isLoggedIn: true,
        userId: userData.userId,
        userName: userData.userName,
        userType: userData.userType,
        userStatus: userData.userStatus,
        schoolCode: userData.schoolCode,
        schoolName: userData.schoolName,
        grade: userData.grade,
        className: userData.className,
        sign: sign
      };
      
    } catch (error) {
      console.error('❌ 初始化登录状态失败:', error);
      throw new Error(`登录初始化失败: ${error.message}`);
    }
  }

  /**
   * 生成临时sign（临时方案）
   */
  generateTemporarySign(userId) {
    const timestamp = Date.now();
    const randomStr = Math.random().toString(36).substr(2, 9);
    return `${userId}_${timestamp}_${randomStr}`;
  }

  /**
   * 基础参数处理 - 完全按照ApiClient的baseParams方法
   */
  baseParams(params = {}) {
    let sign = localStorage.getItem(authConfig.storageKey);
    if (sign !== undefined && sign !== "") {
      params.sign = sign;
    }
    
    if (window.myVar && window.myVar.userId) {
      params.userId = window.myVar.userId;
    }
    
    if (window.myVar && window.myVar.schoolCode) {
      params.schoolCode = window.myVar.schoolCode;
    }
    
    if (window.myVar && window.myVar.userType) {
      params.userType = window.myVar.userType;
    }
    
    // 添加客户端信息
    params.clientVersion = authConfig.clientInfo.version;
    params.clientPackage = authConfig.clientInfo.package;
    params.appType = authConfig.clientInfo.appType;
    
    return params;
  }

  /**
   * 获取七牛云访问Token
   */
  async getQiNiuAccessToken() {
    try {
      console.log('🔧 开始获取七牛云Token...');
      console.log(`📍 API地址: ${uploadConfig.qiniu.tokenApi}`);
      
      const params = this.baseParams();
      console.log('📋 请求参数:', params);
      
      const response = await this.axiosInstance.get(uploadConfig.qiniu.tokenApi, { params });
      
      if (!response.data.success) {
        throw new Error(`${constants.DEFAULT_TEXTS.TOKEN_FAILED}: ${response.data.msg || constants.DEFAULT_TEXTS.UNKNOWN_ERROR}`);
      }
      
      if (parseInt(response.data.data.resultCode) !== apiConfig.statusCodes.success) {
        throw new Error(`Token API错误: ${response.data.data.resultCode}`);
      }
      
      const tokenData = response.data.data;
      console.log('✅ 七牛云Token获取成功');
      
      return {
        accessToken: tokenData.accessToken,
        domainUrl: tokenData.domainUrl
      };
      
    } catch (error) {
      console.error('❌ 获取七牛云Token失败:', error);
      throw new Error(`无法获取上传权限: ${error.message}`);
    }
  }

  /**
   * 验证文件
   */
  validateFile(file) {
    if (!file) {
      throw new Error('文件不能为空');
    }
    
    if (file.size > uploadConfig.limits.maxFileSize) {
      const maxSizeMB = uploadConfig.limits.maxFileSize / 1024 / 1024;
      throw new Error(`文件大小不能超过${maxSizeMB.toFixed(1)}MB`);
    }
    
    if (!uploadConfig.limits.allowedTypes.includes(file.type)) {
      throw new Error(`不支持的文件类型: ${file.type}`);
    }
    
    console.log('✅ 文件验证通过');
  }

  /**
   * 主要上传方法
   */
  async uploadFile(file) {
    try {
      console.log('🚀 开始文件上传流程...');
      
      // 1. 验证文件
      this.validateFile(file);
      
      // 2. 确保登录状态
      await this.ensureLoginStatus();
      
      // 3. 获取七牛云Token
      const { accessToken, domainUrl } = await this.getQiNiuAccessToken();
      
      // 4. 上传到七牛云
      const imageUrl = await this.uploadToQiniu(file, accessToken, domainUrl);
      
      console.log('✅ 文件上传完成:', imageUrl);
      return { imageUrl };
      
    } catch (error) {
      console.error('❌ 文件上传失败:', error);
      throw error;
    }
  }

  /**
   * 上传到七牛云
   */
  async uploadToQiniu(file, token, domainUrl) {
    return new Promise((resolve, reject) => {
      try {
        console.log('📤 开始上传到七牛云...');
        
        const config = {
          useCdnDomain: true,
          region: region[uploadConfig.qiniu.region]
        };
        
        const putExtra = {
          fname: file.name,
          params: {},
          mimeType: file.type
        };
        
        const key = this.generateString() + this.getFileExtension(file);
        
        const observable = upload(file, key, token, putExtra, config);
        
        this.subscribeUpload(observable, domainUrl, resolve, reject);
        
      } catch (error) {
        console.error('❌ 七牛云上传配置错误:', error);
        reject(new Error(`上传配置错误: ${error.message}`));
      }
    });
  }

  /**
   * 订阅上传过程
   */
  subscribeUpload(observable, domainUrl, resolve, reject) {
    const subscription = observable.subscribe({
      next(res) {
        console.log('📊 上传进度:', `${res.total.percent.toFixed(2)}%`);
        if (this.progressCallback) {
          this.progressCallback(res.total.percent);
        }
      },
      error(err) {
        console.error('❌ 七牛云上传失败:', err);
        reject(new Error(`上传失败: ${err.message || err}`));
      },
      complete(res) {
        console.log('✅ 七牛云上传完成:', res);
        const imageUrl = `${domainUrl}${res.key}`;
        console.log('🔗 生成图片URL:', imageUrl);
        resolve(imageUrl);
      }
    });
    
    this.currentUpload = subscription;
  }

  /**
   * 取消上传
   */
  cancelUpload() {
    if (this.currentUpload) {
      this.currentUpload.unsubscribe();
      this.currentUpload = null;
      console.log('🛑 上传已取消');
    }
  }

  /**
   * 获取文件扩展名
   */
  getFileExtension(file) {
    return file.name.slice(file.name.lastIndexOf('.'));
  }

  /**
   * 获取文件类型
   */
  getFileType(file) {
    return file.type;
  }

  /**
   * 生成随机字符串
   */
  generateString() {
    const timestamp = Date.now();
    const randomStr = Math.random().toString(36).substr(2, 9);
    return `${timestamp}_${randomStr}`;
  }

  /**
   * 设置进度回调
   */
  setProgressCallback(callback) {
    this.progressCallback = callback;
  }

  /**
   * 确保登录状态
   */
  async ensureLoginStatus() {
    try {
      let loginStatus = this.checkLoginStatus();
      
      if (!loginStatus.isLoggedIn) {
        console.log('🔄 登录状态无效，尝试重新初始化...');
        loginStatus = await this.initializeLoginStatus();
      }
      
      if (!loginStatus.isLoggedIn) {
        throw new Error('用户未登录或登录已过期');
      }
      
      console.log('✅ 登录状态确认有效');
      return loginStatus;
      
    } catch (error) {
      console.error('❌ 确保登录状态失败:', error);
      throw new Error(`登录验证失败: ${error.message}`);
    }
  }
}

// 创建并导出单例
const companyFileUploader = new CompanyFileUploader();
export default companyFileUploader;