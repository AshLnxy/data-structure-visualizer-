# 数据结构与算法可视化平台

交互式学习数据结构的 Web 应用，通过 Canvas 动画 + 逐行代码高亮，直观展示 7 种核心数据结构的内部工作原理。

## 功能特性

- **代码动画同步** — 每行代码执行时，Canvas 实时动画展示对应数据变化
- **完全可控** — 支持播放、暂停、单步前进/后退、速度调节
- **7 种数据结构**：顺序表、链表、循环链表、双向链表、栈、队列、递归
- **变量监控** — 实时显示当前步骤的变量状态

## 技术栈

React 19 + TypeScript + Vite + Canvas + Zustand + Tailwind CSS + shadcn/ui

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

浏览器访问 `http://localhost:3000`，无需任何配置即可使用所有动画演示功能。

## 可选的后端功能

核心动画演示**不依赖后端**，开箱即用。以下功能需要额外配置：

| 功能 | 依赖 |
|------|------|
| 用户登录 | Kimi OAuth 凭证 |
| 学习进度追踪 | MySQL 数据库 |
| 管理后台 | 管理员账号 |

如需使用后端功能，复制 `.env.example` 为 `.env` 并填入配置：

```bash
cp .env.example .env
```

然后配置 MySQL：

```bash
npm run db:push
```

## 可用页面

| 路径 | 页面 | 说明 |
|------|------|------|
| `/` | 首页 | 主题卡片选择 |
| `/visualizer/:topic` | 动画演示 | 核心功能，无需登录 |
| `/login` | 登录 | Kimi OAuth 登录 |
| `/dashboard` | 学习进度 | 需要登录 |
| `/admin` | 管理后台 | 需要管理员权限 |

可选 topic 参数：`array`、`linkedlist`、`circular`、`doubly`、`stack`、`queue`、`recursion`

## 项目结构

```
├── src/
│   ├── pages/           # 页面组件
│   ├── components/      # UI 组件
│   ├── visualizers/     # Canvas 动画引擎（BaseVisualizer + 7 个实现）
│   ├── stores/          # Zustand 状态管理
│   └── hooks/           # React Hooks
├── api/                 # Hono + tRPC 后端
├── db/                  # Drizzle ORM + MySQL Schema
└── contracts/           # 前后端共享类型
```
