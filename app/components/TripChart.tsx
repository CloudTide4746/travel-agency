import React from "react";
import ReactECharts from "echarts-for-react";

interface ChartData {
    month: string;
    trips: number;
    users: number;
}

interface TripChartProps {
    data?: ChartData[];
}

const mockData: ChartData[] = [
    { month: "Jan", trips: 320, users: 120 },
    { month: "Feb", trips: 452, users: 189 },
    { month: "Mar", trips: 378, users: 230 },
    { month: "Apr", trips: 596, users: 340 },
    { month: "May", trips: 520, users: 480 },
    { month: "Jun", trips: 780, users: 620 },
];

export default function TripChart({ data = mockData }: TripChartProps) {
    const option = {
        title: {
            text: "行程 & 用户增长趋势",
            left: "center",
            textStyle: {
                fontSize: 16,
                fontWeight: 600,
                color: "#1e293b",
            },
        },
        tooltip: {
            trigger: "axis",
            axisPointer: { type: "shadow" },
        },
        legend: {
            data: ["行程数", "用户数"],
            bottom: 0,
        },
        grid: {
            left: "3%",
            right: "4%",
            bottom: "15%",
            top: "15%",
            containLabel: true,
        },
        xAxis: {
            type: "category",
            data: data.map((d) => d.month),
            axisLine: { lineStyle: { color: "#e2e8f0" } },
            axisLabel: { color: "#64748b" },
        },
        yAxis: {
            type: "value",
            axisLine: { show: false },
            splitLine: { lineStyle: { color: "#f1f5f9" } },
            axisLabel: { color: "#64748b" },
        },
        series: [
            {
                name: "行程数",
                type: "bar",
                data: data.map((d) => d.trips),
                itemStyle: {
                    color: "#3b82f6",
                    borderRadius: [4, 4, 0, 0],
                },
                barWidth: "35%",
            },
            {
                name: "用户数",
                type: "line",
                data: data.map((d) => d.users),
                smooth: true,
                itemStyle: { color: "#10b981" },
                lineStyle: { width: 2 },
                areaStyle: {
                    color: {
                        type: "linear",
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: "rgba(16, 185, 129, 0.3)" },
                            { offset: 1, color: "rgba(16, 185, 129, 0)" },
                        ],
                    },
                },
            },
        ],
    };

    return (
        <div className="bg-white rounded-xl p-4 shadow-sm border border-light-300">
            <ReactECharts option={option} style={{ height: 320 }} />
        </div>
    );
}