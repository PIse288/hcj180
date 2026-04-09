import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

// 注册Chart.js组件
ChartJS.register(ArcElement, Tooltip, Legend);

const Achievements: React.FC = () => {
  // 模拟成就数据
  const achievements = [
    {
      id: '1',
      name: 'Python初学者',
      description: '完成Python基础课程',
      icon: '🐍',
      earned: true
    },
    {
      id: '2',
      name: '数据分析入门',
      description: '完成数据分析基础课程',
      icon: '📊',
      earned: true
    },
    {
      id: '3',
      name: '数据可视化大师',
      description: '完成数据可视化课程',
      icon: '📈',
      earned: false
    },
    {
      id: '4',
      name: '商务分析专家',
      description: '完成商务数据分析课程',
      icon: '💼',
      earned: false
    },
    {
      id: '5',
      name: '学习达人',
      description: '连续学习7天',
      icon: '🔥',
      earned: true
    },
    {
      id: '6',
      name: '代码高手',
      description: '完成10个编程练习',
      icon: '💻',
      earned: false
    }
  ];

  // 学习统计数据
  const learningStats = {
    totalCourses: 5,
    completedCourses: 2,
    totalHours: 48,
    completedHours: 16,
    skills: [
      { name: 'Python', level: 70 },
      { name: '数据分析', level: 60 },
      { name: '数据可视化', level: 40 },
      { name: '商务分析', level: 30 }
    ]
  };

  // 饼图数据
  const pieData = {
    labels: ['已完成', '未完成'],
    datasets: [
      {
        data: [learningStats.completedCourses, learningStats.totalCourses - learningStats.completedCourses],
        backgroundColor: ['#165DFF', '#E5E7EB'],
        borderWidth: 0
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-center">成就中心</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 学习统计 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-6">学习统计</h2>
              
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">总课程数</span>
                  <span className="font-bold">{learningStats.totalCourses}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div 
                    className="bg-blue-600 h-4 rounded-full" 
                    style={{ width: `${(learningStats.completedCourses / learningStats.totalCourses) * 100}%` }}
                  ></div>
                </div>
                <div className="text-right text-sm text-gray-500 mt-1">
                  {learningStats.completedCourses} 已完成
                </div>
              </div>

              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">学习时长</span>
                  <span className="font-bold">{learningStats.completedHours} / {learningStats.totalHours} 小时</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div 
                    className="bg-blue-600 h-4 rounded-full" 
                    style={{ width: `${(learningStats.completedHours / learningStats.totalHours) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-bold mb-4">技能掌握程度</h3>
                {learningStats.skills.map(skill => (
                  <div key={skill.name} className="mb-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-gray-600">{skill.name}</span>
                      <span className="text-sm font-bold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="h-64">
                <Pie data={pieData} options={{ responsive: true, maintainAspectRatio: false }} />
              </div>
            </div>
          </div>

          {/* 成就展示 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-6">我的成就</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {achievements.map(achievement => (
                  <div 
                    key={achievement.id} 
                    className={`p-4 rounded-lg text-center transition-transform ${achievement.earned ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50 border border-gray-200 opacity-50'}`}
                  >
                    <div className={`text-4xl mb-2 ${achievement.earned ? 'text-blue-600' : 'text-gray-400'}`}>
                      {achievement.icon}
                    </div>
                    <h3 className="font-bold mb-1">{achievement.name}</h3>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Achievements;