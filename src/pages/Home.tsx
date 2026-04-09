import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  // 模拟课程数据
  const courses = [
    {
      id: '1',
      title: 'Python数据分析基础',
      instructor: '张教授',
      duration: 24,
      level: '初级',
      category: 'Python基础',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Python%20data%20analysis%20course%20cover%2C%20professional%20design%2C%20blue%20theme&image_size=square'
    },
    {
      id: '2',
      title: '商务数据分析实战',
      instructor: '李老师',
      duration: 36,
      level: '中级',
      category: '商务应用',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Business%20data%20analysis%20course%20cover%2C%20professional%20design%2C%20orange%20theme&image_size=square'
    },
    {
      id: '3',
      title: '数据可视化技术',
      instructor: '王讲师',
      duration: 20,
      level: '中级',
      category: '数据可视化',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Data%20visualization%20course%20cover%2C%20professional%20design%2C%20purple%20theme&image_size=square'
    }
  ];

  // 模拟学习进度
  const learningProgress = {
    courseName: 'Python数据分析基础',
    progress: 65,
    nextLesson: '第5章：Pandas数据处理'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 英雄区 */}
      <section className="pt-24 pb-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                掌握数据分析技能<br />
                <span className="text-orange-400">开启商务智能之旅</span>
              </h1>
              <p className="text-lg mb-8 opacity-90">
                专为商务数据分析与应用专业学生设计的在线学习平台，
                提供系统化的课程体系和实践环境。
              </p>
              <Link to="/courses" className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium">
                开始学习
              </Link>
            </div>
            <div className="md:w-1/2">
              <div className="bg-white p-6 rounded-lg shadow-xl">
                <div className="h-64 bg-blue-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-blue-600 mb-2">95%</div>
                    <div className="text-gray-600">学生满意度</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 课程分类 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">课程分类</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-blue-600 text-2xl">🐍</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Python基础</h3>
              <p className="text-gray-600 text-sm">Python编程入门与进阶</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-orange-600 text-2xl">📊</span>
              </div>
              <h3 className="font-bold text-lg mb-2">数据分析</h3>
              <p className="text-gray-600 text-sm">数据处理与分析技术</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-purple-600 text-2xl">📈</span>
              </div>
              <h3 className="font-bold text-lg mb-2">数据可视化</h3>
              <p className="text-gray-600 text-sm">数据呈现与可视化技巧</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-green-600 text-2xl">💼</span>
              </div>
              <h3 className="font-bold text-lg mb-2">商务应用</h3>
              <p className="text-gray-600 text-sm">商业决策与数据分析</p>
            </div>
          </div>
        </div>
      </section>

      {/* 推荐课程 */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">推荐课程</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.map(course => (
              <div key={course.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">{course.category}</span>
                    <span className="text-sm bg-gray-100 text-gray-800 px-2 py-1 rounded">{course.level}</span>
                  </div>
                  <h3 className="font-bold text-xl mb-2">{course.title}</h3>
                  <p className="text-gray-600 mb-4">讲师：{course.instructor}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">{course.duration} 小时</span>
                    <Link to={`/courses/${course.id}`} className="text-blue-600 hover:text-blue-800 font-medium">
                      查看详情
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 学习进度 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">学习进度</h2>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
              <div>
                <h3 className="font-bold text-xl mb-2">{learningProgress.courseName}</h3>
                <p className="text-gray-600">下一课程：{learningProgress.nextLesson}</p>
              </div>
              <div className="mt-4 md:mt-0">
                <span className="font-bold text-blue-600">{learningProgress.progress}%</span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div 
                className="bg-blue-600 h-4 rounded-full" 
                style={{ width: `${learningProgress.progress}%` }}
              ></div>
            </div>
            <div className="mt-6">
              <Link to="/learning" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                继续学习
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;