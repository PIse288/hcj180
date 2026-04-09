# 数据分析在线教育平台

基于Python的数据分析在线教育平台，专为商务数据分析与应用专业学生设计，提供完整的学习体系和互动体验。

## 功能特性

1. **完整的课程体系**：涵盖Python基础、数据分析、数据可视化、商务应用等多个领域的课程
2. **互动式学习模块**：内置代码编辑器，支持实时运行Python代码
3. **学、练习、测评**：完整的学习闭环，包括课程学习、互动练习和技能测评
4. **成就激励系统**：徽章系统、学习统计、技能掌握程度分析

## 技术栈

- **前端**：React + TypeScript + Tailwind CSS
- **后端**：Supabase (认证、数据库、存储)
- **数据可视化**：Chart.js
- **代码编辑器**：Monaco Editor

## 项目结构

```
src/
├── components/          # 组件
│   └── Navbar.tsx       # 导航栏组件
├── pages/               # 页面
│   ├── Home.tsx         # 首页
│   ├── CourseDetail.tsx # 课程详情页
│   ├── LearningCenter.tsx # 学习中心
│   ├── Achievements.tsx # 成就中心
│   ├── Profile.tsx      # 个人中心
│   └── Auth.tsx         # 登录/注册页
├── utils/               # 工具函数
│   └── supabase.ts      # Supabase配置
├── App.tsx              # 应用主组件
└── main.tsx             # 应用入口
```

## 开发环境设置

1. **安装依赖**
   ```bash
   npm install
   ```

2. **启动开发服务器**
   ```bash
   npm run dev
   ```

3. **构建生产版本**
   ```bash
   npm run build
   ```

## 部署到Cloudflare Pages

1. **构建项目**
   ```bash
   npm run build
   ```

2. **登录Cloudflare**
   访问 [Cloudflare Pages](https://pages.cloudflare.com/) 并登录

3. **创建新项目**
   - 选择GitHub仓库
   - 配置构建命令：`npm run build`
   - 配置构建输出目录：`dist`
   - 点击「部署」

4. **配置环境变量**
   在Cloudflare Pages项目设置中添加Supabase相关环境变量：
   - `VITE_SUPABASE_URL`：Supabase项目URL
   - `VITE_SUPABASE_ANON_KEY`：Supabase匿名访问密钥

## 注意事项

- 本项目使用模拟数据，实际部署时需要连接真实的Supabase数据库
- 代码编辑器功能需要后端支持才能真正执行Python代码
- 建议使用现代浏览器访问平台

## 贡献

欢迎提交Issue和Pull Request，共同改进这个教育平台！