import React, { useState } from 'react';
import Editor from '@monaco-editor/react';

const LearningCenter: React.FC = () => {
  const [code, setCode] = useState(`import numpy as np
import pandas as pd

# 创建销售数据表
data = {
    '日期': ['2024-01-01', '2024-01-02', '2024-01-03', '2024-01-04', '2024-01-05'],
    '销售额': [15000, 22000, 18000, 25000, 19000],
    '订单数': [30, 45, 35, 50, 38],
    '客户满意度': [4.5, 4.8, 4.6, 4.9, 4.7]
}

df = pd.DataFrame(data)
print("销售数据预览:")
print(df)
print("\\n统计摘要:")
print(df.describe())`);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const handleRunCode = () => {
    setIsRunning(true);
    setTimeout(() => {
      setOutput(`销售数据预览:
          日期    销售额  订单数  客户满意度
0  2024-01-01  15000    30       4.5
1  2024-01-02  22000    45       4.8
2  2024-01-03  18000    35       4.6
3  2024-01-04  25000    50       4.9
4  2024-01-05  19000    38       4.7

统计摘要:
              销售额       订单数    客户满意度
count      5.00000   5.000000  5.000000
mean   19800.00000  39.600000  4.700000
std     3833.92486   7.211103  0.158114
min    15000.00000  30.000000  4.500000
25%    18000.00000  35.000000  4.600000
50%    19000.00000  38.000000  4.700000
75%    22000.00000  45.000000  4.800000
max    25000.00000  50.000000  4.900000`);
      setIsRunning(false);
    }, 1000);
  };

  const handleReset = () => {
    setCode(`import numpy as np
import pandas as pd

# 创建销售数据表
data = {
    '日期': ['2024-01-01', '2024-01-02', '2024-01-03', '2024-01-04', '2024-01-05'],
    '销售额': [15000, 22000, 18000, 25000, 19000],
    '订单数': [30, 45, 35, 50, 38],
    '客户满意度': [4.5, 4.8, 4.6, 4.9, 4.7]
}

df = pd.DataFrame(data)
print("销售数据预览:")
print(df)
print("\\n统计摘要:")
print(df.describe())`);
    setOutput('');
  };

  const templates = [
    { name: '数据读取', code: `import pandas as pd\n\n# 读取CSV文件\ndf = pd.read_csv('data.csv')\nprint(df.head())` },
    { name: '数据清洗', code: `import pandas as pd\n\n# 处理缺失值\ndf = pd.DataFrame({'A': [1, 2, None, 4], 'B': [5, None, 7, 8]})\ndf_clean = df.dropna()\nprint(df_clean)` },
    { name: '数据可视化', code: `import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.DataFrame({'类别': ['A', 'B', 'C'], '数值': [10, 20, 15]})\ndf.plot(kind='bar', x='类别', y='数值')\nplt.title('柱状图示例')\nplt.show()` },
    { name: '统计分析', code: `import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({'销售额': [100, 200, 150, 300]})\nprint(f\"均值: {df['销售额'].mean()}\")\nprint(f\"标准差: {df['销售额'].std()}\")\nprint(f\"最大值: {df['销售额'].max()}\")` }
  ];

  const handleTemplateSelect = (templateCode: string) => {
    setCode(templateCode);
    setOutput('');
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-center">Python数据分析测试器</h1>

        {/* 模板选择 */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <h3 className="font-bold mb-3">快速模板</h3>
          <div className="flex flex-wrap gap-2">
            {templates.map((template, index) => (
              <button
                key={index}
                onClick={() => handleTemplateSelect(template.code)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                {template.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 代码编辑器 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 bg-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <span className="text-gray-400 text-sm">main.py</span>
              </div>
              <div className="p-4">
                <Editor
                  height="400px"
                  language="python"
                  value={code}
                  onChange={(value) => setCode(value || '')}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    tabSize: 4,
                    automaticLayout: true,
                    theme: 'vs-dark'
                  }}
                />
              </div>
              <div className="p-4 bg-gray-100 border-t flex justify-between items-center">
                <div className="flex gap-2">
                  <button 
                    onClick={handleRunCode} 
                    disabled={isRunning}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                    {isRunning ? '运行中...' : '运行代码'}
                  </button>
                  <button 
                    onClick={handleReset}
                    className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center gap-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                    </svg>
                    重置
                  </button>
                </div>
                <span className="text-sm text-gray-500">Python 3.12 | NumPy | Pandas | Matplotlib</span>
              </div>
            </div>

            {/* 输出区域 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden mt-6">
              <div className="p-4 bg-gray-800 flex items-center justify-between">
                <span className="text-gray-400 text-sm">输出结果</span>
              </div>
              <div className="p-4">
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto min-h-[200px] text-sm font-mono">
                  {output || '运行代码后，结果将显示在这里...'}
                </pre>
              </div>
            </div>
          </div>

          {/* 学习导航 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-4">
              <h3 className="font-bold mb-4">学习进度</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Python基础</span>
                    <span className="font-bold text-blue-600">80%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">NumPy</span>
                    <span className="font-bold text-blue-600">65%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Pandas</span>
                    <span className="font-bold text-blue-600">45%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">数据可视化</span>
                    <span className="font-bold text-blue-600">30%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* 快捷参考 */}
            <div className="bg-white rounded-lg shadow-md p-4 mt-6">
              <h3 className="font-bold mb-4">常用代码</h3>
              <div className="space-y-3">
                <div className="bg-gray-100 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">导入库</p>
                  <code className="text-sm">import pandas as pd</code>
                </div>
                <div className="bg-gray-100 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">读取数据</p>
                  <code className="text-sm">pd.read_csv('file.csv')</code>
                </div>
                <div className="bg-gray-100 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">查看数据</p>
                  <code className="text-sm">df.head()</code>
                </div>
                <div className="bg-gray-100 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">统计摘要</p>
                  <code className="text-sm">df.describe()</code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningCenter;