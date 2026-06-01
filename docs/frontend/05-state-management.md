# 状态管理

## 概述

本项目使用两层状态管理：

| 层级 | 工具 | 用途 |
|------|------|------|
| 全局状态 | Zustand | Auth 状态等需要跨组件共享的状态 |
| 服务端状态 | TanStack Query | API 数据获取、缓存、分页 |

## Zustand — AuthStore

```ts
// app/store/AuthStore.ts
type AuthStatus = "loggedIn" | "loggedOut";

interface AuthStore {
    status: AuthStatus;
    setStatus: (status: AuthStatus) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
    status: "loggedOut",
    setStatus: (status) => set({status}),
}));
```

### 使用方式

```tsx
// 同步读取（AuthGate 中使用）
const status = useAuthStore.getState().status;

// Hook 读取
const status = useAuthStore((s) => s.status);

// 更新
const setStatus = useAuthStore((s) => s.setStatus);
setStatus("loggedIn");
```

### 为什么选择 Zustand 而非 React Query

Auth 状态需要从 root 组件（AuthGate）读取，也需要从 dashboard/adminLayout 等子组件读取。Zustand 的 `create()` 在模块顶层执行，是天然的跨组件单例，无需 Context Provider 嵌套。

## TanStack Query — 数据获取

参考 [06-API服务层](06-api-services.md)

## 状态管理模式

### 不好的做法
```tsx
// ❌ prop drilling
<Parent data={data} onUpdate={handleUpdate} />
```

### 好的做法
```tsx
// ✅ 组件内部用 React Query hooks
function CustomersPage() {
    const { data } = useCustomers({ page, pageSize, filters });
}

// ✅ 跨组件共享用 Zustand
function AdminLayout() {
    const status = useAuthStore((s) => s.status);
}
```

## 分页状态与骨架屏的时序

`isFetching` 只覆盖 HTTP 请求时间。请求完成后 React 还需要时间渲染新行到 DOM，这期间会短暂出现旧行消失的空档。

使用 `isPaginating` + 800ms setTimeout 解决：

```
点击下一页 → isPaginating=true → 显示骨架
  → isFetching=true → 骨架保持
  → 数据返回，isFetching=false（React 渲染中）
  → isPaginating=true（定时器运行中）→ 骨架保持
  → 800ms 后定时器触发 → isPaginating=false → 隐藏骨架
```

详见 `app/routes/Customer/customers.tsx` 中的实现。