import React from "react";
import ReactECharts from "echarts-for-react";

interface AreaChartProps {
    data?: {
        month: string;
        users: number;
        sessions: number;
        pageViews: number;
    }[];
    height?: number;
}

const defaultData = [
    { month: "Jan", users: 4200, sessions: 12800, pageViews: 45600 },
    { month: "Feb", users: 6800, sessions: 19200, pageViews: 68400 },
    { month: "Mar", users: 9100, sessions: 24600, pageViews: 89200 },
    { month: "Apr", users: 7800, sessions: 21400, pageViews: 76800 },
    { month: "May", users: 12400, sessions: 32800, pageViews: 118600 },
    { month: "Jun", users: 15200, sessions: 39600, pageViews: 142800 },
    { month: "Jul", users: 13800, sessions: 36200, pageViews: 130400 },
    { month: "Aug", users: 16800, sessions: 44200, pageViews: 159200 },
    { month: "Sep", users: 19200, sessions: 51600, pageViews: 186400 },
    { month: "Oct", users: 17600, sessions: 46800, pageViews: 168800 },
    { month: "Nov", users: 21400, sessions: 56800, pageViews: 205200 },
    { month: "Dec", users: 24600, sessions: 64200, pageViews: 231600 },
];

export default function TrafficAreaChart({
    data = defaultData,
    height = 340,
}: AreaChartProps) {
    const option = {
        title: {
            text: "Traffic Growth Trend",
            subtext: "Users, Sessions & Page Views",
            left: "center",
            textStyle: { fontSize: 15, fontWeight: 600, color: "#1e293b" },
            subtextStyle: { fontSize: 12, color: "#64748b" },
        },
        tooltip: {
            trigger: "axis",
            axisPointer: { type: "line", lineStyle: { color: "#e2e8f0" } },
            formatter: (params: any[]) => {
                const totalPV = params.reduce((s: number, p: any) => s + p.value, 0);
                return `
                    <div style="font-size:12px;padding:4px 8px;">
                        <div style="font-weight:600;margin-bottom:4px;">${params[0].name}</div>
                        ${params.map((p: any) => {
                            let val = p.value.toLocaleString();
                            let suffix = "";
                            if (p.seriesName === "Page Views") {
                                val = (p.value / 1000).toFixed(1) + "k";
                            }
                            return `<div style="color:${p.color};">&#9632; ${p.seriesName}: ${val}</div>`;
                        }).join("")}
                    </div>
                `;
            },
        },
        legend: {
            data: ["Users", "Sessions", "Page Views"],
            bottom: 0,
            itemGap: 20,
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
            boundaryGap: false,
            data: data.map((d) => d.month),
            axisLine: { lineStyle: { color: "#e2e8f0" } },
            axisLabel: { color: "#64748b", fontSize: 11 },
        },
        yAxis: [
            {
                type: "value",
                splitLine: { lineStyle: { color: "#f1f5f9" } },
                axisLabel: {
                    color: "#64748b",
                    formatter: (v: number) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : `${v}`),
                },
            },
        ],
        series: [
            {
                name: "Users",
                type: "line",
                data: data.map((d) => d.users),
                smooth: true,
                lineStyle: { width: 2, color: "#3b82f6" },
                areaStyle: {
                    color: {
                        type: "linear",
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: "rgba(59, 130, 246, 0.35)" },
                            { offset: 1, color: "rgba(59, 130, 246, 0)" },
                        ],
                    },
                },
                symbol: "circle",
                symbolSize: 5,
                itemStyle: { color: "#3b82f6" },
            },
            {
                name: "Sessions",
                type: "line",
                data: data.map((d) => d.sessions),
                smooth: true,
                lineStyle: { width: 2, color: "#10b981" },
                areaStyle: {
                    color: {
                        type: "linear",
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: "rgba(16, 185, 129, 0.2)" },
                            { offset: 1, color: "rgba(16, 185, 129, 0)" },
                        ],
                    },
                },
                symbol: "circle",
                symbolSize: 5,
                itemStyle: { color: "#10b981" },
            },
            {
                name: "Page Views",
                type: "line",
                data: data.map((d) => d.pageViews),
                smooth: true,
                lineStyle: { width: 2, color: "#f59e0b" },
                areaStyle: {
                    color: {
                        type: "linear",
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: "rgba(245, 158, 11, 0.15)" },
                            { offset: 1, color: "rgba(245, 158, 11, 0)" },
                        ],
                    },
                },
                symbol: "circle",
                symbolSize: 5,
                itemStyle: { color: "#f59e0b" },
            },
        ],
    };

    return (
        <div className="bg-white rounded-xl p-4 shadow-sm border border-light-300">
            <ReactECharts option={option} style={{ height }} />
        </div>
    );
}