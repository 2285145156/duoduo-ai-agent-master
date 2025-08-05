import React, { useState } from 'react';
import BottomNavigation from './BottomNavigation';
import { getConstants } from '../config';
import { createLogger } from '../config/logger';

const constants = getConstants();
const logger = createLogger('HelpFeedback');

const HelpFeedback = ({ onNavigate, onBack }) => {
  const [activeTab, setActiveTab] = useState('faq');
  const [feedbackForm, setFeedbackForm] = useState({
    type: 'suggestion',
    title: '',
    content: '',
    contact: ''
  });
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const tabs = [
    { id: 'faq', name: '常见问题', icon: '❓' },
    { id: 'feedback', name: '意见反馈', icon: '💭' },
    { id: 'contact', name: '联系我们', icon: '📞' }
  ];

  const faqData = [
    {
      category: '使用问题',
      icon: '🔧',
      items: [
        {
          question: '如何拍照识别题目？',
          answer: '点击底部"拍题"按钮，选择对应学科，将题目对准拍照框，点击拍照按钮即可。确保图片清晰，光线充足。'
        },
        {
          question: '为什么识别结果不准确？',
          answer: '可能原因：1. 图片模糊或光线不足 2. 题目字体过小 3. 题目内容不完整。建议重新拍摄清晰的图片。'
        },
        {
          question: '如何查看学习记录？',
          answer: '进入"我的"页面，点击"学习记录"，可以查看所有答题历史，支持按时间筛选。'
        },
        {
          question: '错题本怎么使用？',
          answer: '答错的题目会自动加入错题本，可以在"错题本"中复习，支持按科目分类查看。'
        }
      ]
    },
    {
      category: '账号问题',
      icon: '👤',
      items: [
        {
          question: '如何更换头像？',
          answer: '暂时不支持更换头像，后续版本会开放此功能。'
        },
        {
          question: '学习数据会丢失吗？',
          answer: '所有学习数据都会保存在服务器上，不会丢失。建议定期在设置中进行数据备份。'
        },
        {
          question: '可以同时在多个设备上使用吗？',
          answer: '可以，但建议主要在一个设备上使用，以确保数据同步的一致性。'
        }
      ]
    },
    {
      category: '功能问题',
      icon: '⚙️',
      items: [
        {
          question: '支持哪些学科？',
          answer: '目前支持数学、语文、英语、物理、化学、道德与法治、历史等主要学科。'
        },
        {
          question: '如何创建学习计划？',
          answer: '进入"学习计划"页面，点击"+"按钮，填写计划信息即可创建。'
        },
        {
          question: '排行榜如何计算？',
          answer: '基于答题数量、正确率、连续学习天数等综合计算积分，按积分排名。'
        }
      ]
    }
  ];

  const feedbackTypes = [
    { value: 'suggestion', label: '功能建议', icon: '💡' },
    { value: 'bug', label: '问题反馈', icon: '🐛' },
    { value: 'complaint', label: '投诉建议', icon: '📢' },
    { value: 'other', label: '其他', icon: '📝' }
  ];

  const handleSubmitFeedback = async (e) => {
    e.preventDefault();
    
    if (!feedbackForm.title.trim() || !feedbackForm.content.trim()) {
      alert('请填写完整的反馈信息');
      return;
    }

    try {
      // 这里应该调用反馈API
      logger.info('提交反馈:', feedbackForm);
      
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setShowSuccessModal(true);
      setFeedbackForm({
        type: 'suggestion',
        title: '',
        content: '',
        contact: ''
      });
    } catch (error) {
      logger.error('提交反馈失败:', error);
      alert('提交失败，请稍后重试');
    }
  };

  const renderFAQTab = () => (
    <div className="space-y-6">
      {faqData.map((category, categoryIndex) => (
        <div key={categoryIndex} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <span className="mr-2 text-xl">{category.icon}</span>
              {category.category}
            </h2>
          </div>
          
          <div className="divide-y divide-gray-100">
            {category.items.map((item, itemIndex) => (
              <details key={itemIndex} className="px-6 py-4 group">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h3 className="font-medium text-gray-900 group-open:text-blue-600 transition-colors">
                    {item.question}
                  </h3>
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="mt-4 text-gray-600 text-sm leading-relaxed">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const renderFeedbackTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="mr-2 text-xl">💭</span>
          意见反馈
        </h2>
        <p className="text-gray-600 mb-6">
          您的反馈对我们非常重要，我们会认真对待每一个建议和问题。
        </p>
        
        <form onSubmit={handleSubmitFeedback} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">反馈类型</label>
            <div className="grid grid-cols-2 gap-3">
              {feedbackTypes.map(type => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setFeedbackForm(prev => ({ ...prev, type: type.value }))}
                  className={`p-3 rounded-xl border-2 transition-all flex items-center space-x-2 ${
                    feedbackForm.type === type.value
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="text-lg">{type.icon}</span>
                  <span className="font-medium">{type.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">标题</label>
            <input
              type="text"
              value={feedbackForm.title}
              onChange={(e) => setFeedbackForm(prev => ({ ...prev, title: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="请简要描述您的反馈"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">详细描述</label>
            <textarea
              value={feedbackForm.content}
              onChange={(e) => setFeedbackForm(prev => ({ ...prev, content: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 h-32 resize-none"
              placeholder="请详细描述您遇到的问题或建议..."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">联系方式（可选）</label>
            <input
              type="text"
              value={feedbackForm.contact}
              onChange={(e) => setFeedbackForm(prev => ({ ...prev, contact: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="邮箱或电话，便于我们联系您"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-medium hover:from-blue-600 hover:to-purple-600 transition-all transform hover:scale-[1.02]"
          >
            提交反馈
          </button>
        </form>
      </div>
    </div>
  );

  const renderContactTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="mr-2 text-xl">📞</span>
          联系我们
        </h2>
        
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-blue-50 rounded-xl">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl mr-4">
              📧
            </div>
            <div>
              <h3 className="font-medium text-gray-900">客服邮箱</h3>
              <p className="text-blue-600">support@eduhui.com</p>
            </div>
          </div>

          <div className="flex items-center p-4 bg-green-50 rounded-xl">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white text-xl mr-4">
              💬
            </div>
            <div>
              <h3 className="font-medium text-gray-900">在线客服</h3>
              <p className="text-green-600">工作日 9:00-18:00</p>
            </div>
          </div>

          <div className="flex items-center p-4 bg-purple-50 rounded-xl">
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white text-xl mr-4">
              🏢
            </div>
            <div>
              <h3 className="font-medium text-gray-900">公司地址</h3>
              <p className="text-purple-600">北京市朝阳区xxx科技园</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">社交媒体</h3>
        <div className="grid grid-cols-2 gap-4">
          <button className="p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
            <div className="text-2xl mb-2">📱</div>
            <div className="font-medium text-gray-900">官方微信</div>
            <div className="text-sm text-gray-600">扫码关注</div>
          </button>
          <button className="p-4 bg-red-50 rounded-xl hover:bg-red-100 transition-colors">
            <div className="text-2xl mb-2">📺</div>
            <div className="font-medium text-gray-900">官方微博</div>
            <div className="text-sm text-gray-600">@EduHui智能学习</div>
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-6 border border-yellow-200">
        <div className="text-center">
          <div className="text-3xl mb-2">🎯</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">响应承诺</h3>
          <p className="text-gray-600 text-sm">
            我们承诺在24小时内响应您的问题，重要问题会优先处理。
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 pb-20">
      {/* 头部 */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center justify-between px-4 py-4">
          <button onClick={onBack} className="flex items-center text-gray-600 hover:text-gray-800">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            返回
          </button>
          <h1 className="text-xl font-bold text-gray-900">帮助反馈</h1>
          <div className="w-16"></div>
        </div>
      </div>

      <div className="px-4 py-6">
        {/* 标签页 */}
        <div className="bg-white rounded-2xl shadow-lg mb-6 border border-gray-100">
          <div className="flex space-x-1 p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <span className="mr-1">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* 内容区域 */}
        {activeTab === 'faq' && renderFAQTab()}
        {activeTab === 'feedback' && renderFeedbackTab()}
        {activeTab === 'contact' && renderContactTab()}
      </div>

      {/* 成功提交模态框 */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm">
            <div className="p-6 text-center">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">反馈提交成功</h3>
              <p className="text-gray-600 mb-6">感谢您的反馈，我们会尽快处理！</p>
              
              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
              >
                确定
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNavigation currentPage="helpFeedback" onNavigate={onNavigate} />
    </div>
  );
};

export default HelpFeedback; 