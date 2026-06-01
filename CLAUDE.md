#旅行社项目 — 项目文档

## 技术栈
- **React Router v7**（通过 `app/routes.ts` 实现文件路由）
- **React 19** + **TypeScript**
- **TanStack Query v4** — 数据获取 / 缓存
- **Appwrite**（云后端：认证、数据库、存储）
- **Zustand** — 轻量级全局状态
- **Tailwind CSS v4** + **boneyard-js** — UI + 骨架屏加载
- **Sonner** — 弹窗通知

## 架构

### 路由
```
root.tsx (AuthGate 包裹所有路由)
  ├── /login  → routes/login.tsx  (公开，无需认证)
  └── layout routes/admin/adminLayout.tsx
        ├── /           → dashboard.tsx
        ├── /customers  → routes/Customer/customers.tsx
        ├── /AItrips    → routes/AIForm/AItrips.tsx
        ├── /trips/:id  → routes/DetailTrip.tsx
        ├── /payment    → routes/Payment/PaymentLayout.tsx
        └── /order/:id  → routes/Payment/OrderLayout.tsx
```

### 认证守卫
`root.tsx` 中的 `AuthGate` 在挂载时调用 `checkStatus()`。如果状态为 `loggedOut`，则重定向到 `/login`。登录页面设置 `useAuthStore.setStatus("loggedIn")` 并导航到 `/`。

### 数据流
- Services（`app/lib/appwrite/services/`）直接调用 Appwrite SDK
- React Query hooks（`app/hooks/`）封装 services，管理缓存
- 组件消费 hooks — 无需通过 props 传递数据

---

## 关键决策

### 为什么用 Zustand 而不是 React Query 来管理 auth store
认证状态需要从任何地方读取（root guard、dashboard、adminLayout）。Zustand 的 `create` 在上下文之外创建，使其成为模块级单例 — 非常适合跨组件共享认证状态，无需嵌套 provider。

### 为什么用 boneyard 骨架屏而不是手动 shimmer
boneyard 通过无头浏览器捕获真实 UI 布局。当真实行变化时，骨架会自动缩放匹配。手动 shimmer 占位符在设计变更时会与实际布局产生偏差。`vite.config.ts` 中的 `boneyardPlugin` 会在 HMR 时自动重新捕获。

### 筛选架构
- **Appwrite 级别筛选**（search/country/status）：传递给 `CustomerServices.getAll()` → `Query.equal()` / `Query.contains()` → 服务端
- **仅客户端筛选**（category）：基于 `totalSpent` / `totalBookings` 派生 — 无法用 Appwrite 属性查询表达 →组件内 `.filter()`

### isPaginating 骨架屏模式
React Query 的 `isFetching` 只覆盖 HTTP 请求时长。当它变为 `false` 后，React 仍需要时间将新行渲染到 DOM — 导致旧行消失时出现短暂闪烁。带有 800ms `setTimeout` 的 `isPaginating` 状态弥合了这个间隙：
```
点击下一页 → isPaginating=true → 显示骨架
  → isFetching=true  → 显示骨架
  →响应到达，isFetching=false（React 渲染中）
  → isPaginating=true（计时器运行中）→ 骨架仍然显示 ✅
  → 渲染稳定后计时器触发 → isPaginating=false → 隐藏骨架
```

---

## 文件地图

### app/
| 文件 | 用途 |
|------|------|
| `root.tsx` | AuthGate + QueryClientProvider |
| `routes.ts` | 路由配置 |
| `index.d.ts` | 全局 TypeScript 接口（Trip、Customer、User 等） |
| `store/AuthStore.ts` | Zustand store：`status: "loggedIn" \| "loggedOut"` |
| `hooks/useCustomers.ts` | React Query hooks：useCustomers / useCreateCustomer / useUpdateCustomer / useDeleteCustomer |
| `bones/registry.ts` | boneyard 自动生成 — 请勿手动编辑 |

### app/lib/appwrite/
| 文件 | 用途 |
|------|------|
| `client.ts` | Appwrite Client + account/database/storage 导出 |
| `services/AuthServices.ts` | accountLogin、accountRegister、accountLogout、checkStatus |
| `services/CustomerServices.ts` | CRUD + 筛选支持（CustomerFilters 接口） |
| `services/TripServices.ts` | Trip CRUD |

### app/components/
| 文件 | 用途 |
|------|------|
| `NavItems.tsx` | 侧边栏导航链接，由 `sidebarItems` 常量驱动 |
| `LoginBanner.tsx` | （遗留 — 认证已移至 root，不再使用） |
| `Header.tsx` | 页面标题 + 描述头部 |
| `LoginBanner.tsx` | 旧的行内登录表单 — 正在逐步淘汰 |

### app/routes/Customer/
| 文件 | 用途 |
|------|------|
| `customers.tsx` | 客户列表，包含服务端筛选 + 客户端 category 筛选 + 分页 + 骨架屏 |
| `CustomerModal.tsx` | 添加/编辑客户弹窗 |

---

## 重要模式

### 添加新的 service + hook
1. 在 `app/lib/appwrite/services/` 添加 service
2. 在 `app/hooks/useXxx.ts` 用 React Query hooks 封装
3. 在 mutations 中使用 `qc.invalidateQueries({ queryKey: ["xxx"] })` 使缓存失效
4. 添加到组件 — 通过 service 参数筛选，绝不在 `useEffect` 中筛选

### React Query queryKey 包含筛选条件
```ts
// 筛选条件是 queryKey 的一部分，因此改变筛选条件 = 新的请求
queryKey: ["customers", { page, pageSize, filters }]
```

### boneyard 骨架屏用法
```tsx
<Skeleton name="my-component" loading={isLoading} fixture={<MyComponent />} animate="shimmer">
    <MyComponent />
</Skeleton>
```
UI 变更后运行 `npx boneyard-js build` 重新捕获骨架。

### 认证状态
- `useAuthStore.getState().status` —任意位置的同步读取
- `useAuthStore((s) => s.status)` — 基于 hook 的选择器
- 切勿手动存储认证 token — Appwrite SDK 处理会话 cookie
- `checkStatus()` 调用 Appwrite 的 `account.get()` — 无需 token

---

## TODO / 已知问题
- [ ] boneyard bones 尚未捕获 — 需要在开发服务器运行时运行 `npx boneyard-js build`
- [ ] 登录后登录页面重定向到 `/` — 确认 dashboard 不会错误地重新触发认证检查
- [ ] customers 查询的 `refetchInterval: 1000` 仅用于开发 — 生产前需增加