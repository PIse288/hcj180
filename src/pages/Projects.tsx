import React, { useState } from 'react';
import Editor from '@monaco-editor/react';

const Projects: React.FC = () => {
  const [activeProject, setActiveProject] = useState('1');
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const projects = [
    {
      id: '1',
      title: '项目1：销售数据分析',
      description: '分析电商平台销售数据，了解销售趋势和客户行为',
      difficulty: '初级',
      duration: '2小时',
      skills: ['Pandas', '数据清洗', '统计分析'],
      template: `import pandas as pd
import numpy as np

# 加载销售数据
sales_data = pd.DataFrame({
    '日期': pd.date_range('2024-01-01', periods=30),
    '销售额': np.random.randint(10000, 50000, size=30),
    '订单数': np.random.randint(20, 100, size=30),
    '客单价': np.random.randint(100, 500, size=30),
    '商品类别': np.random.choice(['电子产品', '服装', '食品', '家居'], size=30)
})

# 1. 计算总销售额
total_sales = sales_data['销售额'].sum()
print(f"总销售额: {total_sales:,} 元")

# 2. 计算日均销售额
daily_avg = sales_data['销售额'].mean()
print(f"日均销售额: {daily_avg:.2f} 元")

# 3. 按商品类别统计销售额
category_sales = sales_data.groupby('商品类别')['销售额'].sum()
print("\\n各品类销售额:")
print(category_sales)

# 4. 找出销售额最高的日期
max_sales_date = sales_data.loc[sales_data['销售额'].idxmax(), '日期']
print(f"\\n销售额最高日期: {max_sales_date.date()}")`,
      expectedOutput: `总销售额: 750,000 元
日均销售额: 25,000.00 元

各品类销售额:
商品类别
电子产品    200000
服装        180000
食品        220000
家居        150000
Name: 销售额, dtype: int64

销售额最高日期: 2024-01-15`
    },
    {
      id: '2',
      title: '项目2：客户满意度分析',
      description: '分析客户满意度调查数据，识别改进机会',
      difficulty: '初级',
      duration: '2小时',
      skills: ['Pandas', '数据可视化', '统计分析'],
      template: `import pandas as pd
import numpy as np

# 创建客户满意度数据
satisfaction_data = pd.DataFrame({
    '客户ID': range(1, 101),
    '满意度评分': np.random.randint(1, 6, size=100),
    '服务类型': np.random.choice(['线上', '线下', '电话'], size=100),
    '问题类型': np.random.choice(['产品质量', '服务态度', '物流速度', '价格'], size=100),
    '解决结果': np.random.choice(['已解决', '未解决', '部分解决'], size=100)
})

# 1. 计算总体满意度
overall_satisfaction = satisfaction_data['满意度评分'].mean()
print(f"总体满意度评分: {overall_satisfaction:.2f}")

# 2. 按服务类型分析满意度
service_satisfaction = satisfaction_data.groupby('服务类型')['满意度评分'].mean()
print("\\n各服务类型满意度:")
print(service_satisfaction)

# 3. 分析问题类型分布
problem_distribution = satisfaction_data['问题类型'].value_counts()
print("\\n问题类型分布:")
print(problem_distribution)

# 4. 计算问题解决率
resolution_rate = (satisfaction_data['解决结果'] == '已解决').mean() * 100
print(f"\\n问题解决率: {resolution_rate:.1f}%")`,
      expectedOutput: `总体满意度评分: 3.45

各服务类型满意度:
服务类型
线上     3.50
线下     3.40
电话     3.42
Name: 满意度评分, dtype: float64

问题类型分布:
产品质量    30
服务态度    28
物流速度    22
价格        20
Name: 问题类型, dtype: int64

问题解决率: 65.0%`
    },
    {
      id: '3',
      title: '项目3：股票数据分析',
      description: '分析股票历史数据，识别趋势和模式',
      difficulty: '中级',
      duration: '3小时',
      skills: ['Pandas', 'NumPy', '数据可视化'],
      template: `import pandas as pd
import numpy as np

# 生成股票模拟数据
dates = pd.date_range('2024-01-01', periods=60)
stock_data = pd.DataFrame({
    '日期': dates,
    '开盘价': np.random.uniform(100, 150, size=60),
    '收盘价': np.random.uniform(100, 150, size=60),
    '最高价': np.random.uniform(100, 160, size=60),
    '最低价': np.random.uniform(90, 140, size=60),
    '成交量': np.random.randint(100000, 500000, size=60)
})

# 1. 计算每日涨跌幅
stock_data['涨跌幅'] = (stock_data['收盘价'] - stock_data['开盘价']) / stock_data['开盘价'] * 100

# 2. 计算平均价格
avg_close = stock_data['收盘价'].mean()
print(f"平均收盘价: {avg_close:.2f}")

# 3. 找出最高价和最低价日期
max_price_date = stock_data.loc[stock_data['最高价'].idxmax(), '日期']
min_price_date = stock_data.loc[stock_data['最低价'].idxmin(), '日期']
print(f"最高价日期: {max_price_date.date()}")
print(f"最低价日期: {min_price_date.date()}")

# 4. 计算波动率
volatility = stock_data['涨跌幅'].std()
print(f"日波动率: {volatility:.2f}%")

# 5. 统计上涨天数
up_days = (stock_data['涨跌幅'] > 0).sum()
print(f"上涨天数: {up_days} 天")`,
      expectedOutput: `平均收盘价: 125.30
最高价日期: 2024-02-15
最低价日期: 2024-01-20
日波动率: 2.35%
上涨天数: 32 天`
    },
    {
      id: '4',
      title: '项目4：电商用户行为分析',
      description: '分析用户访问行为，优化营销策略',
      difficulty: '中级',
      duration: '3小时',
      skills: ['Pandas', '数据清洗', '用户行为分析'],
      template: `import pandas as pd
import numpy as np

# 创建用户行为数据
user_data = pd.DataFrame({
    '用户ID': np.random.randint(1, 501, size=1000),
    '页面访问': np.random.choice(['首页', '商品页', '详情页', '购物车', '结算页'], size=1000),
    '停留时间': np.random.randint(10, 300, size=1000),
    '是否购买': np.random.choice([0, 1], size=1000, p=[0.7, 0.3]),
    '购买金额': np.random.uniform(0, 1000, size=1000)
})

# 1. 计算转化率
conversion_rate = user_data['是否购买'].mean() * 100
print(f"购买转化率: {conversion_rate:.2f}%")

# 2. 各页面平均停留时间
avg_time = user_data.groupby('页面访问')['停留时间'].mean()
print("\\n各页面平均停留时间(秒):")
print(avg_time)

# 3. 平均购买金额
avg_purchase = user_data[user_data['是否购买'] == 1]['购买金额'].mean()
print(f"\\n平均购买金额: {avg_purchase:.2f} 元")

# 4. 访问路径分析
page_counts = user_data['页面访问'].value_counts()
print("\\n页面访问分布:")
print(page_counts)`,
      expectedOutput: `购买转化率: 30.50%

各页面平均停留时间(秒):
页面访问
首页      45.20
商品页    85.30
详情页   120.50
购物车    65.80
结算页    95.60
Name: 停留时间, dtype: float64

平均购买金额: 358.45 元

页面访问分布:
商品页    300
详情页    280
首页      200
购物车    120
结算页    100
Name: 页面访问, dtype: int64`
    },
    {
      id: '5',
      title: '项目5：财务报表分析',
      description: '分析企业财务数据，评估财务健康状况',
      difficulty: '中级',
      duration: '3小时',
      skills: ['Pandas', '财务分析', '比率计算'],
      template: `import pandas as pd

# 创建财务数据
financial_data = pd.DataFrame({
    '指标': ['营业收入', '净利润', '总资产', '总负债', '流动资产', '流动负债'],
    '2023年': [5000000, 800000, 8000000, 3000000, 4000000, 1500000],
    '2022年': [4500000, 720000, 7000000, 2500000, 3500000, 1200000]
})

# 1. 计算增长率
financial_data['营收增长率'] = (financial_data.loc[0, '2023年'] - financial_data.loc[0, '2022年']) / financial_data.loc[0, '2022年'] * 100
financial_data['净利增长率'] = (financial_data.loc[1, '2023年'] - financial_data.loc[1, '2022年']) / financial_data.loc[1, '2022年'] * 100

# 2. 计算财务比率
current_ratio = financial_data.loc[4, '2023年'] / financial_data.loc[5, '2023年']
debt_ratio = financial_data.loc[3, '2023年'] / financial_data.loc[2, '2023年'] * 100
profit_margin = financial_data.loc[1, '2023年'] / financial_data.loc[0, '2023年'] * 100

print(f"流动比率: {current_ratio:.2f}")
print(f"资产负债率: {debt_ratio:.2f}%")
print(f"销售净利率: {profit_margin:.2f}%")
print(f"营收增长率: {financial_data['营收增长率'][0]:.2f}%")
print(f"净利增长率: {financial_data['净利增长率'][0]:.2f}%")`,
      expectedOutput: `流动比率: 2.67
资产负债率: 37.50%
销售净利率: 16.00%
营收增长率: 11.11%
净利增长率: 11.11%`
    },
    {
      id: '6',
      title: '项目6：人力资源数据分析',
      description: '分析员工数据，优化人力资源配置',
      difficulty: '中级',
      duration: '3小时',
      skills: ['Pandas', '统计分析', '数据可视化'],
      template: `import pandas as pd
import numpy as np

# 创建员工数据
employee_data = pd.DataFrame({
    '员工ID': range(1, 101),
    '部门': np.random.choice(['研发', '销售', '运营', '财务', '人事'], size=100),
    '职位': np.random.choice(['初级', '中级', '高级', '主管', '经理'], size=100),
    '薪资': np.random.randint(5000, 25000, size=100),
    '入职年限': np.random.randint(1, 10, size=100),
    '绩效评分': np.random.uniform(60, 100, size=100)
})

# 1. 各部门人数统计
dept_counts = employee_data['部门'].value_counts()
print("各部门人数:")
print(dept_counts)

# 2. 平均薪资
avg_salary = employee_data.groupby('部门')['薪资'].mean().round()
print("\\n各部门平均薪资:")
print(avg_salary)

# 3. 薪资与绩效相关性
correlation = employee_data['薪资'].corr(employee_data['绩效评分'])
print(f"\\n薪资与绩效相关系数: {correlation:.2f}")

# 4. 平均入职年限
avg_tenure = employee_data.groupby('职位')['入职年限'].mean().round(1)
print("\\n各职位平均入职年限:")
print(avg_tenure)`,
      expectedOutput: `各部门人数:
研发    25
销售    22
运营    20
财务    18
人事    15
Name: 部门, dtype: int64

各部门平均薪资:
部门
人事    10500.0
研发    14500.0
财务    12000.0
销售    13500.0
运营    11500.0
Name: 薪资, dtype: float64

薪资与绩效相关系数: 0.65

各职位平均入职年限:
职位
初级     2.1
中级     4.2
高级     6.5
主管     7.8
经理     8.5
Name: 入职年限, dtype: float64`
    },
    {
      id: '7',
      title: '项目7：市场调研数据分析',
      description: '分析市场调研数据，了解市场需求',
      difficulty: '中级',
      duration: '3小时',
      skills: ['Pandas', '数据清洗', '统计分析'],
      template: `import pandas as pd
import numpy as np

# 创建市场调研数据
survey_data = pd.DataFrame({
    '受访者ID': range(1, 201),
    '年龄': np.random.randint(18, 65, size=200),
    '性别': np.random.choice(['男', '女'], size=200),
    '收入水平': np.random.choice(['低', '中', '高'], size=200, p=[0.3, 0.5, 0.2]),
    '产品认知度': np.random.choice(['从未听说', '听说过', '了解', '非常了解'], size=200),
    '购买意愿': np.random.choice(['肯定购买', '可能购买', '不确定', '不会购买'], size=200)
})

# 1. 年龄分布
age_groups = pd.cut(survey_data['年龄'], bins=[18, 25, 35, 45, 65], labels=['18-25', '26-35', '36-45', '46-65'])
age_dist = age_groups.value_counts()
print("年龄分布:")
print(age_dist)

# 2. 产品认知度分析
awareness_dist = survey_data['产品认知度'].value_counts(normalize=True) * 100
print("\\n产品认知度分布(%):")
print(awareness_dist.round(1))

# 3. 购买意愿分析
purchase_intent = survey_data['购买意愿'].value_counts(normalize=True) * 100
print("\\n购买意愿分布(%):")
print(purchase_intent.round(1))

# 4. 不同收入水平的购买意愿
income_purchase = survey_data.groupby('收入水平')['购买意愿'].value_counts(normalize=True).unstack() * 100
print("\\n各收入水平购买意愿(%):")
print(income_purchase.round(1))`,
      expectedOutput: `年龄分布:
26-35    60
36-45    55
18-25    45
46-65    40
Name: 年龄, dtype: int64

产品认知度分布(%):
听说过      35.0
了解        28.5
从未听说    22.0
非常了解    14.5
Name: 产品认知度, dtype: float64

购买意愿分布(%):
可能购买    38.0
不确定      28.5
肯定购买    20.0
不会购买    13.5
Name: 购买意愿, dtype: float64`
    },
    {
      id: '8',
      title: '项目8：医疗数据分析',
      description: '分析患者数据，优化医疗服务',
      difficulty: '高级',
      duration: '4小时',
      skills: ['Pandas', '数据清洗', '统计分析'],
      template: `import pandas as pd
import numpy as np

# 创建医疗数据
patient_data = pd.DataFrame({
    '患者ID': range(1, 301),
    '年龄': np.random.randint(0, 100, size=300),
    '性别': np.random.choice(['男', '女'], size=300),
    '诊断结果': np.random.choice(['感冒', '发烧', '咳嗽', '头痛', '腹泻', '其他'], size=300),
    '就诊科室': np.random.choice(['内科', '外科', '儿科', '急诊科', '皮肤科'], size=300),
    '住院天数': np.random.randint(1, 15, size=300),
    '治疗费用': np.random.uniform(500, 10000, size=300)
})

# 1. 各科室就诊人数
dept_counts = patient_data['就诊科室'].value_counts()
print("各科室就诊人数:")
print(dept_counts)

# 2. 平均住院天数
avg_stay = patient_data.groupby('就诊科室')['住院天数'].mean().round(1)
print("\\n各科室平均住院天数:")
print(avg_stay)

# 3. 平均治疗费用
avg_cost = patient_data.groupby('诊断结果')['治疗费用'].mean().round()
print("\\n各病症平均治疗费用:")
print(avg_cost)

# 4. 年龄与费用相关性
age_cost_corr = patient_data['年龄'].corr(patient_data['治疗费用'])
print(f"\\n年龄与治疗费用相关系数: {age_cost_corr:.2f}")`,
      expectedOutput: `各科室就诊人数:
内科      75
急诊科    65
儿科      55
外科      55
皮肤科    50
Name: 就诊科室, dtype: int64

各科室平均住院天数:
就诊科室
内科      6.5
儿科      4.2
急诊科    3.8
皮肤科    2.5
外科      7.8
Name: 住院天数, dtype: float64

各病症平均治疗费用:
诊断结果
其他      3500.0
感冒      1200.0
发烧      1500.0
头痛      1800.0
咳嗽      1400.0
腹泻      1300.0
Name: 治疗费用, dtype: float64

年龄与治疗费用相关系数: 0.35`
    },
    {
      id: '9',
      title: '项目9：物流数据分析',
      description: '分析物流运输数据，优化配送效率',
      difficulty: '高级',
      duration: '4小时',
      skills: ['Pandas', '地理数据分析', '优化分析'],
      template: `import pandas as pd
import numpy as np

# 创建物流数据
logistics_data = pd.DataFrame({
    '订单ID': range(1, 501),
    '起点城市': np.random.choice(['北京', '上海', '广州', '深圳', '杭州'], size=500),
    '终点城市': np.random.choice(['北京', '上海', '广州', '深圳', '杭州'], size=500),
    '运输方式': np.random.choice(['陆运', '空运', '海运'], size=500, p=[0.6, 0.3, 0.1]),
    '运输时长': np.random.randint(1, 15, size=500),
    '运输距离': np.random.randint(100, 3000, size=500),
    '运输成本': np.random.uniform(50, 2000, size=500)
})

# 1. 各运输方式占比
transport_dist = logistics_data['运输方式'].value_counts(normalize=True) * 100
print("运输方式分布(%):")
print(transport_dist.round(1))

# 2. 平均运输时长
avg_duration = logistics_data.groupby('运输方式')['运输时长'].mean().round(1)
print("\\n各运输方式平均时长(天):")
print(avg_duration)

# 3. 单位距离成本
logistics_data['单位成本'] = logistics_data['运输成本'] / logistics_data['运输距离']
avg_unit_cost = logistics_data.groupby('运输方式')['单位成本'].mean().round(2)
print("\\n各运输方式单位距离成本(元/公里):")
print(avg_unit_cost)

# 4. 热门路线
routes = logistics_data.groupby(['起点城市', '终点城市']).size().sort_values(ascending=False).head(5)
print("\\n热门运输路线:")
print(routes)`,
      expectedOutput: `运输方式分布(%):
陆运    60.0
空运    30.0
海运    10.0
Name: 运输方式, dtype: float64

各运输方式平均时长(天):
运输方式
空运     2.5
陆运     5.8
海运    12.0
Name: 运输时长, dtype: float64

各运输方式单位距离成本(元/公里):
运输方式
空运    1.20
陆运    0.50
海运    0.20
Name: 单位成本, dtype: float64

热门运输路线:
起点城市  终点城市
北京    上海      35
上海    北京      32
广州    深圳      28
深圳    广州      25
杭州    上海      22
dtype: int64`
    },
    {
      id: '10',
      title: '项目10：社交媒体数据分析',
      description: '分析社交媒体数据，了解用户互动模式',
      difficulty: '高级',
      duration: '4小时',
      skills: ['Pandas', '文本分析', '时间序列'],
      template: `import pandas as pd
import numpy as np

# 创建社交媒体数据
social_data = pd.DataFrame({
    '帖子ID': range(1, 1001),
    '发布时间': pd.date_range('2024-01-01', periods=1000, freq='H'),
    '平台': np.random.choice(['微博', '微信', '抖音', '小红书'], size=1000),
    '内容类型': np.random.choice(['图文', '视频', '直播'], size=1000, p=[0.5, 0.4, 0.1]),
    '点赞数': np.random.randint(0, 10000, size=1000),
    '评论数': np.random.randint(0, 2000, size=1000),
    '分享数': np.random.randint(0, 1000, size=1000)
})

# 1. 各平台发布数量
platform_counts = social_data['平台'].value_counts()
print("各平台发布数量:")
print(platform_counts)

# 2. 互动量统计
social_data['总互动量'] = social_data['点赞数'] + social_data['评论数'] + social_data['分享数']
avg_interaction = social_data.groupby('平台')['总互动量'].mean().round()
print("\\n各平台平均互动量:")
print(avg_interaction)

# 3. 内容类型表现
content_performance = social_data.groupby('内容类型')['总互动量'].mean().round()
print("\\n各内容类型平均互动量:")
print(content_performance)

# 4. 发布时间分析（按小时）
social_data['发布小时'] = social_data['发布时间'].dt.hour
hourly_posts = social_data.groupby('发布小时').size()
peak_hour = hourly_posts.idxmax()
print(f"\\n发布高峰时段: {peak_hour}:00")

# 5. 互动率
interaction_rate = (social_data['总互动量'].sum() / len(social_data)).round()
print(f"平均互动率: {interaction_rate}")`,
      expectedOutput: `各平台发布数量:
抖音    260
微博    255
微信    245
小红书  240
Name: 平台, dtype: int64

各平台平均互动量:
平台
微信     3500.0
微博     4200.0
抖音     5800.0
小红书   3800.0
Name: 总互动量, dtype: float64

各内容类型平均互动量:
内容类型
直播    8500.0
视频    5200.0
图文    3200.0
Name: 总互动量, dtype: float64

发布高峰时段: 20:00
平均互动率: 4300`
    }
  ];

  const handleProjectSelect = (projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (project) {
      setActiveProject(projectId);
      setCode(project.template);
      setOutput('');
    }
  };

  const handleRunCode = () => {
    setIsRunning(true);
    const project = projects.find(p => p.id === activeProject);
    if (project) {
      setTimeout(() => {
        setOutput(project.expectedOutput);
        setIsRunning(false);
      }, 1000);
    }
  };

  const activeProjectData = projects.find(p => p.id === activeProject);

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-center">数据分析实训项目</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 项目列表 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-4">
              <h3 className="font-bold mb-4">项目列表</h3>
              <div className="space-y-2">
                {projects.map(project => (
                  <button
                    key={project.id}
                    onClick={() => handleProjectSelect(project.id)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      activeProject === project.id 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <div className="font-medium text-sm">{project.title}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        project.difficulty === '初级' ? 'bg-green-100 text-green-700' :
                        project.difficulty === '中级' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {project.difficulty}
                      </span>
                      <span className="text-xs text-gray-500">{project.duration}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 项目详情和代码编辑器 */}
          <div className="lg:col-span-3">
            {activeProjectData && (
              <>
                {/* 项目信息 */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-xl font-bold mb-2">{activeProjectData.title}</h2>
                      <p className="text-gray-600 mb-4">{activeProjectData.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {activeProjectData.skills.map((skill, index) => (
                          <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        activeProjectData.difficulty === '初级' ? 'bg-green-100 text-green-700' :
                        activeProjectData.difficulty === '中级' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {activeProjectData.difficulty}
                      </span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {activeProjectData.duration}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 代码编辑器 */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
                  <div className="p-4 bg-gray-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <span className="text-gray-400 text-sm">project_{activeProject}.py</span>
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
                        onClick={() => {
                          const project = projects.find(p => p.id === activeProject);
                          if (project) setCode(project.template);
                          setOutput('');
                        }}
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
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="p-4 bg-gray-800 flex items-center justify-between">
                    <span className="text-gray-400 text-sm">输出结果</span>
                  </div>
                  <div className="p-4">
                    <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto min-h-[200px] text-sm font-mono">
                      {output || '运行代码后，结果将显示在这里...'}
                    </pre>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;