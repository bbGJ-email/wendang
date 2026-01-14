# 星空文档

一个简单、美观的Markdown文档编辑和分享工具。

## 功能特性

- ✨ **Markdown实时编辑和预览**
  - 支持完整的Markdown语法
  - 实时预览渲染
  - 代码高亮支持

- 🔒 **密码保护**
  - 为文档设置访问密码
  - 保护敏感内容

- ⏰ **过期时间设置**
  - 可设置文档自动过期时间
  - 过期后无法访问

- 💬 **评论功能**
  - 支持开启/关闭评论
  - 匿名评论支持
  - 评论实时显示

## 技术栈

### 前端
- React + TypeScript
- Ant Design (UI组件库)
- React-Markdown (Markdown渲染)
- Tailwind CSS (样式)

### 后端
- Vercel Edge Functions
- Supabase (数据库)

### 部署
- Vercel

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 项目结构

```
starry-docs/
├── src/
│   ├── components/          # 通用组件
│   │   ├── Editor/          # Markdown编辑器组件
│   │   ├── ShareSettings/   # 分享设置组件
│   │   └── CommentSection/  # 评论区组件
│   ├── pages/               # 页面组件
│   │   ├── EditorPage.tsx   # 文档编辑页面
│   │   ├── ViewPage.tsx     # 文档查看页面
│   │   └── IndexPage.tsx    # 首页
│   ├── hooks/               # 自定义Hooks
│   ├── services/            # API服务
│   ├── types/               # TypeScript类型定义
│   └── utils/               # 工具函数
├── public/                  # 静态资源
├── vercel.json              # Vercel配置
└── package.json             # 项目依赖
```

## 使用指南

### 创建文档

1. 点击首页的"创建新文档"按钮
2. 在编辑器中编写Markdown内容
3. 在右侧设置分享选项（密码、过期时间、评论权限）
4. 点击"保存并生成分享链接"按钮
5. 复制生成的分享链接，分享给他人

### 查看文档

1. 打开分享链接
2. 如果文档设置了密码，输入密码后访问
3. 阅读文档内容
4. 如果开启了评论，可以在底部留下评论

## 部署到Vercel

1. 登录Vercel账号
2. 点击"New Project"
3. 选择你的GitHub仓库
4. 配置项目设置（默认配置即可）
5. 点击"Deploy"
6. 等待部署完成，获取访问链接

## 部署到腾讯云 EdgeOne Pages

### 方法一：通过控制台部署

1. 登录腾讯云控制台，进入EdgeOne Pages服务
2. 点击"创建项目"
3. 选择"GitHub"或"GitLab"作为代码源，授权访问你的仓库
4. 选择你的星空文档仓库
5. 配置构建设置：
   - **构建命令**: `npm run build`
   - **输出目录**: `dist`
   - **Node.js版本**: 18
6. 配置路由规则：
   - 添加3条路由规则，将所有路径指向`index.html`（支持SPA路由）
7. 点击"部署"，等待部署完成
8. 获取分配的访问域名

### 方法二：通过配置文件部署

1. 确保项目根目录已存在`edgeone-pages.json`配置文件
2. 登录腾讯云控制台，进入EdgeOne Pages服务
3. 点击"创建项目"
4. 选择你的GitHub仓库
5. 系统会自动识别`edgeone-pages.json`配置文件
6. 点击"部署"，等待部署完成
7. 获取访问域名

### 路由配置说明

`edgeone-pages.json`文件中已包含完整的路由配置：
- 首页路径(`/`)指向`index.html`
- 文档查看路径(`/view/:docId`)指向`index.html`
- 编辑器路径(`/editor`)指向`index.html`

这样配置可以确保React Router能够正确处理所有路由，实现单页应用(SPA)的正常运行。

## 配置Supabase

1. 登录Supabase账号
2. 创建新的项目
3. 获取API URL和anon key
4. 在项目中配置Supabase客户端
5. 创建文档和评论表

## 贡献

欢迎提交Issue和Pull Request！

## 许可证

MIT License
