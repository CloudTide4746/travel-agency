# 前端工程师简历 — React Router v7 + shadcn/ui 组件系统

---

## 一、项目概览

**旅行代理商管理平台** — 支持客户管理、AI行程规划、仪表盘统计、订单支付等核心功能。

### 技术栈
| 技术 | 用途 |
|------|------|
| React Router v7 | 文件路由 + 布局路由 |
| React 19 + TypeScript | 框架 + 类型系统 |
| TanStack Query v4 | 数据获取 / 缓存 / 分页 |
| Appwrite | 云后端（认证、数据库、存储） |
| Zustand + persist | 全局状态（认证状态持久化到 localStorage） |
| Tailwind CSS v4 + shadcn/ui | UI样式 + 无障碍组件库 |
| boneyard-js | 骨架屏自动生成 |
| Sonner | 弹窗通知 |

---

## 二、架构设计

### 路由结构
```
root.tsx
  ├── /login  → 公开登录页（无 AuthGate）
  └── AuthGate 包裹 adminLayout
        ├── /           → 仪表盘
        ├── /customers  → 客户管理（分页 + 筛选 + CRUD）
        ├── /AItrips    → AI 行程生成
        ├── /trips/:id → 行程详情
        ├── /payment   → 支付页
        └── /order/:id → 订单页
```

### 认证流程
- `AuthGate` 直接读取 Zustand persisted store 中的登录状态
- **不再每次路由跳转调 API** — 状态已持久化到 localStorage
- 已登录用户访问 `/login` → 直接跳转首页
- 未登录用户访问其他页面 → 跳转登录页

---

## 三、核心组件系统（shadcn/ui）

shadcn/ui 不是 npm 包依赖，而是**复制到项目里的源代码**。底层基于 Radix UI 提供无障碍行为，我们在此基础上加 Tailwind 样式。

### 3.1 Button（CVA 变体管理）
```typescript
const buttonVariants = cva("base-class", {
  variants: {
    variant: { default, destructive, outline, secondary, ghost, link },
    size: { default, sm, lg, icon },
  },
  defaultVariants: { variant: "default", size: "default" },
});
```
**面试点：** 用 class-variance-authority替代复杂条件判断，类型安全 + 自动补全。

### 3.2 cn() 类合并工具
```typescript
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```
**面试点：** `clsx` 处理条件类，`twMerge` 解决 Tailwind 类冲突。例如 `cn("px-4", "px-6")` → `"px-6"`。

### 3.3 复合组件模式
```tsx
<Card>
  <CardHeader>
    <CardTitle>标题</CardTitle>
    <CardDescription>描述</CardDescription>
  </CardHeader>
  <CardContent>内容</CardContent>
  <CardFooter>操作</CardFooter>
</Card>
```
**面试点：** 每个子组件独立，可任意组合，语义化 HTML。

### 3.4 Radix UI 底层
Dialog/Select/DropdownMenu 等组件底层都是 Radix UI：
- WAI-ARIA 合规
- 键盘导航（方向键、Tab、ESC）
- 焦点管理（弹窗打开时焦点锁定）
- Portal 渲染（脱离父级 overflow 裁剪）

---

## 四、数据层架构

### 4.1 React Query + 服务分层
```
组件
  └── useCustomers() [React Query hooks]
        └── CustomerServices.getAll() [Service]
              └── Appwrite SDK [直接调用]
```

### 4.2 筛选架构
- **服务端筛选**：search / country / status → `Query.equal()` / `Query.contains()`
- **客户端筛选**：category（基于 totalSpent / totalBookings 派生）→ `.filter()` in component

### 4.3 分页 + 骨架屏
`isFetching` 只覆盖 HTTP 请求时长，但 React 渲染到 DOM 还需要时间。`isPaginating` 状态用 800ms setTimeout 填补这个间隙，保证骨架屏在整个渲染期间显示。

```typescript
const [isPaginating, setIsPaginating] = useState(false);
useEffect(() => {
  setIsPaginating(true);
  const timer = setTimeout(() => setIsPaginating(false), 800);
  return () => clearTimeout(timer);
}, [page]);
const showSkeleton = isLoading || isFetching || isPaginating;
```

---

## 五、自定义业务组件

### 5.1 DataTable
- 复合组件结构（Table / TableHeader / TableBody / TableRow / TableHead / TableCell）
- 外部排序（父组件控制 state，表格是被动组件）
- 列定义模式（columns 配置与数据分离）
- 渲染属性（`renderCell` 自定义单元格内容）
- 泛型类型安全 `<TData>`

### 5.2 FilterDialog
- 受控弹窗 + 本地筛选状态
- Apply/Cancel 模式（用户确认后才通知父组件）
- SearchFilter / SelectFilter 复合组件
- 重置模式（清空本地状态 + 通知父组件）

### 5.3 StatusBadge
- 语义化命名（`status="active"` 而非 `color="green"`）
- 配置对象驱动（易扩展新状态）
- CustomerCategoryBadge 派生状态（基于 spending 计算客户等级）

### 5.4 StatCard
- 趋势可视化（上升/下降/持平，颜色编码）
- Lucide 图标集成
- 组合 Card 组件

---

## 六、状态管理

### 6.1 Zustand
- **AuthStore**：登录状态，`persist` 存 localStorage（`auth-store`）
- **UIStore**：弹窗开关、操作类型、选中用户等 UI 状态

### 6.2 跨组件状态共享
Zustand `create()` 在模块级别创建单例，不依赖 React Context，跨组件共享状态无需 Provider 嵌套。

---

## 七、面试常见问题

### Q: 为什么选 shadcn/ui 而不是 MUI/Ant Design？
shadcn/ui 不是组件库，是**你拥有的代码**。复制到项目里，完全自定义，无依赖锁定。Tailwind 优先匹配我们的技术栈，底层 Radix UI 保证无障碍。

### Q: CVA 如何工作？
声明式定义变体对象：
```typescript
buttonVariants({ variant: "destructive", size: "sm" })
// → "base bg-red-500 text-white h-8 px-3 text-xs"
```
类型安全，自动补全，所有变体逻辑在一处。

### Q: 复合组件 vs 单一大组件？
单一大组件：所有 props 堆在一起，无法自定义内部内容。
复合组件：每个子组件独立，可任意组合，灵活性高。

### Q:骨架屏闪烁怎么解决？
`isFetching` 只覆盖请求时长，React 渲染到 DOM 还需要时间。`isPaginating` 状态用 setTimeout 延长骨架屏显示时间，直到新数据完全渲染。

### Q: Zustand vs React Context？
Zustand `create()` 在模块级创建单例，跨组件共享无需 Provider 嵌套。React Context 需要 Provider 包裹，且适合树级共享。

### Q: Appwrite 筛选为什么分服务端和客户端？
Appwrite 只支持对存储属性的查询（`Query.equal()`）。category 基于 `totalSpent` / `totalBookings` 派生，无法用 Appwrite 属性表达，所以客户端 `.filter()`。

---

## 八、文件结构

```
app/
├── root.tsx                    # AuthGate + QueryClientProvider
├── routes.ts                   # 路由配置
├── index.d.ts                  # 全局 TypeScript 类型
├── store/
│   ├── AuthStore.ts            # Zustand + persist 认证状态
│   └── UIstore.ts             # UI 状态
├── lib/
│   ├── utils.ts               # cn(), formatDate, parseMarkdown...
│   └── appwrite/
│       ├── client.ts          # Appwrite SDK初始化
│       └── services/
│           ├── AuthServices.ts
│           ├── CustomerServices.ts
│           └── TripServices.ts
├── hooks/
│   └── useCustomers.ts        # React Query hooks
└── components/
    ├── ui/                    # shadcn/ui 基础组件
    │   ├── button.tsx         # CVA 变体 + Slot模式
    │   ├── card.tsx           # 复合组件
    │   ├── badge.tsx
    │   ├── dialog.tsx         # Radix Dialog + Portal
    │   ├── select.tsx         # Radix Select
    │   └── ...
    ├── data-table.tsx         # 可排序表格
    ├── filter-dialog.tsx       # 可复用筛选弹窗
    ├── stat-card.tsx           # 仪表盘统计卡
    └── status-badge.tsx # 语义化状态徽章
```

---

*最后更新: 2026-05-31*