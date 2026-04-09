import React, { useState } from 'react';

const Profile: React.FC = () => {
  const [userInfo, setUserInfo] = useState({
    name: '张三',
    email: 'zhangsan@example.com',
    phone: '13800138000',
    school: '商务数据分析学院',
    major: '商务数据分析与应用'
  });

  // 模拟学习历史
  const learningHistory = [
    {
      id: '1',
      courseName: 'Python数据分析基础',
      progress: 65,
      lastLearned: '2026-04-08'
    },
    {
      id: '2',
      courseName: '商务数据分析实战',
      progress: 20,
      lastLearned: '2026-04-07'
    },
    {
      id: '3',
      courseName: '数据可视化技术',
      progress: 0,
      lastLearned: '2026-04-06'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-center">个人中心</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 个人信息 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex flex-col items-center mb-6">
                <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-blue-600 text-3xl font-bold">张</span>
                </div>
                <h2 className="text-xl font-bold">{userInfo.name}</h2>
                <p className="text-gray-600">{userInfo.email}</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">姓名</h3>
                  <p className="text-gray-800">{userInfo.name}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">邮箱</h3>
                  <p className="text-gray-800">{userInfo.email}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">手机号</h3>
                  <p className="text-gray-800">{userInfo.phone}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">学校</h3>
                  <p className="text-gray-800">{userInfo.school}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">专业</h3>
                  <p className="text-gray-800">{userInfo.major}</p>
                </div>
              </div>
              
              <button className="w-full mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                编辑资料
              </button>
            </div>
          </div>

          {/* 学习历史和设置 */}
          <div className="lg:col-span-2">
            {/* 学习历史 */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-6">学习历史</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="px-4 py-2 text-left">课程名称</th>
                      <th className="px-4 py-2 text-left">进度</th>
                      <th className="px-4 py-2 text-left">最后学习</th>
                      <th className="px-4 py-2 text-left">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {learningHistory.map(course => (
                      <tr key={course.id} className="border-b">
                        <td className="px-4 py-3">{course.courseName}</td>
                        <td className="px-4 py-3">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${course.progress}%` }}
                            ></div>
                          </div>
                          <div className="text-sm text-gray-600 mt-1">{course.progress}%</div>
                        </td>
                        <td className="px-4 py-3 text-gray-600">{course.lastLearned}</td>
                        <td className="px-4 py-3">
                          <button className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                            继续学习
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 设置 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-6">设置</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-3">账户设置</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">修改密码</span>
                      <button className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors">
                        更改
                      </button>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">绑定手机号</span>
                      <button className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors">
                        绑定
                      </button>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3">学习设置</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">学习提醒</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">自动播放下一课</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
                
                <div>
                  <button className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                    退出登录
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;