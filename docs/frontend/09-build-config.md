# 构建配置

## Vite

```ts
// vite.config.ts
import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import tailwindcss from "tailwindcss";
import boneyard from "boneyard-js/vite";

export default defineConfig({
    plugins: [
        reactRouter(),
        tailwindcss(),
        boneyard(),
    ],
});
```

## React Router

`reactRouter()` 插件负责：
- 文件路由自动生成
- 路由类型生成（`app/+types/`）
- HMR 支持

## Tailwind CSS v4

v4 版本使用 `@import` 替代传统 `@tailwind` 指令：

```css
/* app/app.css */
@import "tailwindcss";

@theme {
    --color-light-200: #f5f5f5;
    --color-dark-100: #1a1a1a;
}
```

## boneyard-js

骨架屏插件，在开发时自动捕获 DOM 布局：

```ts
// vite.config.ts
import boneyard from "boneyard-js/vite";

export default defineConfig({
    plugins: [boneyard()],
});
```

### 骨骼文件

捕获的骨骼定义在 `app/bones/registry.ts`（自动生成，勿手动编辑）。

### 重建骨骼

```bash
# 终端 1
npm run dev

# 终端 2
npx boneyard-js build
```

## TypeScript

```json
{
    "compilerOptions": {
        "target": "ES2020",
        "module": "ESNext",
        "moduleResolution": "bundler",
        "jsx": "react-jsx",
        "strict": true,
        "skipLibCheck": true,
        "baseUrl": ".",
        "paths": {
            "~/*": ["./app/*"]
        }
    },
    "include": ["app/**/*", "vite.config.ts"]
}
```

## 环境变量

`.env.local`:

```env
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your-project-id
```

Appwrite 相关密钥使用 `VITE_` 前缀，确保暴露给客户端。

## 开发 / 构建脚本

```json
{
    "scripts": {
        "dev": "react-router dev",
        "build": "react-router build",
        "preview": "react-router preview",
        "typecheck": "react-router typegen && tsc"
    }
}
```