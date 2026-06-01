# 复合组件模式

## 概念

复合组件是一种模式，多个相关组件协同工作形成完整的 UI 元素。每个子组件负责整体的一部分。

## 为什么使用复合组件？

### 1. 灵活性
你可以使用任意组合的子组件：

```tsx
// 完整卡片带头部、内容、页脚
<Card>
  <CardHeader><CardTitle>标题</CardTitle></CardHeader>
  <CardContent>内容</CardContent>
  <CardFooter>页脚</CardFooter>
</Card>

// 仅内容（最简单）
<Card><CardContent>内容</CardContent></Card>
```

### 2. 一致性
所有卡片遵循相同的结构，但你选择需要什么。

### 3. 语义化 HTML
每个部分使用适当的 HTML 元素：
- `CardHeader` 使用 `<div>` 或 `<header>`
- `CardTitle` 使用 `<h3>`
- `CardContent` 使用 `<div>`

## 实现模式

### 模式1: 独立组件（本项目使用）

```typescript
// card.tsx
const Card = React.forwardRef<HTMLDivElement, CardProps>(...);
const CardHeader = React.forwardRef<HTMLDivElement, ...>(...);
const CardTitle = React.forwardRef<HTMLDivElement, ...>(...);
const CardDescription = React.forwardRef<HTMLDivElement, ...>(...);
const CardContent = React.forwardRef<HTMLDivElement, ...>(...);
const CardFooter = React.forwardRef<HTMLDivElement, ...>(...);

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
```

用法：
```tsx
<Card>
  <CardHeader>
    <CardTitle>你好</CardTitle>
    <CardDescription>描述</CardDescription>
  </CardHeader>
  <CardContent>内容</CardContent>
  <CardFooter>页脚</CardFooter>
</Card>
```

### 模式 2: 带 Context 的复合组件

```typescript
// 使用 context，父组件可以向子组件传递数据
const CardContext = React.createContext<CardContextValue>();

const Card = ({ children, ...props }) => {
  return (
    <CardContext.Provider value={props}>
      <div className="card">{children}</div>
    </CardContext.Provider>
  );
};

const CardHeader = ({ children }) => {
  const ctx = useContext(CardContext);
  return <div className="card-header">{children}</div>;
};

// 用法看起来相同
<Card variant="outlined">
  <CardHeader>...</CardHeader>
</Card>
```

## 实际示例：我们的 DataTable

```typescript
// 组件
<Table>
  <TableHeader>
    <TableRow>
      <TableHead>姓名</TableHead>
      <TableHead>状态</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>张三</TableCell>
      <TableCell>活跃</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## 面试要点

### Q: 为什么不直接用一个大的组件？

**单一组件问题:**
```typescript
// 不灵活
<Card title="..." description="..." content="..." footer="..." />

// 无法添加自定义内容
<Card content={<MyCustomComponent />} />  // 有限制
```

**复合优势:**
```typescript
// 完全灵活
<Card>
  <CardHeader>
    <CardTitle><Icon /> 标题</CardTitle>  // 可自定义
  </CardHeader>
  <CardContent>
    <CustomLayout />  // 任意内容
  </CardContent>
</Card>
```

### Q: Card 组件如何知道 CardHeader 的存在？

它不知道！它们是松耦合的：
- `Card` 只是提供容器样式
- `CardHeader` 等是独立的
- React 在 JSX 树中处理组合

### Q: 何时使用复合组件 vs context？

| 场景 | 方式 |
|----------|----------|
| 静态结构 | 独立组件 |
| 需要共享状态 | Context |
| 复杂协调 | Context |

我们的 Card 是静态的 — 不需要共享状态。
我们的 Select 需要共享状态（选中值）— 在 Radix 内部使用 context。

## CSS 架构

在 Tailwind 中，复合组件自然运作：

```tsx
<Card className="rounded-xl border bg-white shadow-sm">
  <CardHeader className="p-6">
    <CardTitle className="text-lg font-semibold">标题</CardTitle>
  </CardHeader>
  <CardContent className="p-6 pt-0">内容</CardContent>
</Card>
```

每个组件只需自己的类。没有跨组件依赖。