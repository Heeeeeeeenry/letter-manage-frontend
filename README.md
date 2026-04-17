# 民意质感系统 - 前端项目

基于原生 JavaScript + ES6 Modules 的前端项目，适配 Go + Gin 后端 API。

## 技术栈

- **原生 JavaScript** (ES6+)
- **ES6 Modules** 模块化
- **Fetch API** 网络请求
- **CSS3** 样式
- **LocalStorage** 本地存储

## 项目结构

```
letter-manage-frontend/
├── css/
│   ├── common/          # 公共样式
│   │   └── base.css     # 基础样式、组件样式
│   ├── login/           # 登录页样式
│   │   └── login.css
│   └── workplace/       # 工作台样式
│       └── workplace.css
├── js/
│   ├── api/             # API 接口层
│   │   ├── config.js    # 请求配置
│   │   ├── auth.js      # 认证接口
│   │   ├── letters.js   # 信件接口
│   │   ├── departments.js # 单位接口
│   │   ├── categories.js  # 分类接口
│   │   ├── dashboard.js   # 仪表盘接口
│   │   └── index.js       # API 导出
│   ├── utils/           # 工具函数
│   │   ├── storage.js   # 本地存储
│   │   ├── format.js    # 格式化工具
│   │   └── validator.js # 表单验证
│   ├── components/      # 公共组件
│   └── pages/           # 页面逻辑
│       ├── login/       # 登录页
│       │   └── login.js
│       └── workplace/   # 工作台
│           ├── workplace.js
│           └── pages/   # 子页面
│               ├── home.js
│               ├── letters.js
│               ├── dispatch.js
│               ├── handle.js
│               ├── review.js
│               ├── categories.js
│               └── departments.js
├── pages/               # HTML 页面
│   ├── login.html
│   └── workplace.html
├── assets/              # 静态资源
│   ├── images/
│   └── fonts/
└── README.md
```

## 后端 API 适配

前端完全适配后端 RESTful API：

| 功能模块 | API 路径 | 前端文件 |
|---------|---------|---------|
| 登录认证 | `/api/v1/auth/*` | `js/api/auth.js` |
| 信件管理 | `/api/v1/letters/*` | `js/api/letters.js` |
| 单位管理 | `/api/v1/departments/*` | `js/api/departments.js` |
| 分类管理 | `/api/v1/categories/*` | `js/api/categories.js` |
| 工作台 | `/api/v1/dashboard/*` | `js/api/dashboard.js` |

## 快速开始

### 1. 配置后端地址

编辑 `js/api/config.js`：

```javascript
const API_CONFIG = {
    BASE_URL: 'http://localhost:8080/api/v1',  // 修改为你的后端地址
    TIMEOUT: 30000,
    // ...
};
```

### 2. 启动项目

由于使用了 ES6 Modules，需要通过服务器访问：

**方式一：使用 VS Code Live Server 插件**

**方式二：使用 Python 简单服务器**
```bash
cd /Users/v_liheng02/work/test_code/for_test/letter-manage-frontend
python3 -m http.server 3000
```

**方式三：使用 Node.js http-server**
```bash
npx http-server -p 3000
```

### 3. 访问页面

- 登录页: http://localhost:3000/pages/login.html
- 工作台: http://localhost:3000/pages/workplace.html

## 功能模块

### 登录模块
- 警号密码登录
- JWT Token 存储
- 登录状态保持

### 工作台模块
- **首页**: 统计数据展示、快捷入口
- **下发工作台**: 待下发信件列表、下发操作
- **处理工作台**: 待处理信件列表、处理操作、延期申请
- **核查工作台**: 待审核信件列表、审核通过/退回

### 信件管理
- 信件列表（搜索、筛选、分页）
- 信件详情查看
- 新建/编辑/删除信件
- 下发/处理/审核/退回/延期/标记无效

### 分类管理
- 三级分类体系
- 分类 CRUD

### 单位管理
- 单位层级管理
- 下发权限配置

## 与原项目的对比

| 对比项 | 原项目 (Django Templates) | 新项目 (ES6 Modules) |
|--------|--------------------------|---------------------|
| 架构 | 服务端渲染 | 前后端分离 |
| 模板引擎 | Django Templates | 原生 JS 动态渲染 |
| 样式 | 原 CSS 文件 | 模块化 CSS |
| 交互 | jQuery | 原生 Fetch + ES6 |
| API | Django Views | RESTful API |
| 状态管理 | Session | JWT + LocalStorage |

## 浏览器兼容性

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## 开发计划

- [x] 基础架构搭建
- [x] API 接口层
- [x] 登录页面
- [x] 工作台框架
- [x] 首页/仪表盘
- [x] 信件列表
- [x] 下发/处理/审核工作台
- [ ] 信件详情页
- [ ] 信件编辑/创建
- [ ] 文件上传
- [ ] 分类管理完整功能
- [ ] 单位管理完整功能
- [ ] 数据统计图表
- [ ] 消息通知

## 注意事项

1. 必须使用 HTTP 服务器访问，不能直接用 file:// 协议打开（ES6 Modules 限制）
2. 确保后端服务已启动并配置正确的 CORS
3. 首次登录使用后端初始化的用户数据
