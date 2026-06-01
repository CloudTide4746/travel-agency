# 试卷一：React 核心与路由

## 一、选择题（每题 5 分）

**1. React 19 相比 React 18 在 Concurrent 模式上的主要变化是？**

A. 首次引入 fiber 架构
B. useTransition 变为默认行为
C. 新增 use() Hook 用于读取 Promise/Context
D. 废弃了 useEffect

---

**2. 以下哪个不是 React Hooks 的规则？**

A. 只在 React 函数组件中调用
B. 只在顶层调用（不在循环、条件、嵌套函数中）
C. Hook 可以有条件地跳过渲染
D. 自定义 Hook 必须以 use 开头

---

**3. `useMemo` 和 `useCallback` 的区别是？**

A. 前者缓存值，后者缓存函数引用
B. 没有区别
C. 前者用于 class 组件，后者用于函数组件
D. 前者用于异步，后者用于同步

---

**4. React Router v7 中获取当前路由参数的方式是？**

```tsx
// 获取 trips/:id 中的 id
const { id } = useParams(); // A
const params = useRouteParams(); // B
const id = useSearchParams(); // C
const [id] = useState(); // D
```

A. useParams
B. useRouteParams
C. useSearchParams
D. useState

---

**5. React Router v7 的 `layout()` 和 `route()` 的区别是？**

A. `layout()` 不可嵌套，`route()` 可嵌套
B. `layout()` 不渲染 Outlet，`route()` 渲染 Outlet
C. `layout()` 渲染子路由但不渲染自己的 UI，`route()` 既渲染 UI 又渲染子路由
D. 无区别

---

## 二、简答题（每题 10 分）

**6. 解释 React 中的 `useEffect` 清理函数机制。当一个 effect 的依赖变化导致重新运行时，旧 effect 的清理函数会在新 effect 运行前还是运行后执行？**

---

**7. 为什么 `useRef` 的 `current` 属性变更不会触发重新渲染？举一个实际使用场景说明它的用途。**

---

**8. 在 React Router v7 中，`AuthGate` 组件使用 `Navigate` 组件进行重定向。请说明 `Navigate` 相比 `window.location.href` 进行跳转的优势。**

---

## 三、代码题（每题 15 分）

**9. 下面代码的输出顺序是什么？**

```tsx
function App() {
    console.log("1 - render");
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("2 - effect");
        return () => console.log("3 - cleanup");
    }, [count]);

    console.log("4 - after useEffect");

    return (
        <button onClick={() => setCount(c => c + 1)}>
            Count: {count}
        </button>
    );
}
```

初始渲染后点击按钮前的控制台输出顺序？点击后呢？

---

**10. 补全以下 React Router v7 路由配置，使其满足以下要求：**

- `/login` 路由不受 AuthGate 保护
- 所有其他路由都在 `/admin` 布局下，且受 AuthGate 保护
- `/admin` 下有 `/`、`/customers`、`/AItrips` 三个子路由

```tsx
export default [
    // 补全这里
] satisfies RouteConfig;
```