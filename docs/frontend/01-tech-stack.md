# 技术栈

## 核心技术

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 19 | UI 框架 |
| React Router | v7 | 文件路由 + 嵌套布局 |
| TypeScript | - | 类型安全 |
| TanStack Query | v4 | 数据获取 / 缓存 |
| Appwrite | - | 后端服务 (认证/数据库/存储) |
| Zustand | - | 轻量级全局状态 |
| Tailwind CSS | v4 | 原子化 CSS |
| boneyard-js | - | Skeleton 骨架屏 |
| Sonner | - | Toast 通知 |

## 依赖版本

```json
{
  "dependencies": {
    "react": "^19",
    "react-router": "^7",
    "@react-router/dev": "^7",
    "@tanstack/react-query": "^4",
    "appwrite": "^16",
    "zustand": "^5",
    "sonner": "^1",
    "lucide-react": "^0.400"
  },
  "devDependencies": {
    "tailwindcss": "^4",
    "typescript": "^5",
    "vite": "^6",
    "boneyard-js": "^1"
  }
}
```

## 技术选型理由

### React Router v7
- 文件路由 + 嵌套 layout 自动推导
- loader/action 数据流替代 useEffect + prop drilling
- 错误边界内置支持

### TanStack Query
- 自动缓存 + 背景刷新
- 分页/无限滚动内置支持
- queryKey 作为缓存 key，filters 变化自动重新获取

### boneyard-js
- 通过 headless 浏览器捕获真实 UI 布局生成骨架
- UI 改动后骨架自动匹配真实布局
- 相比手动 shimmer placeholder 更稳定

### Zustand
- 模块级单例，跨组件共享状态无需 Provider 嵌套
- 适合 auth 状态这种需要从 root 读取的场景