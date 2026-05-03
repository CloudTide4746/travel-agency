# 登录状态与用户状态持久化修复说明

## 背景问题

原来的登录状态有两套来源：

- `useUserInformStore`：Zustand store，只存在内存里，刷新页面后会回到默认值。
- `UserInform`：普通对象，也只存在内存里，而且不会触发 React 组件重新渲染。

登录、注册、退出时主要修改的是 `UserInform` 普通对象，所以页面刷新、OAuth 回跳、组件重新挂载后，登录状态和用户角色都会丢失或不同步。

另外，原来的登录流程还有两个相关问题：

- 邮箱登录时每次都会向 `users` 集合新增用户记录，容易产生重复数据。
- 新增用户时 `accountID` 使用 `ID.unique()`，不是 Appwrite 账号的 `$id`，导致刷新后无法用当前 Appwrite session 查回对应用户和角色。

## 修改目标

这次修改把登录态统一收敛到一个可持久化的 Zustand store：

- 登录成功后写入本地持久化状态。
- 刷新页面后从本地状态恢复 UI。
- 应用启动后再用 Appwrite 当前 session 校准状态。
- 退出登录时同时清理 Appwrite session 和本地持久化状态。
- 用户角色从 `users` 集合按真实 `accountID` 查回，避免刷新后角色丢失。

## 修改文件

### `app/store/UserInformStore.ts`

把原来的内存 store 改成了 Zustand `persist` store，持久化 key 为：

```ts
travel-agency-user-session
```

新增持久化字段：

```ts
isLoggedIn
currentUserId
userRole
userName
userEmail
```

新增统一写入方法：

```ts
setSession({
  currentUserId,
  userRole,
  userName,
  userEmail,
})
```

新增统一清理方法：

```ts
clearSession()
```

同时保留了 `UserInform` 这个旧接口，但它现在不再自己保存状态，而是代理到 Zustand store：

```ts
UserInform.setSession(...)
UserInform.clearSession()
UserInform.isLoggedIn
UserInform.currentUserId
UserInform.userRole
```

这样旧代码还可以继续调用 `UserInform`，但真实数据源只有 Zustand store 一份。

### `app/lib/appwrite/services/auth.ts`

重写了认证服务的状态写入逻辑。

核心新增函数是 `persistCurrentUser()`：

```ts
const accountUser = await account.get()
const dbUser = await getExistingUser(accountUser.$id)

UserInform.setSession({
  currentUserId: accountUser.$id,
  userRole: dbUser?.role || "user",
  userName: dbUser?.name || accountUser.name || "",
  userEmail: dbUser?.email || accountUser.email || "",
})
```

它的作用是：

1. 从 Appwrite 当前 session 获取账号。
2. 用账号 `$id` 去 `users` 集合查业务用户。
3. 把账号 ID、角色、姓名、邮箱写入持久化 store。

邮箱登录流程现在是：

```txt
account.createEmailPasswordSession
  -> account.get
  -> users 查询 accountID
  -> UserInform.setSession
```

注册流程现在是：

```txt
account.create
  -> account.createEmailPasswordSession
  -> storeUserData(accountID = accountUser.$id)
  -> UserInform.setSession
```

退出流程现在是：

```txt
account.deleteSession("current")
  -> UserInform.clearSession()
```

另外新增了 `syncUserSession()`，给应用启动时使用：

```ts
export const syncUserSession = async () => {
  try {
    await persistCurrentUser()
    return UserInform
  } catch {
    UserInform.clearSession()
    return null
  }
}
```

如果 Appwrite session 仍然有效，就回填本地用户状态；如果 Appwrite session 已失效，就清空本地持久化状态，避免 UI 假登录。

### `app/root.tsx`

应用根组件里增加启动同步：

```ts
useEffect(() => {
  syncUserSession()
}, [])
```

这样刷新页面、打开新标签页、Google OAuth 成功跳回首页后，应用都会尝试从 Appwrite 当前 session 恢复用户状态。

同时把 `QueryClient` 改成 `useMemo` 创建，避免根组件重新渲染时重复创建 React Query client：

```ts
const client = useMemo(() => new QueryClient(), [])
```

### `app/components/NavItems.tsx`

侧边栏用户信息从固定假数据改为读取持久化 store：

```ts
const userName = useUserInformStore((state) => state.userName)
const userEmail = useUserInformStore((state) => state.userEmail)
```

退出按钮现在调用统一的 `logOutUser()`：

```ts
await logOutUser()
navigate("/login")
```

这样侧边栏展示的用户姓名、邮箱会跟真实登录用户同步，退出时也会清理本地 session。

### `app/routes/DashBoard/boardHeader.tsx`

仪表盘头部从读取 `UserInform` 普通对象改为读取 Zustand store：

```ts
const isLoggedIn = useUserInformStore((state) => state.isLoggedIn)
const currentUserId = useUserInformStore((state) => state.currentUserId)
```

这样登录状态变化会触发组件重新渲染，不再依赖不可响应的普通对象。

退出登录同样改为调用 `logOutUser()`，保证 Appwrite session 和本地持久化状态一起清理。

### `app/routes/User/allusers.tsx`

修复了在事件函数里直接调用 Zustand hook 的问题。

原来逻辑类似：

```ts
if (useUserInformStore((state) => state.userRole) !== "admin") {
  ...
}
```

Hook 不能在普通函数或条件逻辑里调用。现在改成组件顶部读取：

```ts
const userRole = useUserInformStore((state) => state.userRole)
```

事件函数里只使用已经读取出来的 `userRole`：

```ts
if (userRole !== "admin") {
  toast.error("只有管理员才能添加用户")
  return
}
```

这样角色权限判断可以使用持久化后的用户角色，也符合 React Hook 调用规则。

### `app/lib/appwrite/services/UserServices.ts`

调整了 `addUser` 的参数，让新增用户时可以传入真实 `accountID`：

```ts
accountID?: string
```

写入时优先使用传入的 `accountID`：

```ts
accountID: user.accountID || ID.unique()
```

认证注册流程会传入 Appwrite 账号 `$id`，这样后续刷新页面时才能通过：

```ts
Query.equal("accountID", accountUser.$id)
```

查回同一个业务用户和角色。

## 当前实现后的状态流

### 邮箱登录

```txt
用户提交邮箱密码
  -> Appwrite 创建 email/password session
  -> account.get() 获取当前 Appwrite 账号
  -> users 集合按 accountID 查询用户资料
  -> Zustand persist 写入登录状态、账号 ID、角色、姓名、邮箱
  -> 页面跳转首页
```

### 注册

```txt
用户提交注册信息
  -> Appwrite 创建账号
  -> Appwrite 创建 session
  -> users 集合写入业务用户，accountID 使用 Appwrite 账号 $id
  -> Zustand persist 写入登录状态
  -> 页面跳转首页
```

### 刷新页面

```txt
Zustand persist 先从 localStorage 恢复 UI 状态
  -> root useEffect 调用 syncUserSession
  -> 如果 Appwrite session 有效，重新查询并校准用户状态
  -> 如果 Appwrite session 无效，清空本地状态
```

### 退出登录

```txt
用户点击退出
  -> Appwrite 删除 current session
  -> Zustand persist 清空本地登录状态
  -> 跳转登录页
```

## 验证情况

已执行生产构建：

```bash
npm run build
```

构建通过。

也执行过类型检查：

```bash
npm run typecheck
```

类型检查可以启动，但仓库里已有一些与本次 session 修复无关的历史类型问题，例如 `app/index.d.ts` 不是 module、部分页面存在隐式 `any`、React Query 调用类型不匹配等。这些问题没有阻塞生产构建，但后续建议单独清理。

## 注意事项

本次修复解决的是前端 session 和用户状态持久化，不等同于完整的路由鉴权。当前做法可以让 UI 在刷新后恢复登录状态和用户角色，但如果要防止未登录用户访问管理页面，还需要在路由 loader 或页面入口增加鉴权重定向逻辑。

另外，旧数据里如果已经存在 `accountID` 为随机 ID 的用户记录，这些记录无法被当前 Appwrite 账号自动匹配。新注册和后续正确写入的数据会使用真实 Appwrite 账号 `$id`。
