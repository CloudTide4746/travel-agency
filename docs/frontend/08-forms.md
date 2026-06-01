# 表单处理

## 表单架构

本项目表单主要用于客户管理（CustomerModal）和 AI 行程创建（ScheduleForm）。

## 客户表单 (CustomerModal)

### 表单字段

```ts
interface CustomerFormData {
    name: string;
    email: string;
    phone: string;
    country: string;
    status: "active" | "inactive";
}
```

### 表单模式

```tsx
<Dialog open={isOpen} onOpenChange={setIsOpen}>
    <DialogContent>
        <DialogHeader>
            <DialogTitle>
                {editCustomer ? "Edit Customer" : "Add Customer"}
            </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
            <Input {...register("name", { required: true })} />
            <Input {...register("email", { required: true })} />
            {/* ... */}
            <Button type="submit" disabled={isLoading}>
                {isLoading ? "Saving..." : "Save"}
            </Button>
        </form>
    </DialogContent>
</Dialog>
```

### 添加模式

- 打开时 `editCustomer = null`
- 提交调用 `useCreateCustomer()`
- 成功后关闭弹窗 + invalidate customers query

### 编辑模式

- 打开时传入 `editCustomer` 对象
- 表单初始值通过 `reset(editCustomer)` 设置
- 提交调用 `useUpdateCustomer(id)`
- 成功后关闭弹窗 + invalidate

## AI 行程表单 (ScheduleForm)

### 表单字段

```ts
interface TripFormData {
    name: string;
    description: string;
    country: string;
    travelStyle: string;
    interests: string;
    budget: string;
    duration: number;
    groupType: string;
    locationCity: string;
    locationCoordinates: string;
    imageUrls: string[];
    estimatedPrice: string;
}
```

### 特点

- 多步骤或复杂表单布局
- 图片上传通过 Appwrite Storage
- 表单验证在提交前完成

## 表单最佳实践

1. **使用注册表单库**（react-hook-form）管理输入状态和验证
2. **服务端校验 + 客户端校验双重保障**
3. **loading 状态禁用提交按钮**防止重复提交
4. **错误处理** — 表单级别错误显示在表单顶部，字段级别错误显示在输入框下方
5. **成功反馈** — 使用 Sonner toast 提示操作结果

## 错误处理

```tsx
// 全局错误
{formError && (
    <div className="p-3 rounded-lg bg-red-50 text-red-600">
        {formError}
    </div>
)}

<Input
    {...register("email", {
        required: "Email is required",
        validate: (v) => v.includes("@") || "Invalid email",
    })}
/>
{errors.email && <span className="text-sm text-red-500">{errors.email.message}</span>}
```