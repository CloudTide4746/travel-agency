# CVA (class-variance-authority) 深度解析

## 什么是 CVA？

CVA 是一个用 TypeScript 管理组件变体的库。与其编写复杂的条件类逻辑，不如声明式地定义变体。

## 基础语法

```typescript
import { cva } from "class-variance-authority";

const buttonVariants = cva("base-class", {
  variants: {
    variant: {
      primary: "bg-blue-500 text-white",
      secondary: "bg-gray-200 text-gray-900",
    },
    size: {
      sm: "px-3 py-1 text-sm",
      lg: "px-6 py-3 text-lg",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});
```

## 用法

```typescript
// 返回: "base-class bg-blue-500 text-white px-3 py-1 text-sm"
buttonVariants({ variant: "primary", size: "sm" });

// 使用默认值: "base-class bg-blue-500 text-white px-4 py-2 text-base"
buttonVariants({});
```

## 核心概念

### 1. 基础类
`cva()` 的第一个参数始终是基础类 — 应用于所有实例。

### 2. 变体
每个变体是一组命名的类。每个变体只能有一个值处于活动状态。

### 3. 默认变体
未指定时使用的值。使 props 成为可选的。

### 4. 复合变体
处理特殊组合：

```typescript
const buttonVariants = cva("base", {
  variants: {
    variant: { primary: "bg-blue-500", outline: "border-2" },
    size: { sm: "text-sm", lg: "text-lg" },
  },
  compoundVariants: [
    // 当 variant="primary" AND size="lg" 时应用
    { variant: "primary", size: "lg", class: "font-bold" }
  ],
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});
```

## 在我们的项目中

**Button 组件:**
```typescript
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors...",
  {
    variants: {
      variant: {
        default: "bg-primary-100 text-white shadow hover:bg-primary-500",
        destructive: "bg-red-500 text-white shadow-sm...",
        outline: "border border-gray-200 bg-white shadow-sm...",
        secondary: "bg-light-300 text-dark-100 shadow-sm...",
        ghost: "hover:bg-light-200",
        link: "text-primary-100 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);
```

## 为什么用 CVA 而不是手动条件判断？

**用 CVA 之前:**
```typescript
const getButtonClass = (variant, size, className) => {
  let classes = "inline-flex items-center justify-center rounded-md text-sm font-medium";

  if (variant === "default") classes += " bg-primary-100 text-white";
  else if (variant === "destructive") classes += " bg-red-500 text-white";
  // ... 更多变体

  if (size === "sm") classes += " h-8 px-3 text-xs";
  else if (size === "lg") classes += " h-10 px-8";
  // ... 更多尺寸

  return classes;
};
```

**用 CVA 之后:**
```typescript
buttonVariants({ variant, size })
```

## 面试要点

1. **类型安全:** TypeScript 自动补全显示有效变体
2. **可维护性:** 所有变体在一处，易于添加新变体
3. **性能:** 无运行时条件评估类名
4. **组合:** 可与其他类工具组合（cn）

## 常见错误

### 1. 忘记默认变体
```typescript
// 没有 defaultVariants - size 是必需的
buttonVariants({ variant: "primary" }); // 如果 size 不是可选的会报错

// 有 defaultVariants - size 是可选的
buttonVariants({ variant: "primary" }); // 使用默认 size
```

### 2. 冲突的类
CVA 不会阻止冲突的类（例如，两个不同的 `padding` 值）。使用 `twMerge` 处理冲突。

### 3. compoundVariants 类型错误
必须匹配确切的变体类型：
```typescript
// 正确
{ variant: "primary", size: "lg", class: "font-bold" }

// 错误 -不会匹配
{ variant: "primary", size: "md", class: "font-bold" }
```