# 📋 发票识别管家 - 财税SaaS智能发票管理小程序

基于 **uni-app + Vue 2 + Vuex** 的智能发票 OCR 识别与费用管理微信小程序，后端对接 **Laravel 8 + MySQL + Redis**，集成 **AI大模型 API** 与 **OCR 识别**能力。

## 🚀 技术栈 (匹配职位要求)

| 层级 | 技术 |
|-------|------|
| **前端框架** | uni-app (微信小程序) + Vue 2.6 + Vuex 3.6 |
| **构建工具** | Vite / @dcloudio/vue-cli-plugin-uni |
| **样式** | SCSS, BEM 命名 |
| **后端对接** | Laravel 8 REST API, Bearer Token 鉴权 |
| **数据库** | MySQL + Redis 缓存 |
| **AI能力** | OCR发票识别、大模型API接入、Prompt工程、发票自动分类 |
| **API层** | 统一请求封装、请求拦截器、错误处理、Token自动刷新 |

## ✨ 核心功能

### 🤖 AI OCR 发票识别
- 拍照/相册上传发票图片
- AI 自动识别：发票号码、代码、金额、日期、销方/购方名称、税号
- 识别结果置信度展示
- 支持增值税专票、普票、电子发票等多种类型
- **AI 自动分类**（餐饮、交通、办公等费用类别）

### 📋 发票管理
- 发票列表（分页加载、下拉刷新）
- 按发票类型/关键词筛选搜索
- 发票详情查看与编辑
- 滑动删除操作

### 📊 费用统计仪表盘
- 月度支出总览（环比趋势）
- 费用分类统计（进度条可视化）
- 月度趋势柱状图
- 日均支出分析

### 👤 用户中心
- 微信授权登录
- 累计数据统计
- 技术架构透明展示

## 📁 项目结构

```
invoice-mini-app/
├── api/                    # API 接口层
│   ├── request.js          # 统一请求封装 (拦截器/Token/错误处理)
│   ├── auth.js             # 登录鉴权接口
│   └── invoice.js          # 发票/OCR/统计接口
├── store/                  # Vuex 状态管理
│   ├── index.js            # Store入口
│   └── modules/
│       ├── user.js         # 用户模块 (登录/Token/用户信息)
│       └── invoice.js      # 发票模块 (列表/OCR/统计)
├── pages/                  # 页面
│   ├── index/index.vue     # 首页 (快捷入口+最近发票)
│   ├── invoice/
│   │   ├── list.vue        # 发票列表 (搜索/筛选/分页)
│   │   ├── detail.vue      # 发票详情
│   │   └── scan.vue        # OCR拍照识别 (核心AI功能)
│   ├── expense/index.vue   # 费用统计仪表盘
│   └── mine/index.vue      # 个人中心
├── components/             # 公共组件
│   ├── InvoiceCard.vue     # 发票卡片
│   └── TabBar.vue          # 自定义底部导航
├── utils/                  # 工具函数
│   ├── validator.js        # 发票号/税号/金额校验
│   └── format.js           # 金额/日期/类型格式化
├── static/icons/           # 图标资源
├── App.vue                 # 应用入口
├── main.js                 # 主入口
├── manifest.json           # uni-app配置
├── pages.json              # 页面路由配置
└── uni.scss                # 全局主题变量
```

## 🔧 快速开始

```bash
# 安装依赖
npm install

# 启动微信小程序开发
npm run dev:mp-weixin

# 或启动 H5 开发
npm run dev:h5

# 构建微信小程序
npm run build:mp-weixin
```

## 🔗 API 接口设计 (Laravel 后端)

```
POST   /api/v1/auth/wechat-login      # 微信登录
POST   /api/v1/auth/refresh-token     # Token刷新
GET    /api/v1/auth/user-info         # 用户信息

GET    /api/v1/invoices               # 发票列表 (分页+筛选)
GET    /api/v1/invoices/:id           # 发票详情
POST   /api/v1/invoices               # 创建发票
PUT    /api/v1/invoices/:id           # 更新发票
DELETE /api/v1/invoices/:id           # 删除发票

POST   /api/v1/ai/ocr-invoice         # OCR发票识别 (multipart)
POST   /api/v1/ai/classify-invoice/:id # AI发票分类

GET    /api/v1/stats/expense          # 费用统计
```

## 🧠 AI 能力说明

1. **OCR识别**：调用云OCR服务（如百度OCR/腾讯OCR）识别发票图片，提取结构化字段
2. **大模型分类**：接入 GPT/Claude API，根据发票内容（销方名称、金额范围）自动归类费用
3. **Prompt工程**：精心设计的 Prompt 模板确保分类准确性和输出格式一致性
4. **置信度评分**：OCR结果附带置信度，低于阈值时提示用户复核

## 💡 项目亮点

- ✅ **真实业务场景**：聚焦财税SaaS领域，解决企业发票管理与报销痛点
- ✅ **AI落地实践**：OCR识别 + 大模型分类，非玩具级Demo
- ✅ **工程化架构**：Vuex模块化管理、API层统一封装、请求拦截器
- ✅ **完整CRUD**：覆盖列表、详情、创建、编辑、删除全流程
- ✅ **数据可视化**：费用统计仪表盘，分类占比与月度趋势
- ✅ **Laravel思维**：API设计遵循RESTful规范，接口路径与Laravel Resource路由一致

## 📝 License

MIT
