# Radix UI - 无样式、无障碍组件

## 什么是 Radix UI？

Radix UI 是一个无样式、无障碍的 UI 组件库。与 Material UI 或 Ant Design 不同，Radix 提供：
- 无默认样式
- 完全无障碍（WAI-ARIA）
- 键盘导航
- 焦点管理

## 为什么使用 Radix？

### 1. 内置无障碍
原生 HTML 元素缺乏适当的无障碍支持。Radix 处理：
- ARIA 属性
- 键盘导航
- 焦点管理
- 屏幕阅读器通知

### 2. 完全样式控制
原生 `<select>` 样式选项有限。Radix Select 可以做成任何外观。

### 3. 一致行为
在所有浏览器中表现相同。无需 polyfill。

## 核心模式

### 1. Forward Ref
所有 Radix 组件使用 `forwardRef` 暴露 DOM 元素：

```typescript
const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  (props, ref) => {
    return <DialogPrimitive.Content ref={ref} {...props} />;
  }
);
```

### 2. Slot模式 (asChild)
`@radix-ui/react-slot` 的 `Slot` 组件将 props 合并到子元素：

```typescript
// 不用 Slot - 渲染额外的包装器
<Button asChild>
  <div onClick={handler}>点击我</div>  // DOM 中有多余的 div
</Button>

// 用 Slot - props 合并到子元素
<Button asChild>
  <div onClick={handler}>点击我</div>  // 只有 div，带有 button 类
</Button>
```

### 3. Portal 模式
内容渲染在文档 body 末尾：

```typescript
<DialogPortal>
  <DialogOverlay />  // 渲染在 document body 级别
  <DialogContent>   // 脱离堆叠上下文
</DialogPortal>
```

## 本项目使用的组件

### Dialog (`@radix-ui/react-dialog`)

**结构:**
```typescript
<Dialog.Root>           // 上下文提供者，控制 open 状态
  <Dialog.Trigger />     // 打开按钮
  <Dialog.Portal />      // Portal 到 body
    <Dialog.Overlay />   // 背景层
    <Dialog.Content />   // 模态框
      <Dialog.Title />
      <Dialog.Description />
      内容
      <Dialog.Close />   // 关闭按钮
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
```

**无障碍:**
- 打开时焦点被锁定在内部
- ESC 关闭
- 点击外部关闭
- 关闭时焦点返回触发器
- `role="dialog"`, `aria-modal`

### Select (`@radix-ui/react-select`)

**结构:**
```typescript
<Select.Root>
  <Select.Trigger />    // 按钮
  <Select.Value />      // 显示选中值
  <Select.Content>
    <Select.Item>
      <Select.ItemText />
      <Select.ItemIndicator />  // 勾选标记
    </Select.Item>
  </Select.Content>
</Select.Root>
```

**功能:**
- 方向键导航
- 类型前缀搜索
- 可选中项
- 分组支持

### Label (`@radix-ui/react-label`)

围绕原生 label 的简单包装，带有正确的 `htmlFor` 关联：
```typescript
<Label htmlFor="email">邮箱</Label>
<Input id="email" />
```

### Separator (`@radix-ui/react-separator`)

水平或垂直分隔线：
```typescript
<Separator orientation="horizontal" />
<Separator orientation="vertical" />
```

### DropdownMenu (`@radix-ui/react-dropdown-menu`)

功能完整的下拉菜单，带有：
- 可选中项
- 单选组
- 子菜单
- 键盘导航

## 在我们的项目中

每个组件遵循的模式：

```typescript
import * as DialogPrimitive from "@radix-ui/react-dialog";

const DialogContent = React.forwardRef<
React.ElementRef<typeof DialogPrimitive.Content>,
React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPrimitive.Content
    ref={ref}
    className={cn("fixed left-1/2 top-1/2 z-50...", className)}
    {...props}
  >
    {children}
  </DialogPrimitive.Content>
));
```

## 面试要点

### Q: 为什么不直接用原生 HTML？

**原生限制:**
- `<dialog>` 样式有限
- `<select>` 无法完全自定义
- 无内置键盘导航
- 焦点管理需要手动

**Radix 优势:**
- 完全样式控制
- 跨浏览器一致
- 默认无障碍
- SSR 兼容

### Q: "无样式"部分是什么？

Radix 不提供 CSS。你添加自己的样式：
```typescript
// Radix 提供行为，你提供样式
<div className="fixed inset-0 z-50 bg-black/50"> {/*你的样式 */}
```

### Q: Portal 是如何工作的？

`ReactDOM.createPortal()` 将 children 渲染到不同的 DOM 位置：
```typescript
// 渲染到 document.body，而不是父元素
<DialogPortal>
  <DialogContent>...</DialogContent>
</DialogPortal>
```

这解决了：
- Z-index 问题（高于一切）
- Overflow 裁剪（不受父元素约束）
- 堆叠上下文问题

### Q: 焦点捕获是如何工作的？

Radix 使用焦点捕获库：
1. 禁用弹窗外部的焦点
2. 在内部可聚焦元素间循环 Tab
3. 关闭时将焦点返回触发器

## 常见陷阱

1. **缺少 Portal** - 没有它，dialog可能被父元素 overflow 裁剪
2. **Z-index 问题** -背景层需要足够的 z-index
3. **点击外部** - 必须用 `onPointerDownOutside` 显式处理
4. **焦点返回** - Radix 处理这个，但需要测试