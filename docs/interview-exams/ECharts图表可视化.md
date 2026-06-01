# ECharts 图表可视化 · 面试技术考点

## 目录

1. [核心概念与基础用法](#核心概念与基础用法)
2. [图表类型全景](#图表类型全景)
3. [场景化实战](#场景化实战)
4. [React 集成最佳实践](#react-集成最佳实践)
5. [性能优化](#性能优化)
6. [地图与地理可视化](#地图与地理可视化)
7. [主题与样式定制](#主题与样式定制)
8. [高级交互与动态数据](#高级交互与动态数据)
9. [源码原理](#源码原理)
10. [与竞品对比](#与竞品对比)
11. [高频面试题](#高频面试题)

---

## 核心概念与基础用法

### 什么是 ECharts

百度开源的 Canvas 图表库，20+ 图表类型，配置式 API，适合管理后台/数据产品场景。与 D3.js（SVG、自由度高、学习曲线陡）相比，ECharts 上手快、文档全、社区生态丰富。

### Hello World

```tsx
import ReactECharts from "echarts-for-react";

const option = {
    title: { text: "月销售额" },
    tooltip: { trigger: "axis" },
    xAxis: { type: "category", data: ["1月", "2月", "3月"] },
    yAxis: { type: "value" },
    series: [{ type: "bar", data: [120, 200, 150] }]
};

<ReactECharts option={option} style={{ height: 300 }} />
```

### 核心配置结构

```ts
option = {
    title,      // 标题
    legend,     // 图例（多系列必开）
    tooltip,    // 悬停提示
    grid,       // 绘图区域边距
    xAxis/yAxis,// 坐标轴
    series,     // 数据系列（核心，决定图表类型）
    color,      // 调色板
    textStyle,  // 全局字体
}
```

---

## 图表类型全景

### 1. 柱状图（Bar）

**基础柱状图**
```ts
series: [{
    type: "bar",
    data: [120, 200, 150, 80, 70],
    itemStyle: { color: "#3b82f6", borderRadius: [4, 4, 0, 0] }
}]
```

**堆叠柱状图**
```ts
series: [
    { name: "线上", type: "bar", stack: "total", data: [40, 60, 80] },
    { name: "线下", type: "bar", stack: "total", data: [30, 40, 50] }
]
```

**瀑布图（增量/减量）**
```ts
// 技巧：用 barGap: '-100%' 叠加透明柱子实现瀑布效果
series: [
    { type: "bar", data: [100, 80, 60], stack: "waterfall" },
    { type: "bar", data: [-40, -30, -20], stack: "waterfall", itemStyle: { color: "#ef4444" } }
]
```

**双向柱状图**
```ts
xAxis: { type: "value" },  // 数值轴，center 居中
series: [
    { type: "bar", data: [...], yAxisIndex: 0 },  // 左侧
    { type: "bar", data: [...], yAxisIndex: 1 }   // 右侧
]
```

### 2. 折线图（Line）

**基础平滑折线**
```ts
series: [{
    type: "line",
    data: [820, 932, 901, 934, 1290],
    smooth: true,
    areaStyle: {}  // 填充下方区域
}]
```

**多折线 + 标记线**
```ts
series: [
    { name: "目标", type: "line", data: [1000, 1000, 1000], markLine: { silent: true, data: [{ type: "average" }] } },
    { name: "实际", type: "line", data: [820, 932, 901] }
]
```

**面积折线图（渐变）**
```ts
areaStyle: {
    color: {
        type: "linear",
        x: 0, y: 0, x2: 0, y2: 1,  // 垂直渐变
        colorStops: [
            { offset: 0, color: "rgba(59, 130, 246, 0.5)" },
            { offset: 1, color: "rgba(59, 130, 246, 0)" }
        ]
    }
}
```

### 3. 饼图（Pie）

**基础饼图**
```ts
series: [{
    type: "pie",
    radius: ["40%", "70%"],  // 环形饼图
    data: [
        { value: 335, name: "直接访问" },
        { value: 310, name: "邮件营销" },
        { value: 234, name: "联盟广告" }
    ],
    label: { formatter: "{b}: {d}%" }  // {b}=名称 {d}=百分比
}]
```

**南丁格尔玫瑰图**
```ts
series: [{
    type: "pie",
    radius: [20, 100],
    roseType: "area",  // 扇区大小代表数值
    data: [...]
}]
```

### 4. 散点图（Scatter）

**基础散点**
```ts
series: [{
    type: "scatter",
    symbolSize: 10,
    data: [[10, 8], [15, 20], [20, 10]]
}]
```

**气泡图（第三维度）**
```ts
series: [{
    type: "scatter",
    symbolSize: (data) => data[2] / 10,  // 第三值决定大小
    data: [[10, 8, 500], [15, 20, 800]]  // [x, y, size]
}]
```

### 5. K 线图（Candlestick）

用于股票/金融数据：
```ts
series: [{
    type: "candlestick",
    data: [
        [20, 28, 15, 25],   // [开盘, 收盘, 最低, 最高]
        [22, 30, 18, 32]
    ]
}]
```

### 6. 雷达图（Radar）

```ts
radar: {
    indicator: [
        { name: "销售额", max: 1000 },
        { name: "客户数", max: 500 },
        { name: "复购率", max: 100 },
        { name: "响应速度", max: 100 }
    ]
},
series: [{
    type: "radar",
    data: [{ value: [800, 300, 70, 90], name: "2024" }]
}]
```

### 7. 仪表盘（Gauge）

```ts
series: [{
    type: "gauge",
    startAngle: 180,
    endAngle: 0,
    min: 0, max: 100,
    splitNumber: 5,
    data: [{ value: 78, name: "完成率" }],
    pointer: { length: "60%" },
    detail: { formatter: "{value}%", fontSize: 24 }
}]
```

### 8. 热力图（Heatmap）

```ts
visualMap: { min: 0, max: 50, calculable: true, orient: "horizontal", left: "center" },
xAxis: { type: "category", data: ["周一","周二",...] },
yAxis: { type: "category", data: ["北京","上海",...] },
series: [{
    type: "heatmap",
    data: [[0, 0, 5], [0, 1, 10], [1, 0, 8], ...]  // [x, y, value]
}]
```

### 9. 树图（Treemap）

用于文件大小、层级数据：
```ts
series: [{
    type: "treemap",
    data: [{ name: "总览", children: [{ name: "A", value: 100 }, { name: "B", value: 200 }] }],
    leafDepth: 2,
    label: { formatter: "{b}\n{c}" }  // {b}=名称 {c}=数值
}]
```

### 10. 桑基图（Sankey）

用于流量/能量流向：
```ts
series: [{
    type: "sankey",
    data: [{ name: "访问" }, { name: "注册" }, { name: "付费" }],
    links: [{ source: "访问", target: "注册", value: 100 }, { source: "注册", target: "付费", value: 30 }]
}]
```

---

## 场景化实战

### 场景一：Dashboard 多指标卡

**组合图表：柱+线+饼**
```ts
option = {
    tooltip: { trigger: "axis" },
    legend: { bottom: 0 },
    grid: { left: "3%", right: "4%", bottom: "15%", top: "10%" },
    xAxis: { type: "category", data: ["周一","周二","周三","周四","周五"] },
    yAxis: [{ type: "value" }, { type: "value", max: 100, splitNumber: 5 }],
    series: [
        { name: "营收", type: "bar", data: [12000, 15000, 18000, 22000, 25000] },
        { name: "增长率", type: "line", yAxisIndex: 1, data: [8, 12, 15, 10, 18] },
        { name: "占比", type: "pie", radius: ["25%", "40%"], center: ["85%", "30%"],
          data: [{ name: "线上", value: 60 }, { name: "线下", value: 40 }], label: { show: false } }
    ]
}
```

### 场景二：用户画像分布

**多维散点 + 颜色映射**
```ts
series: [{
    type: "scatter",
    symbolSize: (data) => data[2] / 50,  // 年消费决定点大小
    data: userData.map(u => [u.age, u.income, u.annualSpend, u.level]),
    itemStyle: {
        color: (params) => {
            const colors = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444"];
            return colors[params.data[3]];  // level 决定颜色
        }
    },
    label: { show: true, formatter: (p) => p.data[0] > 60 ? `VIP:${p.data[0]}` : "" }
}]
```

### 场景三：实时数据监控

**动态数据追加 + 边界动画**
```ts
// 模拟实时推送数据
setInterval(() => {
    const newData = Math.floor(Math.random() * 100);
    const option = chart.getOption();
    const series = option.series[0];
    series.data.push(newData);
    if (series.data.length > 20) series.data.shift();  // 保留最近20个
    chart.setOption({ series: [series] });
}, 2000);

series: [{
    type: "line",
    smooth: true,
    areaStyle: {},
    data: [],  // 动态更新
    animation: true,
    animationDuration: 300
}]
```

### 场景四：销售漏斗分析

**漏斗图（Funnel）**
```ts
series: [{
    type: "funnel",
    sort: "descending",
    left: "10%",
    width: "80%",
    minSize: "10%",
    maxSize: "100%",
    data: [
        { value: 1000, name: "访问" },
        { value: 600, name: "加购" },
        { value: 300, name: "下单" },
        { value: 150, name: "支付" }
    ],
    label: { position: "inside", formatter: "{b}\n{c}" },
    itemStyle: { borderColor: "#fff", borderWidth: 1 }
}]
```

### 场景五：地理热力分布

**地图 + 散点叠加**
```ts
// 先注册地图 GeoJSON
echarts.registerMap("china", chinaGeoJSON);

series: [
    { type: "heatmap", map: "china", data: heatData, pointSize: 15, blurSize: 30 },
    {
        type: "effectScatter",  // 带波纹动画的散点
        coordinateSystem: "geo",
        data: topCities.map(c => ({ name: c.name, value: [c.lng, c.lat, c.value] }))
    }
]
```

### 场景六：多主题对比

**双 Y 轴 + 标记线**
```ts
yAxis: [
    { type: "value", name: "金额", position: "left" },
    { type: "value", name: "订单量", position: "right", splitLine: { show: false } }
],
series: [
    { name: "销售额", type: "bar", yAxisIndex: 0, data: [120, 200, 150] },
    { name: "订单数", type: "line", yAxisIndex: 1, data: [12, 25, 18], smooth: true }
]
```

### 场景七：进度达成

**环形进度 + 中心数字**
```ts
series: [{
    type: "pie",
    radius: ["60%", "75%"],
    startAngle: 200,
    endAngle: -160,
    avoidLabelOverlap: false,
    data: [
        { value: 78, name: "完成率", itemStyle: { color: "#3b82f6" } },
        { value: 22, itemStyle: { color: "#e2e8f0" } }  // 灰色占位
    ],
    label: { show: false },
    pointer: { show: false }
}]
// 中心配 textStyle 显示数字
```

---

## React 集成最佳实践

### 使用 echarts-for-react

封装组件自动处理实例创建/销毁/响应式：
```tsx
import ReactECharts from "echarts-for-react";

// 实例复用，不会有内存泄漏
<ReactECharts option={option} style={{ height: 400 }} />
```

### 响应式容器

```tsx
const chartRef = useRef<ReactECharts>(null);

useEffect(() => {
    const handleResize = () => chartRef.current?.getEchartsInstance().resize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
}, []);

<ReactECharts ref={chartRef} option={option} />
```

### 获取 echarts instance

```tsx
// 绑定点击事件
const onChartClick = (params: any) => {
    console.log("点击了", params.name, params.value);
};

const onEvents = {
    click: onChartClick
};

<ReactECharts option={option} onEvents={onEvents} />
```

### 手动控制实例

```tsx
useEffect(() => {
    const chart = echarts.init(dom);  // 手动创建
    chart.setOption(option);
    chart.on("click", handleClick);
    return () => chart.dispose();  // 卸载时销毁
}, []);
```

### 多图表联动

```ts
// 多个图表共享一个 dataset，通过 connect 建立联动
echarts.connect("myDashboard");
```

---

## 性能优化

### 1. 大数据降采样（LTTB）

```ts
series: [{
    type: "line",
    data: largeDataArray,  // 10万+ 数据点
    sampling: "lttb",  // Largest-Triangle-Three-Buckets 算法
    animation: false,  // 关闭动画
}]
```

### 2. 渐进渲染

```ts
series: [{
    type: "line",
    large: true,  // 开启大数据模式
    progressive: 400,  // 每批渲染400点
    progressiveThreshold: 2000  // 超过2000点时启动
}]
```

### 3. 分页懒加载

```ts
// 初始加载少量数据
const [visibleData, setVisibleData] = useState(data.slice(0, 100));

// 下拉时追加
const loadMore = () => {
    setVisibleData(prev => [...prev, ...data.slice(prev.length, prev.length + 100)]);
};
```

### 4. 关闭不必要的动画

```ts
option = {
    animation: false,  // 全局关闭
    // 或单独系列关闭
    series: [{ animation: false }]
}
```

### 5. 使用 appendData（增量渲染）

```ts
chart.appendData({
    seriesIndex: 0,
    data: newData
});
```

### 6. 减少 DOM 元素

- 使用 `grid` 减少多余 padding
- 关闭 `axisPointer` 除非必要
- 图表数量控制在 6 个以内

---

## 地图与地理可视化

### 注册 GeoJSON 地图

```ts
// 从 https://geojson.org 获取 GeoJSON
fetch("/china.json")
    .then(res => res.json())
    .then(data => echarts.registerMap("china", data));

option = {
    geo: {
        map: "china",
        roam: true,  // 允许缩放拖拽
        itemStyle: { areaColor: "#e2e8f0" },
        emphasis: { itemStyle: { areaColor: "#93c5fd" } }
    },
    series: [{
        type: "scatter",
        coordinateSystem: "geo",
        data: [
            { name: "北京", value: [116.46, 39.92, 300] },
            { name: "上海", value: [121.48, 31.22, 500] }
        ],
        symbolSize: (val) => val[2] / 10
    }]
}
```

### 自定义地图区域

```ts
// 使用 splitArea 划分热力区域
geo: {
    map: "china",
    silent: true,  // 不响应鼠标事件
    itemStyle: { color: "#1e293b" }
},
series: [{
    type: "map",
    map: "china",
    roam: true,
    selectedMode: "multiple",
    emphasis: { label: { show: true } }
}]
```

---

## 主题与样式定制

### 内置主题

```ts
import theme from "echarts/theme/essential";  // 轻量主题
echarts.registerTheme("myTheme", theme);
echarts.init(dom, "myTheme");
```

### 自定义调色板

```ts
option = {
    color: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"],  // 全局调色板
    series: [...]
}
```

### 全局字体

```ts
option = {
    textStyle: { fontFamily: "Inter, sans-serif" },
    series: [...]
}
```

### 响应式字体大小

```ts
// 使用 rich text 配合字体缩放
title: {
    text: "月销售额",
    textStyle: { fontSize: echarts.config.TEXT_SIZES.title }
}
```

---

## 高级交互与动态数据

### 点击下钻

```ts
onEvents: {
    click: (params) => {
        if (params.componentType === "series") {
            // 点击柱子，进入详情
            navigateTo(`/detail/${params.name}`);
        }
    }
}
```

### 异步数据加载

```ts
option = {
    dataset: {
        source: []  // 初始空
    }
};

// 模拟异步
fetch("/api/data").then(res => {
    chart.setOption({ dataset: { source: res.data } });
});
```

### 数据窗口滚动

```ts
dataZoom: [
    { type: "slider", start: 0, end: 20 },  // 滑动条
    { type: "inside", start: 0, end: 20 }    // 滚轮缩放
]
```

### 视觉映射（VisualMap）

```ts
visualMap: {
    min: 0, max: 1000,
    calculable: true,
    inRange: { color: ["#50a3ba", "#eac736", "#d73027"] },
    textStyle: { color: "#fff" }
},
series: [{
    type: "scatter",
    data: [[8, 6, 500], [10, 15, 800]]
}]
```

---

## 源码原理

### 初始化流程

```
echarts.init(dom, theme, opts)
  → createEchartsInstance(dom)
  → initRenderMode(canvas/svg)
  → Eventful 混入事件系统
  → GlobalStatus 注册全局组件（title/legend/tooltip/grid）
```

### setOption 渲染流程

```
chart.setOption(option)
  → merge option 到 this._option（深合并）
  → ComponentModel.resolveProxyMethod() 处理回调
  → ComponentView.render() 遍历所有组件视图
    → axis.updateComponents()
    → series.updateData()  → DataView.renderItem()
    → tooltip.show() / legend.add()
  → start animation
  → bind events
```

### 响应式原理

```
ResizeObserver → chart.resize()
window.resize → getInstanceByDom(dom).resize()
```

### Canvas vs SVG 渲染器

- **Canvas**（默认）：大数据量（1万+点），高性能，支持 WebGL 加速
- **SVG**：小数据量，交互密集，支持矢量缩放

```ts
echarts.init(dom, null, { renderer: "svg" });  // 切换渲染器
```

---

## 与竞品对比

| 特性 | ECharts | AntV G2 | D3.js |
|------|---------|---------|-------|
| 上手难度 | 低 | 中 | 高 |
| 图表数量 | 20+ | 10+ | 无数（自己绑定） |
| 定制化 | 中 | 中 | 极高 |
| 性能 | 好（Canvas）| 好 | 一般（SVG）|
| 学习资源 | 丰富（中文文档） | 偏少 | 丰富（英文） |
| 适用场景 | 管理后台、数据监控 | 数据产品、BI | 创意可视化、定制图表 |
| React 集成 | echarts-for-react | @ant-design/charts | react-faux-dom |
| 地图支持 | 内置 + GeoJSON | 需要额外引入 | D3-geo |

**选型建议**：
- 管理系统/后台 → ECharts
- 数据产品/BI → AntV G2
- 自定义创意可视化 → D3.js

---

## 高频面试题

### Q1: ECharts 如何处理大数据量渲染？

**关键词**：`LTTB 降采样`、`关闭动画`、`渐进渲染`、`大模式 large`

**答案要点**：
1. 使用 `sampling: "lttb"` 对数据进行降采样，保留趋势特征
2. 大数据集关闭 `animation: false`
3. 开启 `progressive: 400` 渐进渲染，每帧渲染 400 个点
4. 使用 `large: true` 开启大数据渲染模式，跳过帧间布局计算
5. 如果是实时数据，用 `appendData` 增量追加而非全量更新
6. 考虑分页或虚拟滚动，只渲染可视区域数据

```ts
series: [{
    type: "line",
    data: hugeData,
    sampling: "lttb",
    large: true,
    progressive: 500,
    animation: false
}]
```

---

### Q2: ECharts 和 SVG 图表库的区别？

**关键词**：`Canvas vs SVG`、`性能 vs 交互`、`适用场景`

**答案要点**：
- **渲染原理**：ECharts 基于 Canvas，适合大数据量；SVG 是 DOM 节点，适合小数据量、高交互
- **性能**：Canvas 绘制快，但交互需自己实现；SVG 每个图形是节点，可直接绑定事件
- **内存**：Canvas 内存占用低（像素）；SVG 节点多会卡顿
- **缩放**：SVG 无损缩放；Canvas 需重绘
- **选型**：管理后台用 ECharts；定制化创意图表用 D3/Highcharts

---

### Q3: 在 React 中如何避免 ECharts 内存泄漏？

**关键词**：`dispose`、`echarts-for-react`、`useEffect cleanup`

**答案要点**：
1. 手动创建实例时，useEffect return 中调用 `chart.dispose()`
2. 推荐使用 `echarts-for-react`，它自动管理实例生命周期
3. 组件卸载时 echarts-for-react 会自动 dispose
4. 避免在 useEffect 中重复 `echarts.init()`，会导致覆盖旧实例

```tsx
// 手动模式
useEffect(() => {
    const chart = echarts.init(chartRef.current);
    chart.setOption(option);
    return () => chart.dispose();
}, []);

// 推荐模式
<ReactECharts option={option} style={{ height: 300 }} />
```

---

### Q4: ECharts 的响应式怎么做？

**关键词**：`resize()`、`ResizeObserver`、`window.resize`

**答案要点**：
1. 容器大小变化后必须调用 `chart.resize()`
2. echarts-for-react 已内置响应式逻辑
3. 手动模式：监听 window.resize，调用 resize
4. 若图表在隐藏容器（display:none）中，先显示再 init

```tsx
// 手动
useEffect(() => {
    const handleResize = () => chartRef.current?.getEchartsInstance().resize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
}, []);
```

---

### Q5: ECharts 如何实现地图可视化？

**关键词**：`registerMap`、`geo`、`coordinateSystem: "geo"`

**答案要点**：
1. 加载 GeoJSON 格式地图数据
2. `echarts.registerMap("name", geoJSON)` 注册
3. 使用 `geo` 组件配置地图样式（颜色、缩放、 roam）
4. series 中 `coordinateSystem: "geo"` 连接地图坐标系
5. scatter/heatmap/ffectScatter 等可叠加在地图上

```ts
echarts.registerMap("china", chinaGeoJSON);
option = {
    geo: { map: "china", roam: true },
    series: [{
        type: "scatter",
        coordinateSystem: "geo",
        data: [{ name: "北京", value: [116.46, 39.92, 100] }]
    }]
};
```

---

### Q6: ECharts 的事件系统是如何工作的？

**关键词**：`on/once/off`、`组件级别事件`、`mouse事件`

**答案要点**：
1. ECharts 使用 `Eventful` 事件库（观察者模式）
2. 支持 `click`、`mouseover`、`mouseout`、`mousedown`、`mouseup`
3. 支持自定义事件 `dispatchAction` 触发
4. 事件可以绑定在 `chart`、`series`、`dataItem` 三个级别
5. 事件对象包含 `type`、`name`、`seriesName`、`data`、`dataIndex`

```ts
// 绑定
chart.on("click", (params) => console.log(params));
// 解绑
chart.off("click");
// 一次性
chart.once("click", handler);
// 触发 action（不触发事件回调）
chart.dispatchAction({ type: "highlight", seriesIndex: 0 });
```

---

### Q7: describe ECharts 的数据更新机制

**关键词**：`setOption`、浅合并 vs 深合并、`notMerge`

**答案要点**：
1. `setOption(option, notMerge=false)` 默认深合并
2. `notMerge=true` 会完全替换旧 option
3. `lazyUpdate=true` 延迟渲染，合并后不立即渲染
4. 数据更新时 ECharts 会复用已有 series 实例（diff 算法）
5. 增量数据用 `appendData` 而非全量 setOption
6. 数据驱动：只改变 series.data 即可刷新图表

```ts
// 增量更新
chart.setOption({ series: [{ data: newData }] });

// 全量替换
chart.setOption(newOption, true);

// 追加大数据
chart.appendData({ seriesIndex: 0, data: newLargeData });
```

---

### Q8: ECharts 主题是如何实现的？

**关键词**：`registerTheme`、`color`/`textStyle`/`series`

**答案要点**：
1. 主题本质是一个包含 `color`、`backgroundColor`、`textStyle` 的 option 对象
2. `echarts.registerTheme(name, theme)` 注册自定义主题
3. 内置主题：light、dark、vintage、walden、purple、wonderland
4. 主题中的 series 配置会被默认合并到每个 series 中
5. 可以继承内置主题后再修改

```ts
echarts.registerTheme("myTheme", {
    color: ["#3b82f6", "#10b981"],
    textStyle: { fontFamily: "Inter" },
    series: [{ barWidth: "40%" }]
});
echarts.init(dom, "myTheme");
```

---

### Q9: ECharts 的 tooltip 是如何触发的？

**关键词**：`trigger`、`axisPointer`、`formatter`

**答案要点**：
1. `trigger: "item"` — 基于数据项触发，适合饼图/散点图
2. `trigger: "axis"` — 基于坐标轴触发，适合柱状图/折线图
3. `axisPointer` 配置参考线样式
4. `formatter` 支持模板字符串或回调函数
5. 回调参数包含 seriesName、name、value、data 等
6. Rich Text 支持自定义样式和图片

```ts
tooltip: {
    trigger: "axis",
    axisPointer: { type: "cross", crossStyle: { color: "#999" } },
    formatter: (params) => {
        const { name, seriesName, value } = params[0];
        return `${name}<br/>${seriesName}: ${value}元`;
    }
}
```

---

### Q10: ECharts 动画的原理是什么？

**关键词**：`animation`、`animationDuration`、`animationEasing`

**答案要点**：
1. ECharts 使用 `zrender` 的动画系统，基于 requestAnimationFrame
2. `animation: true/false` 全局开关
3. `animationDuration: 300` 动画时长（毫秒）
4. `animationEasing: "cubicOut"` 缓动函数（支持 20+ 缓动函数）
5. 柱状图入场动画默认使用 `elasticOut`
6. 数据变化时的过渡动画通过 `animationDuring` 控制

```ts
option = {
    animation: true,
    animationDuration: 800,
    animationEasing: "elasticOut",
    animationDurationUpdate: 500,
    animationEasingUpdate: "cubicOut"
}
```

---

## 项目中的实现参考

```tsx
// app/components/TripChart.tsx
// 组合图表：柱状图（行程数）+ 折线图（用户数）+ 渐变填充
const option = {
    title: { text: "行程 & 用户增长趋势", left: "center" },
    tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
    legend: { data: ["行程数", "用户数"], bottom: 0 },
    grid: { left: "3%", right: "4%", bottom: "15%", top: "15%", containLabel: true },
    xAxis: { type: "category", data: data.map(d => d.month) },
    yAxis: { type: "value", splitLine: { lineStyle: { color: "#f1f5f9" } } },
    series: [
        {
            name: "行程数", type: "bar",
            data: data.map(d => d.trips),
            itemStyle: { color: "#3b82f6", borderRadius: [4, 4, 0, 0] }
        },
        {
            name: "用户数", type: "line", smooth: true,
            data: data.map(d => d.users),
            areaStyle: {
                color: {
                    type: "linear", x: 0, y: 0, x2: 0, y2: 1,
                    colorStops: [
                        { offset: 0, color: "rgba(16, 185, 129, 0.3)" },
                        { offset: 1, color: "rgba(16, 185, 129, 0)" }
                    ]
                }
            }
        }
    ]
};

<ReactECharts option={option} style={{ height: 320 }} />
```

---

## 附录：ECharts 5.0 新特性

- **dataset**：数据集组件，支持数据管理、维度映射
- **appendData**：增量渲染，适合大数据流
- **异步渲染**：`lazyUpdate` 延迟渲染，减少卡顿
- **水印**：支持 canvas 底层水印
- **自定义系列**：通过 `renderItem` 绘制自定义图形
- **更好的 TypeScript 支持**：完整的类型定义