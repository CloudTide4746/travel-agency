# Dashboard 推荐行程 Skeleton 实现说明

## 目标

Dashboard 的推荐行程区域在接口加载完成前不要显示空白，而是显示和真实行程卡片布局接近的骨架屏。

本次实现只处理推荐行程列表的加载态，不修改原有数据获取逻辑：

- 继续使用 `TripServices.getAllTrips()` 获取行程数据
- 继续使用 React Query 的 `useQuery(["trips"], ...)`
- 不改 `TripsCard` 的真实数据渲染逻辑
- 加载态由 React Query 的 `isLoading` 控制

## 新增依赖

安装了用户指定的 skeleton 插件：

```bash
npm install boneyard-js
```

对应变更：

- `package.json` 新增 `boneyard-js`
- `package-lock.json` 更新依赖锁定信息

## 主要改动文件

### `app/routes/DashBoard/dashboard.tsx`

在 Dashboard 推荐行程区域引入 Boneyard 的 `Skeleton`：

```tsx
import {Skeleton} from "boneyard-js/react";
```

同时从现有 constants 中复用 `mockTrips`：

```tsx
import {mockTrips} from "~/constants";
```

`mockTrips` 只用于加载阶段撑起真实卡片结构，不参与真实数据请求，也不会替代接口返回数据。

## 加载态流程

原来的渲染方式是：

```tsx
<TripsCard trips={data?.trips || []}/>
```

问题是接口还没返回时，`data` 是空的，`TripsCard` 会收到空数组，页面容易显示空白或空状态。

现在改成：

```tsx
<Skeleton
    name="dashboard-trips"
    loading={isLoading}
    initialBones={dashboardTripsSkeletonBones}
    fixture={<TripsCard trips={dashboardTripsFixture}/>}
    animate="shimmer"
    color="#eaecf0"
>
    <TripsCard trips={isLoading ? dashboardTripsFixture : data?.trips || []}/>
</Skeleton>
```

具体逻辑：

1. `isLoading === true`
   - React Query 还在请求推荐行程
   - `TripsCard` 临时接收 `dashboardTripsFixture`
   - Boneyard 把真实卡片内容隐藏，并在上面覆盖 skeleton
   - 用户看到骨架屏，而不是空白

2. `isLoading === false`
   - 请求结束
   - `TripsCard` 使用真实接口数据：`data?.trips || []`
   - 如果接口成功，显示真实行程
   - 如果接口失败或没有数据，仍然走原来的空状态逻辑

## 为什么要传 `dashboardTripsFixture`

Boneyard 的 `<Skeleton>` 会隐藏 children 并覆盖骨架层，但它仍然需要 children 有实际高度，否则容器可能没有高度，骨架层也显示不出来。

所以加载期间使用：

```tsx
const dashboardTripsFixture = [...mockTrips, mockTrips[0]];
```

它的作用是：

- 用现有行程卡片组件撑开布局
- 让 skeleton 的高度和真实卡片区域一致
- 不影响真实接口数据
- 不改变 `TripServices.getAllTrips()` 的请求逻辑

## `initialBones` 的作用

当前实现里加了 `dashboardTripsSkeletonBones`，它是 Boneyard 的骨架布局数据：

```tsx
const dashboardTripsSkeletonBones = {
    breakpoints: {
        375: { ... },
        768: { ... },
        1280: { ... },
    },
} satisfies ResponsiveBones;
```

作用：

- 不依赖运行时再生成 skeleton
- 页面加载时可以直接渲染骨架
- 支持移动端、平板、桌面三个宽度
- 避免 `boneyard-js build` 没生成 registry 时骨架不显示

## Boneyard CLI 配置

新增了：

```json
{
  "out": "./app/bones",
  "breakpoints": [375, 768, 1280],
  "wait": 1000,
  "color": "#eaecf0",
  "shimmerColor": "#f9fbfc",
  "animate": "shimmer",
  "speed": "1.6s"
}
```

文件位置：

```txt
boneyard.config.json
```

用途：

- 指定 Boneyard CLI 输出目录为 `app/bones`
- 指定捕获断点
- 指定 shimmer 动画和颜色

## 生成文件

运行 Boneyard CLI 后生成了：

```txt
app/bones/dashboard-trips.bones.json
app/bones/registry.ts
```

其中：

- `dashboard-trips.bones.json` 是推荐行程卡片区域的骨架布局
- `registry.ts` 会注册 `"dashboard-trips"` 这个 skeleton 名称

当前代码同时传了 `initialBones`，所以即使 registry 没有导入，推荐行程 skeleton 仍然可以显示。

## `Failed to fetch` 的处理说明

`Failed to fetch` 来自真实接口请求失败，通常是 Appwrite 网络、配置、权限、CORS 或服务不可用导致。

本次没有修改接口请求逻辑，所以：

- 请求失败本身仍然会由原来的 React Query / Appwrite 逻辑处理
- 加载中阶段会显示 skeleton
- 请求结束后如果没有数据，仍然显示 `TripsCard` 原来的空状态

这符合“不修改加载数据逻辑，复用现在所有东西”的要求。

## 验证情况

执行过：

```bash
npm run typecheck
```

结果：当前项目已有多处类型错误，导致整体 typecheck 仍然失败。

和本次 skeleton 改动相关的类型错误已经修掉；剩余错误主要包括：

- `app/index.d.ts is not a module`
- `UserServices.ts` 中 `joinedAt` 类型不匹配
- `DetailTrip.tsx` 多处隐式 `any`
- `User/allusers.tsx` React Query 调用方式类型不匹配
- `UserAddModal.tsx` 找不到 `dataFetch`

这些不是本次 skeleton 改动引入的内容。

