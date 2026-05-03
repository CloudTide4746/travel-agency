# Wanderly 简历描述（技术细节版）

> 项目名称：Wanderly - AI 旅行规划平台
> 技术栈：React Router v7 · TypeScript · Appwrite · TanStack Query · Zustand · Tailwind CSS · AI API Integration

---

## 版本一：完整功能实现后

**Wanderly - AI 旅行规划平台**（个人项目）

基于 React Router v7 构建的全栈旅行规划应用，整合 Appwrite BaaS 后端服务与 LLM 接口，实现从行程生成到预订管理的完整闭环。

**核心技术实现：**

- **AI 行程生成**：通过结构化 Prompt Engineering 向 DMX API 发送包含 JSON Schema 约束的请求，解析 AI 返回的 Markdown 包装 JSON，直接持久化至 Appwrite 数据库，支持目的地/预算/旅行风格等 6 维用户偏好参数
- **全栈数据流**：React Router 7 Loader/Action 模式实现服务端数据预取与表单提交，TanStack Query 提供缓存、乐观更新与后台刷新，Zustand 管理 AI 生成状态等客户端瞬时状态
- **BaaS 架构设计**：使用 Appwrite Account API 实现邮箱密码认证与 Google OAuth 2.0 联邦登录；数据库层面按业务领域划分 Collections（Trips/Users/Bookmarks/Bookings/Reviews），通过 Appwrite 查询构建器实现多条件筛选与分页
- **权限控制**：基于 Appwrite 用户 `label` 字段实现 RBAC，Admin 路由通过 React Router loader 层中间件拦截未授权访问，UI 层面动态渲染权限相关操作按钮
- **评论与评分聚合**：Reviews Collection 写入时触发 Trip.rating / reviewCount 的原子更新，通过 Appwrite 聚合查询计算行程平均分，DetailTrip 页面展示实时评分数据
- **预订状态机**：Bookings Collection 维护 `pending → confirmed → cancelled` 状态流转，支付跳转至 `trip.payment_link`，退款通过 Webhook 或手动触发状态回滚
- **通知持久化**：Notifications Collection 按用户 ID 索引，Sonner Toast 处理实时推送，通知中心页面支持按已读/未读筛选与批量操作

**工程实践：**
- Vite 环境变量分层管理（`VITE_*` 客户端变量），API Key 与后端配置完全与环境隔离
- 统一 ErrorBoundary 与 isRouteErrorResponse 规范化错误处理
- 响应式 UI 基于 Tailwind CSS 约束设计系统，多端布局一致
- CI/CD 部署至 Cloudflare Pages，每次 Push 触发构建与单元测试

---

## 版本二：当前已实现功能（基础版）

**Wanderly - AI 旅行规划平台**（个人项目）

基于 React Router v7 + TypeScript 构建的全栈旅行应用，集成了 Appwrite 后端服务与 AI 接口。

**核心工作：**

- 使用 React Router 7 的 Loader 模式从 Appwrite 数据库预取行程列表，通过 TanStack Query 的 `useQuery` 封装数据请求，提供缓存与自动重新获取
- 接入 DMX API 实现 AI 行程生成：构造包含 Trip Schema 约束的结构化 Prompt，解析返回的 JSON 并直接写入 Appwrite，支持用户自定义目的地/预算/旅行风格/天数/团队类型/兴趣偏好
- 基于 Appwrite Account SDK 实现邮箱密码注册/登录与 Google OAuth 2.0 联邦认证，Session 持久化至 Appwrite Cloud
- Zustand 管理 AI 生成状态等客户端状态，Sonner 提供全局 Toast 通知
- 响应式 UI 基于 Tailwind CSS，包含深浅主题、页面过渡动画、图片轮播等交互细节
