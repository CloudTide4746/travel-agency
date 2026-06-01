# 路由系统

## 路由配置

路由在 `app/routes.ts` 中集中定义：

```ts
export default [
    route("login", "./routes/login.tsx"),
    layout("./routes/admin/adminLayout.tsx", [
        route("/", "./routes/DashBoard/dashboard.tsx"),
        route("customers", "./routes/Customer/customers.tsx"),
        route("AItrips", "./routes/AIForm/AItrips.tsx"),
        route("trips/:id", "./routes/DetailTrip.tsx"),
        route("payment", "./routes/Payment/PaymentLayout.tsx"),
        route("order/:id", "./routes/Payment/OrderLayout.tsx"),
    ]),
] satisfies RouteConfig;
```

## 路由树

```
root.tsx (AuthGate 包裹所有路由)
  │
  ├── /login              → routes/login.tsx         (无 auth 限制)
  │
  └── adminLayout         → routes/admin/adminLayout.tsx
        │
        ├── /             → routes/DashBoard/dashboard.tsx
        ├── /customers    → routes/Customer/customers.tsx
        ├── /AItrips     → routes/AIForm/AItrips.tsx
        ├── /trips/:id   → routes/DetailTrip.tsx
        ├── /payment     → routes/Payment/PaymentLayout.tsx
        └── /order/:id   → routes/Payment/OrderLayout.tsx
```

## AuthGate 守卫

`root.tsx` 中的 `AuthGate` 组件：

1. 页面加载时调用 `checkStatus()` 检查登录状态
2. 未登录且不在 `/login` 页面 → 重定向到 `/login`
3. 登录状态由 Zustand `AuthStore` 管理

```tsx
function AuthGate({children}) {
    const authStatus = useAuthStore((s) => s.status);

    if (authStatus === "loggedOut" && location.pathname !== "/login") {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
}
```

## 嵌套 Layout

`layout()` 创建嵌套路由，父路由组件使用 `<Outlet />` 渲染子路由。

`adminLayout.tsx` 包含侧边栏 + 头部，Dashboard/Trips/Payment 等子页面在 `<Outlet />` 中渲染。

## 动态路由参数

`trips/:id` 和 `order/:id` 使用动态段，通过 `useParams()` 获取：

```tsx
const { id } = useParams();
```