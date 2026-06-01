# cn() 工具函数 - 类合并模式

## 用途

`cn()`（class names）是一个组合以下内容的工具：
1. `clsx` - 条件类名
2. `tailwind-merge` - Tailwind 类去重

## 实现

```typescript
// app/lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

## 工作原理

### clsx - 条件类

```typescript
import { clsx } from "clsx";

//接受字符串、对象、数组、嵌套数组
clsx("foo", "bar")                    // "foo bar"
clsx("foo", condition && "bar")       // "foo bar" 或 "foo"
clsx("foo", { bar: true })            // "foo bar"
clsx(["foo", ["bar", "baz"]])         // "foo bar baz"
```

### tailwind-merge - 去重

```typescript
import { twMerge } from "tailwind-merge";

// 处理 Tailwind 冲突
twMerge("px-2 px-4")        // "px-4"（后者胜出）
twMerge("bg-red-500 bg-blue-500")  // "bg-blue-500"
twMerge("text-lg text-sm")  // "text-sm"
```

## 为什么两者都要用？

```typescript
// 不用 twMerge - 冲突不会解决
className={cn(
  "px-4 py-2 bg-white",     // 基础样式
  isActive && "bg-blue-500"  // 条件
)}
// 如果 isActive，你会得到: "px-4 py-2 bg-white bg-blue-500"
// Tailwind 会合并，但去重更干净
```

```typescript
// 用 twMerge - 去重后解决
className={cn(
  "bg-white px-4 py-2",
  "bg-blue-500"  // 覆盖 bg-white
)}
// 结果: "bg-blue-500 px-4 py-2" - 干净！
```

## 常见模式

### 1. 简单条件

```typescript
const isActive = true;

cn("base-class", isActive && "active-class")
// true -> "base-class active-class"
// false -> "base-class"
```

### 2. 多条件

```typescript
cn(
  "base",
  isPrimary && "bg-blue-500",
  isLarge && "text-lg",
  isDisabled && "opacity-50"
)
```

### 3. 对象条件

```typescript
cn("base", {
  "active-class": isActive,
  "disabled-class": isDisabled,
})
```

### 4. 与 Tailwind 合并

```typescript
const classes = cn(
  "px-4 py-2 rounded",  // 基础
  className             // 用户的覆盖
);
```

## 在我们的组件中

### Button
```typescript
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(
          buttonVariants({ variant, size }),  // 变体类
          className  // 用户的覆盖
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
```

### Card
```typescript
<div
  className={cn(
    "rounded-xl border bg-white shadow-sm",  // 基础样式
    className  // 覆盖
  )}
  {...props}
/>
```

## 面试要点

### Q: 为什么不直接用模板字符串？

```typescript
// 模板字符串方式
className={`base ${isActive ? "active" : ""} ${className}`}

// 问题：
// - 难以阅读
// - 容易忘记空格
// - 无冲突解决
// - 嵌套条件变得混乱
```

```typescript
// cn() 方式
className={cn("base", isActive && "active", className)}

// 干净、可读、处理冲突
```

### Q: 性能影响是什么？

很小 — 只是函数组合：
1. `clsx` 将输入展平为单个字符串
2. `twMerge` 按类名分割和去重
3. 返回最终字符串

### Q: 它能处理所有 Tailwind 类吗？

可以，`twMerge` 专门为 Tailwind 的类命名约定构建：
- 通过前缀检测类类型（颜色、间距等）
- 解决同类中的冲突
- 保留不冲突的类

## 边缘情况

### 同前缀的自定义类

```typescript
cn("text-red-500", "text-blue-500")  // "text-blue-500"
cn("px-2 px-4 py-2 px-3")             // "py-2 px-3"
```

### 复杂冲突

```typescript
cn(
  "bg-gradient-to-r from-blue-500 to-purple-500",
  "bg-red-500"  // 同类别中只有最后一个类胜出
)
// 结果: "bg-red-500"（渐变丢失 - 可能需要单独的类）
```

### 非 Tailwind 类

```typescript
cn("custom-class", "another-class")  // 按原样保留
```

## 最佳实践

1. **始终使用 `cn()`** — 一致性
2. **不要用字符串拼接** — 难以维护
3. **传递 className prop** — 允许用户覆盖
4. **保持变体类在一起** — 更好的可读性