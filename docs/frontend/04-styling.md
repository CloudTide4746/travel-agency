# 样式方案

## Tailwind CSS v4

全项目使用 Tailwind CSS v4 原子化样式。

### 配置文件

- `tailwind.config.ts` - 内容路径 + 主题扩展
- `app/app.css` - 基础样式 + `@import "tailwindcss"`

### 常用样式模式

```tsx
// 布局
<div className="flex items-center justify-between gap-4" />
<div className="grid grid-cols-1 md:grid-cols-3 gap-6" />
<div className="min-h-screen bg-light-200" />

// 文字
<p className="text-sm text-gray-500 truncate" />
<h1 className="text-2xl font-bold text-dark-100" />

// 间距 & 圆角
<button className="px-4 py-2 rounded-lg border" />
<card className="p-6 rounded-xl shadow-sm" />

// 交互状态
<button className="hover:bg-blue-50 active:scale-95 transition-colors" />
```

## boneyard-js 骨架屏

`app/components/Skeleton.tsx` 封装了 boneyard 组件：

```tsx
<Skeleton
    name="my-component"
    loading={isLoading}
    fixture={<MyComponent />}
    animate="shimmer"
>
    <MyComponent />
</Skeleton>
```

### 使用流程

1. 开发时运行 `npm run dev`
2. 另一个终端运行 `npx boneyard-js build` 捕获骨架
3. HMR 时 boneyard 会自动重新捕获

### 原理

boneyard-plugin 在 Vite 中间件层捕获 headless 浏览器渲染的 DOM，生成静态骨架文件到 `bones/registry.ts`。

## 组件样式实践

- 优先使用 Tailwind 工具类
- 需要复用的复杂样式抽取为 CSS 变量或自定义类
- 避免内联 style（无法响应 dark mode 等）