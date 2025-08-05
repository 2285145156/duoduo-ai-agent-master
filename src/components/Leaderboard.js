import React, { useState, useEffect, useCallback } from 'react';
import BottomNavigation from './BottomNavigation';
import LatexRenderer from './LatexRenderer';
import { getErrorQuestionRanking, getQuestionDetail, getSupportedSubjects } from '../services/leaderboardApi';
import { getSubjectStyle } from '../config';
import { createLogger } from '../config/logger';

const logger = createLogger('Leaderboard');

const Leaderboard = ({ onNavigate, onBack }) => {
  const [selectedSubject, setSelectedSubject] = useState('全部');
  const [rankingData, setRankingData] = useState([]);
  const [subjects, setSubjects] = useState(['全部', '数学', '语文', '英语', '物理', '化学', '道德与法治', '历史']);
  const [loading, setLoading] = useState(true);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [questionDetail, setQuestionDetail] = useState(null);
  const [showDetail, setShowDetail] = useState(false);

  // 加载排行榜数据
  const loadRankingData = useCallback(async (subject = '全部') => {
    try {
      setLoading(true);
      logger.info('开始加载排行榜数据:', subject);
      
      const data = await getErrorQuestionRanking(subject, 20);
      logger.info('排行榜数据加载成功:', data);
      
      if (data && data.ranking) {
        setRankingData(data.ranking);
      } else {
        setRankingData([]);
      }
    } catch (error) {
      logger.error('加载排行榜数据失败:', error);
      setRankingData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // 加载支持的学科
  const loadSubjects = useCallback(async () => {
    try {
      const data = await getSupportedSubjects();
      if (data && data.subjects) {
        setSubjects(data.subjects);
      }
    } catch (error) {
      logger.error('加载学科列表失败:', error);
    }
  }, []);

  // 组件挂载时加载数据
  useEffect(() => {
    loadSubjects();
    loadRankingData(selectedSubject);
  }, [selectedSubject, loadSubjects, loadRankingData]);

  // 处理学科切换
  const handleSubjectChange = (subject) => {
    setSelectedSubject(subject);
    setShowDetail(false);
    setSelectedQuestion(null);
    setQuestionDetail(null);
  };

  // 处理题目详情
  const handleQuestionDetail = async (question) => {
    try {
      setSelectedQuestion(question);
      const detail = await getQuestionDetail(question.question, question.subject);
      setQuestionDetail(detail);
      setShowDetail(true);
    } catch (error) {
      logger.error('获取题目详情失败:', error);
    }
  };

  // 排名样式
  const getRankStyle = (rank) => {
    if (rank === 1) return 'text-yellow-500 font-bold';
    if (rank === 2) return 'text-gray-400 font-bold';
    if (rank === 3) return 'text-yellow-600 font-bold';
    return 'text-gray-600';
  };

  // 排名图标
  const getRankIcon = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `${rank}`;
  };

  // 错题次数颜色
  const getErrorCountColor = (count) => {
    if (count >= 10) return 'text-red-600 font-bold';
    if (count >= 5) return 'text-orange-500 font-semibold';
    return 'text-gray-700';
  };

  if (showDetail && selectedQuestion) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 z-10">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowDetail(false)}
              className="flex items-center text-gray-600 hover:text-gray-800"
            >
              <span className="mr-2">←</span>
              <span>返回排行榜</span>
            </button>
            <h1 className="text-lg font-semibold">错题详情</h1>
            <div className="w-20"></div>
          </div>
        </div>

        <div className="p-4">
          <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <span className={`px-2 py-1 rounded text-xs font-medium ${getSubjectStyle(selectedQuestion.subject)}`}>
                {selectedQuestion.subject}
              </span>
              <span className={`text-sm font-medium ${getErrorCountColor(selectedQuestion.errorCount)}`}>
                {selectedQuestion.errorCount}次错误
              </span>
            </div>
            
            {selectedQuestion.imageUrl && (
              <div className="mb-3">
                <img
                  src={selectedQuestion.imageUrl}
                  alt="题目图片"
                  className="w-full h-auto rounded-lg border border-gray-200"
                />
              </div>
            )}
            
            <div className="space-y-3">
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-1">题目内容</h3>
                <div className="text-gray-800">
                  <LatexRenderer content={selectedQuestion.question} />
                </div>
              </div>
              
              {selectedQuestion.answer && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-1">参考答案</h3>
                  <div className="text-gray-800">
                    <LatexRenderer content={selectedQuestion.answer} />
                  </div>
                </div>
              )}
              
              {selectedQuestion.explanation && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-1">解析</h3>
                  <div className="text-gray-800">
                    <LatexRenderer content={selectedQuestion.explanation} />
                  </div>
                </div>
              )}
            </div>
          </div>

          {questionDetail && questionDetail.students && (
            <div className="bg-white rounded-lg shadow-sm p-4">
              <h3 className="text-lg font-semibold mb-3">出错学生记录</h3>
              <div className="space-y-2">
                {questionDetail.students.map((student, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-sm text-gray-700">学生ID: {student.studentId}</span>
                    <span className="text-xs text-gray-500">{new Date(student.addedAt).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <div className="sticky top-0 bg-white border-b border-gray-200 p-4 z-10">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-gray-800"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            返回
          </button>
          <h1 className="text-lg font-semibold">错题排行榜</h1>
          <div className="w-20"></div>
        </div>
      </div>

      {/* 学科选择器 */}
      <div className="bg-white p-4 border-b border-gray-200">
        <div className="flex overflow-x-auto space-x-2">
          {subjects.map((subject) => (
            <button
              key={subject}
              onClick={() => handleSubjectChange(subject)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                selectedSubject === subject
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {subject}
            </button>
          ))}
        </div>
      </div>

      {/* 排行榜内容 - 添加底部padding为底部导航栏留出空间 */}
      <div className="p-4 pb-24">
        {loading ? (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <>
            {/* 统计信息 */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-4 text-center">
              <div className="text-4xl mb-2">🏆</div>
              <h2 className="text-lg font-semibold mb-2">最易错题目排行</h2>
              <p className="text-gray-600">
                {selectedSubject} • 共发现 {rankingData.length} 道高频错题
              </p>
            </div>

            {/* 排行榜列表 */}
            {rankingData.length > 0 ? (
              <div className="space-y-3">
                {rankingData.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => handleQuestionDetail(item)}
                    className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`text-2xl ${getRankStyle(index + 1)}`}>
                          {getRankIcon(index + 1)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${getSubjectStyle(item.subject)}`}>
                              {item.subject}
                            </span>
                            <span className={`text-sm font-medium ${getErrorCountColor(item.errorCount)}`}>
                              {item.errorCount}次错误
                            </span>
                          </div>
                          <div className="text-gray-800 text-sm line-clamp-2">
                            <LatexRenderer content={item.question} />
                          </div>
                        </div>
                      </div>
                      <div className="text-gray-400 ml-2">
                        →
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                <div className="text-6xl mb-4">📚</div>
                <h3 className="text-lg font-semibold mb-2">暂无错题数据</h3>
                <p className="text-gray-600">还没有学生提交错题</p>
              </div>
            )}
          </>
        )}
      </div>

      <BottomNavigation onNavigate={onNavigate} currentPage="leaderboard" />
    </div>
  );
};

export default Leaderboard;