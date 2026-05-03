# Order And Mock Payment Flow Implementation Guide

这份文档只解决一个问题：

从 `TripDetail` 创建订单后，用户进入 `/order/:orderId`，点击 `Pay Now`，然后完成一次模拟支付。

暂时不接 Stripe、支付宝、微信等真实支付平台。

## 目标流程

```txt
/trips/:tripId
  点击 Book Now
  -> 创建订单
  -> 跳转 /order/:orderId

/order/:orderId
  点击 Pay Now
  -> 跳转 /payment/:orderId

/payment/:orderId
  选择模拟支付方式
  点击 Confirm Payment
  -> 更新订单为已支付
  -> 跳转 /payment-success/:orderId

/payment-success/:orderId
  展示支付成功
  -> 可跳转 My Orders 或 Dashboard
```

## 第 1 步：先确定订单 ID 怎么用

你现在用的是：

```txt
/order/1777787377169
```

这个 `1777787377169` 是 `Date.now()` 时间戳。

Mock 阶段可以继续用它作为订单编号。

但更推荐后面这样拆：

```ts
{
  $id: "数据库自动生成的文档 ID",
  orderNo: "ORD-1777787377169"
}
```

规则：

- URL 里用数据库 `$id`：`/order/:orderId`
- 页面上展示 `orderNo`
- 不要长期只靠 `Date.now()` 当数据库主键

Mock 阶段可以先不管数据库，继续用 `Date.now()`。

## 第 2 步：定义订单状态

订单至少需要两个状态：

```ts
type OrderStatus = "pending" | "confirmed" | "cancelled" | "completed";
type PaymentStatus = "unpaid" | "paying" | "paid" | "failed" | "refunded";
```

含义：

| 字段 | 状态 | 含义 |
| --- | --- | --- |
| `orderStatus` | `pending` | 订单已创建，等待支付 |
| `orderStatus` | `confirmed` | 支付成功，订单已确认 |
| `orderStatus` | `cancelled` | 用户或管理员取消 |
| `orderStatus` | `completed` | 行程结束 |
| `paymentStatus` | `unpaid` | 未支付 |
| `paymentStatus` | `paying` | 正在支付 |
| `paymentStatus` | `paid` | 已支付 |
| `paymentStatus` | `failed` | 支付失败 |
| `paymentStatus` | `refunded` | 已退款 |

创建订单时默认：

```ts
orderStatus: "pending"
paymentStatus: "unpaid"
```

支付成功后改成：

```ts
orderStatus: "confirmed"
paymentStatus: "paid"
```

## 第 3 步：定义 Order 数据结构

建议后面新增一个订单类型：

```ts
export type Order = {
  id: string;
  orderNo: string;
  userId: string;
  tripId: string;

  tripName: string;
  tripImageUrl: string;
  destination: string;
  duration: number;
  travelers: number;

  pricePerPerson: number;
  serviceFee: number;
  totalPrice: number;

  contactName?: string;
  contactPhone?: string;
  travelDate?: string;

  orderStatus: "pending" | "confirmed" | "cancelled" | "completed";
  paymentStatus: "unpaid" | "paying" | "paid" | "failed" | "refunded";

  paymentMethod?: "mock_card" | "mock_alipay" | "mock_wechat";
  createdAt: string;
  paidAt?: string;
};
```

最开始可以只实现必要字段：

```ts
{
  id,
  orderNo,
  tripId,
  tripName,
  totalPrice,
  orderStatus,
  paymentStatus,
  createdAt
}
```

## 第 4 步：创建订单

入口在 `TripDetail` 页面。

用户点击 `Book Now` 时，不要直接跳 `/order/${Date.now()}`，更好的流程是：

```ts
const handleBookNow = async () => {
  const orderNo = `ORD-${Date.now()}`;

  const orderPayload = {
    orderNo,
    tripId: trip.$id,
    tripName: trip.name,
    tripImageUrl: trip.imageUrls?.[0],
    destination: `${trip.locationCity}, ${trip.country}`,
    duration: trip.duration,
    travelers: 1,
    pricePerPerson: Number(trip.estimatedPrice),
    serviceFee: 0,
    totalPrice: Number(trip.estimatedPrice),
    orderStatus: "pending",
    paymentStatus: "unpaid",
    createdAt: new Date().toISOString(),
  };

  // Mock 阶段：
  // 1. 可以先存 localStorage
  // 2. 或者后面改成 OrderServices.createOrder(orderPayload)

  navigate(`/order/${orderNo}`);
};
```

Mock 阶段最简单的做法：

```ts
localStorage.setItem(orderNo, JSON.stringify(orderPayload));
navigate(`/order/${orderNo}`);
```

后面接数据库后改成：

```ts
const order = await OrderServices.createOrder(orderPayload);
navigate(`/order/${order.$id}`);
```

## 第 5 步：Order 页面加载订单

`/order/:orderId` 页面负责展示订单确认信息。

页面进入时：

```ts
const {id} = useParams();
```

Mock 阶段：

```ts
const rawOrder = localStorage.getItem(id);
const order = rawOrder ? JSON.parse(rawOrder) : null;
```

数据库阶段：

```ts
const order = await OrderServices.getOrderById(id);
```

Order 页面只做这些事：

- 展示行程摘要
- 展示订单详情
- 展示金额汇总
- 根据支付状态决定按钮文案
- 点击 `Pay Now` 后跳转支付页

## 第 6 步：Order 页 Pay Now 点击逻辑

`Pay Now` 不建议直接在 Order 页面完成支付。

推荐点击后跳转：

```txt
/order/:orderId -> /payment/:orderId
```

按钮逻辑：

```ts
const handlePayNow = async () => {
  if (!order) return;

  if (order.paymentStatus === "paid") {
    navigate(`/payment-success/${order.id}`);
    return;
  }

  if (order.orderStatus === "cancelled") {
    toast.error("This order has been cancelled.");
    return;
  }

  // Mock 阶段可选：把状态改成 paying
  const nextOrder = {
    ...order,
    paymentStatus: "paying",
  };

  localStorage.setItem(order.id, JSON.stringify(nextOrder));

  navigate(`/payment/${order.id}`);
};
```

如果你继续用 `orderNo` 当 URL 参数，则是：

```ts
navigate(`/payment/${order.orderNo}`);
```

## 第 7 步：新增 Payment 页面

新增路由：

```ts
route("payment/:orderId", "./routes/Payment/PaymentPage.tsx")
```

Payment 页面展示：

- 订单编号
- 行程名称
- 总金额
- 支付方式选择
- Confirm Payment 按钮

支付方式先做三个 mock：

```ts
type PaymentMethod = "mock_card" | "mock_alipay" | "mock_wechat";
```

页面状态：

```ts
const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("mock_card");
const [isPaying, setIsPaying] = useState(false);
```

## 第 8 步：Confirm Payment 点击逻辑

模拟支付成功：

```ts
const handleConfirmPayment = async () => {
  if (!order) return;

  if (order.paymentStatus === "paid") {
    navigate(`/payment-success/${order.id}`);
    return;
  }

  if (order.orderStatus === "cancelled") {
    toast.error("This order has been cancelled.");
    return;
  }

  setIsPaying(true);

  await new Promise((resolve) => setTimeout(resolve, 1000));

  const paidOrder = {
    ...order,
    orderStatus: "confirmed",
    paymentStatus: "paid",
    paymentMethod: selectedMethod,
    paidAt: new Date().toISOString(),
  };

  localStorage.setItem(order.id, JSON.stringify(paidOrder));

  setIsPaying(false);
  navigate(`/payment-success/${order.id}`);
};
```

数据库阶段改成：

```ts
await OrderServices.markOrderPaid(order.id, selectedMethod);
navigate(`/payment-success/${order.id}`);
```

## 第 9 步：新增 Payment Success 页面

新增路由：

```ts
route("payment-success/:orderId", "./routes/Payment/PaymentSuccess.tsx")
```

页面展示：

- 支付成功
- 订单编号
- 支付金额
- 支付方式
- 返回 Dashboard
- 查看 My Orders

进入页面时也要读取订单。

如果订单不存在：

```txt
Order not found
```

如果订单存在但没支付：

```txt
This order has not been paid yet
```

可以给一个按钮跳回：

```txt
/payment/:orderId
```

## 第 10 步：后面再做 My Orders

支付流程跑通后，再做我的订单页：

```txt
/my-orders
```

展示当前用户的所有订单：

- 订单编号
- 行程名称
- 金额
- 订单状态
- 支付状态
- 创建时间

未支付订单可以显示：

```txt
Continue Payment
```

点击后跳转：

```ts
navigate(`/payment/${order.id}`);
```

已支付订单显示：

```txt
Confirmed
```

## 第 11 步：最终文件建议

建议新增这些文件：

```txt
app/routes/Payment/PaymentPage.tsx
app/routes/Payment/PaymentSuccess.tsx
app/lib/appwrite/services/OrderServices.ts
```

如果先做 mock，可以先不建 `OrderServices.ts`，用 `localStorage` 跑通。

如果要组件拆分，可以这样：

```txt
app/routes/Payment/components/PaymentMethodSelector.tsx
app/routes/Payment/components/PaymentOrderSummary.tsx
app/routes/Payment/components/PaymentSuccessCard.tsx
```

## 推荐实现顺序

按这个顺序做，不容易乱：

1. 在 `routes.ts` 里加 `/payment/:orderId`
2. 创建 `PaymentPage.tsx`
3. 先用 `localStorage` 读取订单
4. 在 `OrderLayout.tsx` 的 `Pay Now` 里跳转 `/payment/:orderId`
5. 在 `PaymentPage.tsx` 做支付方式选择 UI
6. 点击 `Confirm Payment` 后把订单状态改成 `paid`
7. 新增 `/payment-success/:orderId`
8. 支付成功后跳转成功页
9. 再考虑把 `localStorage` 替换成 Appwrite `OrderServices`
10. 最后做 `/my-orders`

## 当前阶段最小可运行版本

如果你只想马上跑通流程，最小版本是：

```txt
TripDetail:
  Book Now -> localStorage 创建订单 -> /order/:orderNo

OrderLayout:
  Pay Now -> /payment/:orderNo

PaymentPage:
  Confirm Payment -> localStorage 更新 paymentStatus = paid -> /payment-success/:orderNo

PaymentSuccess:
  展示成功信息
```

这个版本不需要后端，不需要 Appwrite，最适合先把页面流程跑顺。

等流程稳定后，再把 `localStorage` 换成 `OrderServices`。
