# 下一步待办：在线预订与模拟支付流程

## 功能定位

这个功能适合作为 Wanderly 项目的收尾功能。它能把当前项目从“旅行行程展示 + AI 行程生成 + 后台管理”推进到更完整的业务闭环：

```txt
浏览行程 -> 查看详情 -> 提交预订 -> 模拟支付 -> 查看订单 -> 管理订单
```

作为实习项目，这个功能的价值在于它更接近真实业务系统，而不是单纯堆 UI 页面。它可以体现：数据建模、状态流转、登录态隔离、订单流程、用户端与管理端协作。

## 实现策略

建议先做“模拟支付”，不接真实 Stripe、支付宝或微信支付。

原因：真实支付需要处理支付回调、签名校验、订单幂等、防重复支付、金额校验、退款流程等问题，范围会明显扩大。实习项目阶段更适合实现完整业务流程，并预留可替换的支付服务接口。

## 数据模型

新增 Appwrite 集合：`bookings`

建议字段：

```ts
{
  userId: string
  tripId: string
  tripTitle: string
  travelDate: string
  participants: number
  contactName: string
  contactPhone: string
  totalPrice: number
  status: "pending" | "confirmed" | "cancelled" | "completed"
  paymentStatus: "unpaid" | "paid" | "refunded"
  paymentMethod?: "mock_card" | "mock_alipay" | "mock_wechat"
  createdAt: string
  paidAt?: string
}
```

状态含义：

- `pending`：订单已创建，等待支付。
- `confirmed`：支付完成，预订已确认。
- `cancelled`：用户取消或管理员取消。
- `completed`：行程结束。
- `unpaid`：未支付。
- `paid`：已支付。
- `refunded`：已退款，模拟支付阶段可先不做退款入口。

## 需要新增的文件

### `app/lib/appwrite/services/BookingServices.ts`

封装所有预订相关 Appwrite 操作：

- `createBooking(payload)`：创建预订订单。
- `getMyBookings(userId)`：查询当前用户订单。
- `getAllBookings(page, pageSize)`：管理员查询所有订单。
- `getBookingById(bookingId)`：查询订单详情。
- `markBookingPaid(bookingId, paymentMethod)`：模拟支付成功。
- `cancelBooking(bookingId)`：取消订单。
- `updateBookingStatus(bookingId, status)`：管理员更新订单状态。

服务层要负责基础防御：

- 创建订单时必须有 `userId` 和 `tripId`。
- 人数必须大于 0。
- 总价不能由用户随意传入，最好由 trip 单价和人数计算。
- 支付时只允许未支付订单变为已支付。

### `app/routes/Booking/booking.tsx`

用户预订页或预订弹窗页面。

入口可以放在行程详情页的“立即预订”按钮上：

```txt
/booking/:tripId
```

页面字段：

- 出行日期。
- 出行人数。
- 联系人姓名。
- 联系电话。
- 价格明细。
- 提交预订按钮。

提交后：

```txt
创建 booking -> 跳转支付页 /payment/:bookingId
```

### `app/routes/Payment/payment.tsx`

模拟支付页。

页面内容：

- 订单编号。
- 行程名称。
- 出行日期。
- 人数。
- 应付金额。
- 支付方式选择：模拟银行卡、模拟支付宝、模拟微信。
- 确认支付按钮。

点击确认支付后：

```txt
markBookingPaid -> paymentStatus = paid -> status = confirmed -> 跳转我的预订
```

### `app/routes/User/myBookings.tsx`

用户端“我的预订”页面。

功能：

- 只展示当前登录用户的订单。
- 展示订单状态、支付状态、出行日期、人数、金额。
- 未支付订单可以继续支付。
- 未支付或未确认订单可以取消。
- 已支付订单显示“已确认”。

### `app/routes/admin/bookings.tsx`

管理员订单管理页。

功能：

- 查看所有用户订单。
- 按状态筛选：待支付、已确认、已取消、已完成。
- 查看订单用户、行程、金额、时间。
- 管理员可更新订单状态，例如改为 `completed` 或 `cancelled`。

## 需要修改的文件

### `app/routes/DetailTrip.tsx`

新增“立即预订”按钮。

逻辑：

```txt
如果未登录 -> 跳转 /login
如果已登录 -> 跳转 /booking/:tripId
```

### `app/routes.ts`

新增路由：

```ts
route("booking/:tripId", "./routes/Booking/booking.tsx")
route("payment/:bookingId", "./routes/Payment/payment.tsx")
route("my-bookings", "./routes/User/myBookings.tsx")
route("admin/bookings", "./routes/admin/bookings.tsx")
```

实际路径可以根据当前项目布局再调整。

### `app/constants/index.ts`

侧边栏新增入口：

- 我的预订。
- 订单管理，管理员可见。

如果当前项目还没有做菜单级权限控制，至少先在页面内部做权限判断。

## 推荐实施顺序

1. 建立 `bookings` 集合和字段。
2. 新增 `BookingServices.ts`，先完成 create/get/update 三类接口。
3. 在行程详情页加“立即预订”按钮。
4. 实现用户预订页，能创建 `pending + unpaid` 订单。
5. 实现模拟支付页，能把订单改为 `confirmed + paid`。
6. 实现“我的预订”页面。
7. 实现管理员订单管理页。
8. 补充空状态、loading、错误 toast、未登录跳转。
9. 最后做一次构建和手动流程验证。

## 验收标准

用户侧至少要完成：

- 未登录用户点击预订会跳转登录页。
- 已登录用户可以从行程详情进入预订页。
- 用户填写日期、人数、联系人后可以创建订单。
- 创建订单后进入支付页。
- 模拟支付成功后订单变成 `confirmed + paid`。
- 用户可以在“我的预订”看到自己的订单。
- 用户看不到其他用户的订单。

管理员侧至少要完成：

- 管理员可以查看全部订单。
- 管理员可以按状态查看订单。
- 管理员可以更新订单状态。
- 普通用户不能进入订单管理页，或进入后被提示无权限。

工程侧至少要完成：

- `npm run build` 通过。
- 订单金额计算逻辑集中管理，不散落在多个组件里。
- 支付状态流转不能随意从任意状态跳转。

## 简历表达建议

可以写成：

> 设计并实现旅行产品在线预订与模拟支付流程，覆盖订单创建、支付状态流转、用户订单查询与管理员订单管理，基于 Appwrite 数据模型完成 booking 持久化，并结合登录态实现用户级数据隔离。

也可以拆成更技术化的表达：

> 基于 React Router 与 Appwrite 实现订单业务闭环，设计 `pending/confirmed/cancelled/completed` 订单状态机与 `unpaid/paid/refunded` 支付状态，封装 BookingServices 统一管理订单创建、查询和状态更新逻辑。

## 控制范围

这次作为项目收尾，不建议再扩太多功能。

暂不做：

- 真实支付平台接入。
- 退款审核流程。
- 优惠券系统。
- 发票系统。
- 复杂库存系统。
- 多商户结算。

可以预留但不实现：

- `paymentProvider` 字段。
- `transactionId` 字段。
- `refundStatus` 字段。

这样项目会显得完整，但不会因为支付系统范围过大导致收不了尾。
