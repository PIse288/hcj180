import React, { useState } from 'react';
import Editor from '@monaco-editor/react';

const LearningCenter: React.FC = () => {
  const [code, setCode] = useState(`import numpy as np
import pandas as pd

# 创建一个简单的DataFrame
data = {'Name': ['Alice', 'Bob', 'Charlie'],
        'Age': [25, 30, 35],
        'City': ['New York', 'London', 'Paris']}

df = pd.DataFrame(data)
print(df)`);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const handleRunCode = () => {
    setIsRunning(true);
    // 模拟代码执行
    setTimeout(() => {
      setOutput(`   Name  Age      City
0  Alice   25  New York
1    Bob   30    London
2    Charlie   35    Paris`);
      setIsRunning(false);
    }, 1000);
  };

  // 模拟测评题
  const assessments = [
    {
      id: '1',
      title: 'Python基础测试',
      questions: 10,
      duration: 30,
      status: '未开始'
    },
    {
      id: '2',
      title: 'NumPy库测试',
      questions: 8,
      duration: 25,
      status: '未开始'
    },
    {
      id: '3',
      title: 'Pandas库测试',
      questions: 12,
      duration: 40,
      status: '未开始'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-center">学习中心</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 互动练习 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 bg-gray-100 border-b">
                <h2 className="text-xl font-bold">互动练习</h2>
                <p className="text-gray-600">编写和运行Python代码，练习数据分析技能</p>
              </div>
              <div className="p-4">
                <div className="mb-4">
                  <Editor
                    height="400px"
                    language="python"
                    value={code}
                    onChange={(value) => setCode(value || '')}
                    options={{
                      minimap: { enabled: false },
                      fontSize: 14,
                      tabSize: 4,
                      automaticLayout: true
                    }}
                  />
                </div>
                <div className="flex justify-between items-center mb-4">
                  <button 
                    onClick={handleRunCode} 
                    disabled={isRunning}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                  >
                    {isRunning ? '运行中...' : '运行代码'}
                  </button>
                  <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors">
                    重置
                  </button>
                </div>
                <div className="bg-gray-100 p-4 rounded-lg">
                  <h3 className="font-bold mb-2">运行结果</h3>
                  <pre className="bg-gray-800 text-white p-4 rounded overflow-x-auto">
                    {output || '请运行代码查看结果'}
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* 测评系统 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 bg-gray-100 border-b">
                <h2 className="text-xl font-bold">测评系统</h2>
                <p className="text-gray-600">测试你的数据分析技能</p>
              </div>
              <div className="p-4">
                <ul className="space-y-4">
                  {assessments.map(assessment => (
                    <li key={assessment.id} className="border-b pb-4 last:border-0 last:pb-0">
                      <h3 className="font-bold mb-2">{assessment.title}</h3>
                      <div className="flex justify-between text-sm text-gray-600 mb-3">
                        <span>{assessment.questions} 题</span>
                        <span>{assessment.duration} 分钟</span>
                      </div>
                      <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        开始测评
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningCenter;