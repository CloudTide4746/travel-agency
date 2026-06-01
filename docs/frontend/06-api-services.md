# API 服务层

## 架构分层

```
Component (use hook)
  → Hook (React Query)
    → Service (Appwrite SDK)
      → Appwrite Cloud
```

## 目录结构

```
app/lib/appwrite/
├── client.ts          # Appwrite Client 初始化
└── services/
    ├── AuthServices.ts      # 认证：登录/注册/登出/状态检查
    ├── CustomerServices.ts  # 客户 CRUD + 筛选
    └── TripServices.ts      # 行程 CRUD
```

## Appwrite Client

```ts
// app/lib/appwrite/client.ts
import { Client, Account, Databases, Storage } from "appwrite";

const client = new Client()
    .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
    .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
```

## AuthServices

```ts
// 登录
accountLogin(email: string, password: string): Promise<Session>

// 注册
accountRegister(email: string, password: string, name: string): Promise<User>

// 登出
accountLogout(): Promise<void>

// 检查登录状态
checkStatus(): Promise<User | null>
  // 调用 account.get()，有 session 返回 User，无则返回 null
```

## CustomerServices

```ts
interface CustomerFilters {
    search?: string;
    country?: string;
    status?: "active" | "inactive";
}

// 获取客户列表（支持服务端筛选）
getAll(
    queries?: string[],  // Appwrite Query.equal / Query.contains
    search?: string,
    country?: string,
    status?: string
): Promise<Models.DocumentList<Customer>>

// 其他 CRUD...
create(data: Partial<Customer>): Promise<Customer>
update(id: string, data: Partial<Customer>): Promise<Customer>
delete(id: string): Promise<void>
```

### 筛选架构

**Appwrite 服务端筛选**（search/country/status）：
- 通过 `Query.equal()` / `Query.contains()` 在数据库层过滤
- `CustomerServices.getAll()` 接收 filters 参数

**客户端筛选**（category 等无法用 Appwrite 属性表达的）：
- 在组件内通过 `.filter()` 处理
- 原因：基于计算属性（totalSpent/totalBookings）筛选无法映射到 Appwrite 属性查询

## React Query Hooks

```ts
// app/hooks/useCustomers.ts
export function useCustomers({
    page,
    pageSize,
    filters
}: {
    page: number;
    pageSize: number;
    filters: CustomerFilters;
}) {
    return useQuery({
        queryKey: ["customers", { page, pageSize, filters }],
        queryFn: () => CustomerServices.getAll(/*...*/),
    });
}

export function useCreateCustomer() {
    return useMutation({
        mutationFn: (data: Partial<Customer>) => CustomerServices.create(data),
        onSuccess: () => {
            // 使查询失效并重新获取
            qc.invalidateQueries({ queryKey: ["customers"] });
        },
    });
}
```

## Query Key 设计

queryKey 包含 filters，使 filter 变化时自动触发新请求：

```ts
queryKey: ["customers", { page, pageSize, filters }]
```

filters 变化 → queryKey 变化 → React Query 视为新查询 → 重新请求数据

## 环境变量

```env
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your-project-id
```