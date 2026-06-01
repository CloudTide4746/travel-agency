# 前端面试速查表 - 组件架构

讨论我们 shadcn/ui 组件系统的快速参考。

## 组件库概览

```
app/components/
├── ui/           # 基础组件（shadcn 风格）
│   ├── button.tsx
│   ├── card.tsx
│   ├── badge.tsx
│   ├── dialog.tsx
│   ├── input.tsx
│   ├── select.tsx
│   └── ...
├── data-table.tsx    # 自定义：带排序的 DataTable
├── stat-card.tsx     # 自定义：仪表盘统计
├── status-badge.tsx  # 自定义：语义化状态
└── filter-dialog.tsx # 自定义：筛选弹窗
```

## 核心库

| 库 | 用途 |
|---------|---------|
| `class-variance-authority` | 组件变体管理 |
| `@radix-ui/react-*` | 无障碍无样式原语组件 |
| `clsx` + `tailwind-merge` | 条件类合并 |

---

## Q: 为什么选择 shadcn/ui 而不是 MUI/Ant Design？

**回答:**
> "shadcn/ui 不是组件库 — 它是你复制到项目中的代码。与 MUI/Ant Design 这种外部依赖不同，shadcn给你完全的所有权和自定义能力。它是 Tailwind 优先的，匹配我们的配置，底层使用 Radix UI 实现无障碍。如果库消失了，你的代码仍然能用。"

---

## Q: class-variance-authority 是如何工作的？

**回答:**
> "CVA 让你声明式地定义变体，而不是编写复杂的条件逻辑。你定义基础类和变体对象：

```typescript
const buttonVariants = cva('base-class', {
  variants: {
    variant: { primary: 'bg-blue-500', outline: 'border' },
    size: { sm: 'text-sm', lg: 'text-lg' }
  },
  defaultVariants: { variant: 'primary' }
});
// 用法: buttonVariants({ variant: 'primary', size: 'lg' })
```

这是类型安全的、可维护的，并将所有变体逻辑集中在一处。"

---

## Q: 什么是 Radix UI，为什么使用它？

**回答:**
> "Radix UI 提供无样式、无障碍的组件。与原生 HTML 元素相比，样式控制有限且行为不一致，Radix 给我们：
- 开箱即用的 WAI-ARIA 合规
- 键盘导航
- 焦点管理
- 完全的样式控制

例如，原生 `<select>` 无法完全自定义，但 Radix Select 可以做成任何外观同时保持无障碍。"

---

## Q: 解释复合组件模式

**回答:**
> "复合组件将 UI 元素拆分为可组合的部分。不是用一个有很多 props 的 `<Card>`，而是有 `<Card>`、`<CardHeader>`、`<CardTitle>`、`<CardContent>`、`<CardFooter>`。

```tsx
<Card>
  <CardHeader>
    <CardTitle>标题</CardTitle>
    <CardDescription>描述</CardDescription>
  </CardHeader>
  <CardContent>主体</CardContent>
  <CardFooter>操作</CardFooter>
</Card>
```

这提供了灵活性 — 你可以使用任意组合。每个部分独立但一致。"

---

## Q: cn() 工具函数是如何工作的？

**回答:**
> "`cn()` 结合 `clsx` 处理条件类和 `tailwind-merge` 处理去重：

```typescript
cn('base', isActive && 'active', className)
// 返回去重后的类字符串
```

`clsx` 处理条件（`true && 'class'` → `'class'`），而 `twMerge` 解决 Tailwind 冲突（`px-2 px-4` → `px-4`）。"

---

## Q: 如何确保无障碍？

**回答:**
> "我们使用自动处理无障碍的 Radix UI 原语组件：
- ARIA 属性
- 键盘导航（方向键、tab、enter、escape）
- 模态框中的焦点捕获
- 屏幕阅读器通知

对于自定义组件，我们遵循 WAI-ARIA 模式并用屏幕阅读器测试。"

---

## Q: 如何添加新的 Button 变体？

**回答:**
> "只需添加到 CVA variants 对象：

```typescript
const buttonVariants = cva('base', {
  variants: {
    variant: {
      // ... 现有
      gradient: 'bg-gradient-to-r from-blue-500 to-purple-500'
    }
  }
});
```

然后使用: `<Button variant="gradient">`。

类型系统会在自动补全中显示这个新变体。"

---

## Q: DataTable 如何处理排序？

**回答:**
> "外部排序 — 表格是'被动的'，父组件控制状态：

```typescript
<DataTable
  columns={columns}
  data={customers}
  onSort={handleSort}  // 父组件回调
  sortColumn="name"    // 父组件状态
  sortDirection="asc"
/>
```

当用户点击表头时，表格调用 `onSort(accessor, direction)`。父组件调用 API，更新数据。这遵循聪明/被动组件分离原则。"

---

## Q: FilterDialog 模式是什么？

**回答:**
> "带本地状态的可控弹窗：

```typescript
<FilterDialog
  open={filterOpen}
  onOpenChange={setFilterOpen}
  onApply={handleApply}  // 带筛选值调用
  onReset={handleReset}
>
  <SearchFilter value={filters.search} onChange={...} />
  <SelectFilter value={filters.status} onChange={...} />
</FilterDialog>
```

用户修改本地状态，点击应用 → 带值的回调。重置清除本地状态。父组件通过 `onOpenChange` 控制打开/关闭。"

---

## Q: 如何处理组件组合？

**回答:**
> "使用了三种模式：
1. **复合组件** - Card 系列（Card、CardHeader 等）
2. **渲染属性** - DataTable 的 `renderCell` 用于自定义单元格内容
3. **Children 模式** - FilterDialog 接受 children 用于自定义筛选 UI

每种模式适合不同的灵活性需求。复合用于静态结构，渲染属性用于动态内容，children 用于扩展性。"

---

## 快速 Props 参考

### Button
```
variant: default | destructive | outline | secondary | ghost | link
size: default | sm | lg | icon
asChild: boolean（使用 Slot 模式）
```

### Card
```
Card
  ├── CardHeader
  │   ├── CardTitle
  │   └── CardDescription
  ├── CardContent
  └── CardFooter
```

### Badge
```
variant: default | secondary | success | warning | destructive | outline
```

### Dialog
```
open: boolean
onOpenChange: (open: boolean) => void
Children: DialogHeader, DialogFooter, DialogTitle, DialogDescription
```

---

*速查表结束*