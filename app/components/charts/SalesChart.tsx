import React from "react";
import ReactECharts from "echarts-for-react";

interface SalesChartProps {
    data?: {
        month: string;
        revenue: number;
        orders: number;
        growth: number;
    }[];
    height?: number;
}

const defaultData = [
    { month: "Jan", revenue: 42000, orders: 320, growth: 8 },
    { month: "Feb", revenue: 58000, orders: 480, growth: 38 },
    { month: "Mar", revenue: 73000, orders: 560, growth: 26 },
    { month: "Apr", revenue: 61000, orders: 420, growth: -16 },
    { month: "May", revenue: 89000, orders: 680, growth: 46 },
    { month: "Jun", revenue: 105000, orders: 820, growth: 18 },
    { month: "Jul", revenue: 98000, orders: 750, growth: -7 },
    { month: "Aug", revenue: 123000, orders: 910, growth: 26 },
    { month: "Sep", revenue: 156000, orders: 1080, growth: 27 },
    { month: "Oct", revenue: 142000, orders: 960, growth: -9 },
    { month: "Nov", revenue: 189000, orders: 1280, growth: 33 },
    { month: "Dec", revenue: 218000, orders: 1520, growth: 15 },
];

export default function SalesChart({
    data = defaultData,
    height = 360,
}: SalesChartProps) {
    const option = {
        title: {
            text: "Revenue & Orders Overview",
            subtext: "Monthly performance metrics",
            left: "center",
            textStyle: { fontSize: 15, fontWeight: 600, color: "#1e293b" },
            subtextStyle: { fontSize: 12, color: "#64748b" },
        },
        tooltip: {
            trigger: "axis",
            axisPointer: { type: "shadow" },
            formatter: (params: any[]) => {
                const item = params[0];
                const growthItem = params[1];
                return `
                    <div style="font-size:12px;padding:4px 8px;">
                        <div style="font-weight:600;margin-bottom:6px;">${item.name}</div>
                        <div style="color:#3b82f6;">&#9632; Revenue: $${item.value.toLocaleString()}</div>
                        <div style="color:#10b981;">&#9632; Orders: ${growthItem.value}</div>
                        <div style="color:#f59e0b;">&#9632; Growth: ${growthItem.value}%</div>
                    </div>
                `;
            },
        },
        legend: {
            data: ["Revenue", "Orders", "Growth %"],
            bottom: 0,
            itemGap: 24,
        },
        grid: {
            left: "3%",
            right: "4%",
            bottom: "15%",
            top: "18%",
            containLabel: true,
        },
        xAxis: {
            type: "category",
            data: data.map((d) => d.month),
            axisLine: { lineStyle: { color: "#e2e8f0" } },
            axisLabel: { color: "#64748b", fontSize: 11 },
        },
        yAxis: [
            {
                type: "value",
                name: "Revenue",
                position: "left",
                axisLine: { show: false },
                splitLine: { lineStyle: { color: "#f1f5f9" } },
                axisLabel: {
                    color: "#64748b",
                    formatter: (v: number) =>
                        v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v}`,
                },
            },
            {
                type: "value",
                name: "Orders",
                position: "right",
                splitLine: { show: false },
                axisLine: { show: false },
                axisLabel: { color: "#64748b" },
            },
        ],
        series: [
            {
                name: "Revenue",
                type: "bar",
                yAxisIndex: 0,
                data: data.map((d) => d.revenue),
                itemStyle: {
                    color: {
                        type: "linear",
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: "#3b82f6" },
                            { offset: 1, color: "#60a5fa" },
                        ],
                    },
                    borderRadius: [4, 4, 0, 0],
                },
                barWidth: "40%",
            },
            {
                name: "Orders",
                type: "bar",
                yAxisIndex: 1,
                data: data.map((d) => d.orders),
                itemStyle: {
                    color: "rgba(16, 185, 129, 0.3)",
                    borderRadius: [4, 4, 0, 0],
                },
                barWidth: "40%",
            },
            {
                name: "Growth %",
                type: "line",
                yAxisIndex: 1,
                smooth: true,
                data: data.map((d) => d.growth),
                symbol: "circle",
                symbolSize: 8,
                itemStyle: { color: "#f59e0b", borderWidth: 2, borderColor: "#fff" },
                lineStyle: { width: 2, color: "#f59e0b" },
                label: {
                    show: true,
                    position: "top",
                    formatter: "{c}%",
                    fontSize: 10,
                    color: "#f59e0b",
                },
            },
        ],
    };

    return (
        <div className="bg-white rounded-xl p-4 shadow-sm border border-light-300">
            <ReactECharts option={option} style={{ height }} />
        </div>
    );
}