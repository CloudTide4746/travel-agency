# 组件设计

## 组件分类

| 类型 | 位置 | 特点 |
|------|------|------|
| 页面组件 | app/routes/ | 路由级，组合业务逻辑和子组件 |
| 布局组件 | app/routes/*/adminLayout.tsx | 提供页面结构（侧边栏+头部） |
| 功能组件 | app/routes/*/components/ | 业务相关，可复用但有领域绑定 |
| 通用组件 | app/components/ | 纯 UI，无业务依赖 |

## 现有组件

### app/components/

| 组件 | 用途 |
|------|------|
| `Header.tsx` | 页面标题 + 描述 header |
| `NavItems.tsx` | 侧边栏导航链接，由 sidebarItems 常量驱动 |
| `MobileSidebar.tsx` | 移动端侧边栏 |
| `Skeleton.tsx` | boneyard 骨架屏封装 |
| `DetailTrip.tsx` | 行程详情展示组件 |
| `LoginBanner.tsx` | 旧版登录表单（已废弃，内容移至 login.tsx） |

### app/routes/*/components/

| 路径 | 组件 |
|------|------|
| `Payment/components/OrderHeader.tsx` | 订单头部 |
| `Payment/components/TripOrderCard.tsx` | 行程订单卡片 |
| `Payment/components/OrderDetailSection.tsx` | 订单详情区 |
| `Payment/components/PaymentSummaryCard.tsx` | 支付摘要卡片 |

### 业务组件

| 组件 | 位置 | 用途 |
|------|------|------|
| `StatsCard.tsx` | DashBoard/ | 统计卡片 |
| `BoardCards.tsx` | DashBoard/ | Dashboard 卡片组 |
| `TripsCard.tsx` | DashBoard/ | 行程卡片 |
| `CustomerModal.tsx` | Customer/ | 添加/编辑客户模态框 |
| `ScheduleForm.tsx` | AIForm/ | AI 行程表单 |

## 组件设计原则

### 数据获取模式

组件不直接调用服务层，而是使用 hooks：

```tsx
// ✅ 正确
function CustomerList() {
    const { data } = useCustomers({ page, pageSize, filters });
}

// ❌ 错误
function CustomerList() {
    const { data } = useQuery({
        queryFn: () => CustomerServices.getAll(/*...*/),
    });
}
```

### 组件组合

复杂页面由多个小组件组合而成：

```tsx
// dashboard.tsx
export default function Dashboard() {
    return (
        <div>
            <BoardCards />
            <StatsCard />
            <TripsCard />
        </div>
    );
}
```

### 通用组件抽离时机

当一个组件满足以下条件时抽离到 `app/components/`：
1. 无业务域特定的 props/types
2. 可在多个不同路由中使用
3. 不依赖 React Query hooks

## 骨架屏使用

```tsx
import { Skeleton } from "~/components/Skeleton";

<Skeleton
    name="customer-list"
    loading={isLoading}
    fixture={<CustomerList />}
    animate="shimmer"
>
    <CustomerList />
</Skeleton>
```

详见 [04-样式方案](04-styling.md)