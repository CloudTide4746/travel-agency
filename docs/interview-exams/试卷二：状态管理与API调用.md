# 试卷二：状态管理与 API 调用

## 一、选择题（每题 5 分）

**1. 下面哪种场景最适合使用 Zustand 而不是 Context？**

A. 主题切换（light/dark mode）
B. 跨多个无嵌套关系的组件共享状态
C. 表单状态管理
D. 动画状态管理

---

**2. TanStack Query 的 `queryKey` 的主要作用是？**

A. 唯一标识一个查询，用于缓存和失效
B. 作为 API 请求的 query string 参数
C. 生成唯一 DOM key
D. 路由导航时的 key

---

**3. 在 TanStack Query 中，当 `queryKey` 变化时会发生什么？**

A. 什么都不做
B. 使用缓存数据，不会重新请求
C. 触发新的请求（因为 queryKey 变了，React Query 认为是新查询）
D. 报错

---

**4. Appwrite 的 `Query.equal()` 和 `Query.contains()` 的区别是？**

A. equal 精确匹配，contains 模糊匹配
B. equal 用于数字，contains 用于字符串
C. 无区别
D. contain 用于数组，equal 用于标量

---

**5. 以下哪个是 boneyard-js 相比手动 shimmer placeholder 的优势？**

A. 性能更好
B. 当真实 UI 改动时，骨架会自动匹配（不需要手动更新 placeholder）
C. 可以捕获用户交互
D. 支持服务端渲染

---

## 二、简答题（每题 10 分）

**6. 解释为什么 auth 状态管理选择 Zustand 而不是 TanStack Query。Auth 状态需要同步读取，而 TanStack Query 是异步的，具体如何体现这一区别？**

---

**7. 描述 React Query 中 `isFetching` 和 `isPaginating` 的区别。为什么 `isFetching=false` 之后还需要 `isPaginating` 状态来控制骨架屏显示？**

---

**8. Appwrite 的 filters 为什么分为"服务端筛选"和"客户端筛选"？哪类筛选必须放在客户端？**

---

## 三、代码题（每题 15 分）

**9. 补全以下 useCustomers Hook，支持分页和筛选，并确保 filters 变化时自动重新请求数据：**

```tsx
export function useCustomers({
    page,
    pageSize,
    filters
}: {
    page: number;
    pageSize: number;
    filters: CustomerFilters;
}) {
    return useQuery({
        // 补全这里
    });
}
```

---

**10. 以下是骨架屏时序问题。请说明为什么需要 `isPaginating` + 800ms setTimeout 的模式，并写出简化实现：**

```
点击下一页 → isPaginating=true → 骨架显示
  → isFetching=true  → 骨架保持
  → 数据返回，isFetching=false（React 正在渲染新行）
  → isPaginating=true（800ms 定时器运行）→ 骨架仍显示
  → 800ms 后定时器触发 → isPaginating=false → 隐藏骨架
```

如果没有 `isPaginating` 这层状态，直接用 `isFetching` 控制骨架显示，会出现什么问题？