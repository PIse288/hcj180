import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activeLesson, setActiveLesson] = useState('1');

  // 模拟课程数据
  const course = {
    id: id || '1',
    title: 'Python数据分析基础',
    description: '本课程介绍Python数据分析的基本概念和技术，包括NumPy、Pandas、Matplotlib等库的使用，以及数据清洗、分析和可视化的基本方法。',
    instructor: '张教授',
    duration: 24,
    level: '初级',
    category: 'Python基础',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Python%20data%20analysis%20course%20cover%2C%20professional%20design%2C%20blue%20theme&image_size=square',
    lessons: [
      {
        id: '1',
        title: '第1章：Python基础回顾',
        content: 'Python基本语法、数据类型、控制流等基础知识。',
        completed: true
      },
      {
        id: '2',
        title: '第2章：NumPy库介绍',
        content: 'NumPy数组的创建、操作和基本运算。',
        completed: true
      },
      {
        id: '3',
        title: '第3章：Pandas库基础',
        content: 'Series和DataFrame的创建、操作和基本功能。',
        completed: false
      },
      {
        id: '4',
        title: '第4章：数据清洗',
        content: '缺失值处理、重复值处理、数据类型转换等。',
        completed: false
      },
      {
        id: '5',
        title: '第5章：数据可视化',
        content: '使用Matplotlib和Seaborn进行数据可视化。',
        completed: false
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="container mx-auto px-4">
        {/* 课程头部 */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/3">
              <img src={course.image} alt={course.title} className="w-full h-64 object-cover" />
            </div>
            <div className="md:w-2/3 p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded mb-2 inline-block">{course.category}</span>
                  <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
                  <p className="text-gray-600 mb-4">{course.description}</p>
                </div>
                <Link to="/learning" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  开始学习
                </Link>
              </div>
              <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex items-center">
                  <span className="text-gray-600 mr-2">讲师：</span>
                  <span className="font-medium">{course.instructor}</span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-600 mr-2">时长：</span>
                  <span className="font-medium">{course.duration} 小时</span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-600 mr-2">难度：</span>
                  <span className="font-medium">{course.level}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 课程内容 */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* 章节列表 */}
          <div className="md:w-1/4">
            <div className="bg-white rounded-lg shadow-md p-4">
              <h2 className="text-xl font-bold mb-4">课程章节</h2>
              <ul className="space-y-2">
                {course.lessons.map(lesson => (
                  <li key={lesson.id}>
                    <button
                      onClick={() => setActiveLesson(lesson.id)}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${activeLesson === lesson.id ? 'bg-blue-100 text-blue-800' : 'hover:bg-gray-100'}`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{lesson.title}</span>
                        {lesson.completed && (
                          <span className="text-green-500">✓</span>
                        )}
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 课程内容 */}
          <div className="md:w-3/4">
            <div className="bg-white rounded-lg shadow-md p-6">
              {course.lessons.map(lesson => (
                lesson.id === activeLesson && (
                  <div key={lesson.id}>
                    <h2 className="text-2xl font-bold mb-4">{lesson.title}</h2>
                    <div className="mb-6">
                      <p className="text-gray-700 mb-4">{lesson.content}</p>
                      <div className="bg-gray-100 p-4 rounded-lg mb-4">
                        <h3 className="font-bold mb-2">代码示例</h3>
                        <pre className="bg-gray-800 text-white p-4 rounded overflow-x-auto">
                          <code>
                            {`import numpy as np
import pandas as pd

# 创建一个简单的DataFrame
data = {'Name': ['Alice', 'Bob', 'Charlie'],
        'Age': [25, 30, 35],
        'City': ['New York', 'London', 'Paris']}

df = pd.DataFrame(data)
print(df)`}
                          </code>
                        </pre>
                      </div>
                      <div className="flex justify-between">
                        <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors">
                          上一课
                        </button>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                          标记完成
                        </button>
                        <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors">
                          下一课
                        </button>
                      </div>
                    </div>
                  </div>
                )
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;