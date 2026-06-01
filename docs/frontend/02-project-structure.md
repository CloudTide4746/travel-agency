# 项目结构

```
travel-agency/
├── app/
│   ├── root.tsx              # AuthGate + QueryClientProvider
│   ├── routes.ts             # 路由配置
│   ├── app.css               # 全局样式 (Tailwind)
│   ├── index.d.ts            # 全局 TypeScript 接口
│   │
│   ├── components/           # 可复用 UI 组件
│   │   ├── Header.tsx
│   │   ├── NavItems.tsx
│   │   ├── MobileSidebar.tsx
│   │   ├── Skeleton.tsx
│   │   └── DetailTrip.tsx
│   │
│   ├── hooks/                # React Query hooks
│   │   └── useCustomers.ts
│   │
│   ├── lib/appwrite/
│   │   ├── client.ts         # Appwrite Client 初始化
│   │   └── services/         # 业务服务层
│   │       ├── AuthServices.ts
│   │       ├── CustomerServices.ts
│   │       └── TripServices.ts
│   │
│   ├── routes/               # 页面组件
│   │   ├── login.tsx
│   │   ├── home.tsx
│   │   ├── admin/
│   │   │   └── adminLayout.tsx
│   │   ├── DashBoard/
│   │   │   ├── dashboard.tsx
│   │   │   ├── boardHeader.tsx
│   │   │   ├── StatsCard.tsx
│   │   │   ├── BoardCards.tsx
│   │   │   └── TripsCard.tsx
│   │   ├── Customer/
│   │   │   ├── customers.tsx
│   │   │   └── CustomerModal.tsx
│   │   ├── AIForm/
│   │   │   ├── AItrips.tsx
│   │   │   └── ScheduleForm.tsx
│   │   ├── Payment/
│   │   │   ├── PaymentLayout.tsx
│   │   │   ├── OrderLayout.tsx
│   │   │   └── components/
│   │   └── DetailTrip.tsx
│   │
│   └── store/                 # Zustand stores
│       └── AuthStore.ts
│
├── docs/
│   ├── frontend/              # 前端文档
│   └── interview-exams/      # 面试题库
│
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── boneyard.config.json       # 骨架屏配置
```

## 目录职责

### app/components/
公用 UI 组件，与业务逻辑解耦。

### app/hooks/
React Query hooks 封装，统一数据获取逻辑。

### app/lib/appwrite/services/
直接调用 Appwrite SDK 的服务层，每个服务对应一个功能域。

### app/routes/
页面组件，通过路由配置组织。业务逻辑在 hooks 中，组件只做展示。

### app/store/
Zustand 全局状态，仅存需要跨组件共享的状态（目前只有 AuthStore）。