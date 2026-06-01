# 前端面试准备 - 组件架构文档

本项目组件架构的前端面试准备文档。

## 文件列表

| 文件 |描述 |
|------|------|
| [README.md](./README.md) | shadcn/ui 系统完整概述 |
| [CVA.md](./CVA.md) | class-variance-authority 深度解析 |
| [RADIX.md](./RADIX.md) | Radix UI 原语组件详解 |
| [COMPOUND.md](./COMPOUND.md) | 复合组件模式 |
| [CN.md](./CN.md) | cn() 工具类合并 |
| [CHEATSHEET.md](./CHEATSHEET.md) | 面试快速参考 Q&A |

## 快速开始

1. 先阅读 [CHEATSHEET.md](./CHEATSHEET.md) 获取面试 Q&A
2. 阅读 [README.md](./README.md) 了解架构概览
3. 根据需要深入主题：
   - CVA 变体管理
   - Radix 无障碍模式
   - Compound 组件设计
   - cn() 类工具

## 组件库结构

```
app/components/
├── ui/           # 基础组件
│   ├── button.tsx    # CVA 变体，asChild 模式
│   ├── card.tsx      # 复合组件
│   ├── badge.tsx     # 状态变体
│   ├── dialog.tsx    # Radix Dialog + Portal
│   ├── select.tsx    # Radix Select
│   ├── input.tsx     # 表单输入
│   └── ...
├── data-table.tsx    # 可排序表格
├── stat-card.tsx     # 仪表盘统计
├── status-badge.tsx  # 语义化状态
└── filter-dialog.tsx # 可复用筛选弹窗
```

## 核心库

| 库 | 用途 |
|---------|---------|
| class-variance-authority | 变体管理 |
| @radix-ui/react-* | 无障碍原语组件 |
| clsx + tailwind-merge | 类合并（cn） |
| lucide-react | 图标库 |