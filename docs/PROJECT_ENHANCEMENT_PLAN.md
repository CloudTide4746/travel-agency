# Wanderly 项目功能补全计划

## 一、安全与工程化（必须优先修复）

### 1. API Key 暴露问题

**文件**: `app/lib/ai/modelGenerate.ts`
**问题**: API Key 直接硬编码在代码中
**修复方案**:

```typescript
// .env
VITE_DMX_API_KEY = your_key_here

// modelGenerate.ts
const response = await axios({
    method: "POST",
    url: "https://www.dmxapi.cn/v1/chat/completions",
    headers: {
        "Authorization": `Bearer ${import.meta.env.VITE_DMX_API_KEY}`,
        "Content-Type": "application/json"
    },
    data: {...}
});
```

### 2. 环境变量统一管理

- 创建 `.env.example` 模板（不包含真实值）
- 所有敏感配置（Appwrite endpoint/ID, API keys）走环境变量
- 添加 `VITE_APPWRITE_ENDPOINT`, `VITE_APPWRITE_PROJECT_ID`, `VITE_APPWRITE_DATABASE_ID`

---

## 二、功能缺失清单

### 1. 用户权限管理（RBAC）

**涉及文件**: `app/lib/appwrite/services/UserServices.ts`, `app/routes/admin/*`
**需要实现**:

- 用户角色字段只保留：`role: "user" | "admin"`
- 后台管理系统不是多角色业务系统，不需要 `guide` 等额外角色
- Admin 权限：可以访问看板、对所有旅游行程进行 CRUD、对用户进行 CRUD
- User 权限：只能查看旅游行程和相关展示数据，不能新增、编辑、删除行程或用户
- 路由保护：`admin/*` 路径需要登录态校验；管理员专属页面和操作需要 `admin` 角色验证
- 操作保护：普通用户如果尝试执行管理员操作，需要阻止请求并提示“权限不够”或“无权执行该操作”
- UI 保护：普通用户页面不展示新增、编辑、删除等管理员操作入口；即使通过 URL 或手动触发，也必须在 action/service 层再次校验

### 2. 行程搜索与过滤

**涉及文件**: `app/routes/DashBoard/dashboard.tsx`, `app/routes/Trips.tsx`（需新建）
**需要实现**:

- 多维度筛选：国家/预算/旅行风格/天数/评分
- 搜索框（基于 TripServices.searchTrips）
- 排序：价格/评分/收藏数/创建时间
- 分页：基于 `Query.limit()` + `Query.offset()` 的分页器组件

### 3. 用户收藏/书签系统

**涉及文件**: `app/lib/appwrite/services/BookmarkServices.ts`（需新建）
**需要实现**:

- `bookmarks` 集合：存储 `userId`, `tripId`, `createdAt`
- 收藏/取消收藏 API
- 我的收藏页面 `/user/bookmarks`
- DetailTrip 页面的书签按钮联动（当前是死按钮）

### 4. 用户评论与评分系统

**涉及文件**: `app/lib/appwrite/services/ReviewServices.ts`（需新建）
**需要实现**:

- `reviews` 集合：`userId`, `tripId`, `rating`, `comment`, `createdAt`
- 提交评论 API
- 行程详情页评论列表展示
- 显示平均评分和评论数（更新 Trip 的 `rating` / `reviewCount` 字段）

### 5. 在线预订与支付流程

**涉及文件**: `app/routes/Booking.tsx`（需新建）, `app/lib/appwrite/services/BookingServices.ts`（需新建）
**需要实现**:

- `bookings` 集合：`userId`, `tripId`, `status`, `travelDate`, `participants`, `totalPrice`
- 预订表单：选择日期、人数
- 支付链接跳转（`trip.payment_link`）
- 我的预订页面 `/user/bookings`

### 6. 通知系统增强

**现状**: 仅使用了 Sonner 的基础 toast
**需要实现**:

- 通知持久化（`notifications` 集合）
- 通知中心页面 `/notifications`
- 通知类型：预订确认、行程提醒、评论回复
- 未读计数角标

### 7. 密码重置功能

**涉及文件**: `app/routes/login.tsx`
**需要实现**:

- Appwrite 的 `account.createRecovery()` 邮箱找回
- 重置密码页面 `/reset-password`

---

## 三、代码质量修复

### 1. AItrips.tsx 死代码

**文件**: `app/routes/AIForm/AItrips.tsx:121-123`
**问题**: `useMutation` 在 try 块中调用（Hooks 不能在条件语句/循环中调用）
**修复**: 将 `useMutation` 提到组件顶层，参考:

```typescript
const tripMutation = useMutation({
    mutationFn: (request) => TripGenerator.generateAndSave(request),
    onSuccess: (data) => {
        window.location.href = "/trips/" + data.$id;
        setIsAIGenerated(true);
    }
});
```

### 2. 路由重定向方式

**文件**: `app/routes/login.tsx`
**问题**: 使用 `window.location.href` 做客户端跳转
**修复**: 使用 React Router 的 `useNavigate` + `redirect` 组合

### 3. React Router 7 最佳实践

- 使用 `loader` 函数获取数据（替代 `useEffect + useState`）
- 使用 `action` 函数处理表单提交
- 使用 `<Form>` 组件替代手动的 `onSubmit + preventDefault`
- 统一 ErrorBoundary 处理

---

## 四、Dashboard 静态数据问题

### dashboard.tsx 假数据

**文件**: `app/routes/DashBoard/dashboard.tsx:16-33`
**问题**: `dashboardStats` 是写死的 mock 数据
**修复方案**:

- 方案A：接真实 UserServices 统计接口
- 方案B：如果暂无后端统计接口，删除统计卡片模块，保留推荐的真实 Trip 列表

---

## 五、简历功能对照表

| 功能         | 简历可写的技术角度                                           | 优先级 |
|------------|-----------------------------------------------------|-----|
| RBAC 权限管理  | admin/user 双角色隔离、管理员 CRUD 权限、普通用户只读、无权限操作提示               | 高   |
| AI 行程生成    | LLM prompt engineering、结构化输出（JSON schema）、AI 与数据库联动 | 已完成 |
| 收藏系统       | 多对多关系设计、乐观更新（Optimistic Update）                     | 中   |
| 评论评分       | 聚合计算（平均分）、数据一致性                                     | 中   |
| 预订流程       | 状态机（pending/confirmed/cancelled）、支付集成               | 中   |
| 通知系统       | 实时推送（Sonner）、通知持久化                                  | 低   |
| 多维度搜索      | Appwrite 查询构建器、复合索引                                 | 高   |
| 分页加载       | 游标分页 vs 偏移分页、无限滚动                                   | 中   |
| SSR/Loader | React Router 7 loader、串行/并行数据加载                     | 高   |
| 环境变量管理     | Vite 环境变量、安全配置管理                                    | 高   |

---

## 六、部署相关（提升简历价值）

- 部署到 **Cloudflare Pages**（配合 Appwrite Cloud）
- 添加 **CI/CD**（GitHub Actions）
- 添加 **单元测试**（Vitest + React Testing Library）
- 添加 **E2E 测试**（Playwright）
