import React from "react";
import ReactECharts from "echarts-for-react";

interface RadarChartProps {
    data?: {
        name: string;
        values: number[];
    }[];
    height?: number;
    title?: string;
}

const defaultData = [
    { name: "Revenue", value: 85 },
    { name: "Customers", value: 72 },
    { name: "Repeat Rate", value: 90 },
    { name: "Response Speed", value: 68 },
    { name: "Satisfaction", value: 95 },
    { name: "Market Share", value: 60 },
];

export default function RadarChart({
    data = defaultData,
    height = 340,
    title = "Business Performance",
}: RadarChartProps) {
    const indicators = data.map((d) => ({
        name: d.name,
        max: 100,
    }));

    const option = {
        title: {
            text: title,
            left: "center",
            textStyle: { fontSize: 15, fontWeight: 600, color: "#1e293b" },
        },
        tooltip: {
            trigger: "item",
        },
        legend: {
            data: ["2024", "2023"],
            bottom: 0,
            itemGap: 20,
        },
        radar: {
            indicator: indicators,
            center: ["50%", "48%"],
            radius: "65%",
            splitNumber: 4,
            shape: "polygon",
            axisName: {
                color: "#64748b",
                fontSize: 12,
            },
            splitLine: {
                lineStyle: { color: "#e2e8f0" },
            },
            splitArea: {
                areaStyle: { color: ["#f8fafc", "#fff"] },
            },
            axisLine: {
                lineStyle: { color: "#e2e8f0" },
            },
        },
        series: [
            {
                type: "radar",
                data: [
                    {
                        value: [85, 72, 90, 68, 95, 60],
                        name: "2024",
                        areaStyle: {
                            color: "rgba(59, 130, 246, 0.3)",
                        },
                        lineStyle: { color: "#3b82f6", width: 2 },
                        itemStyle: { color: "#3b82f6" },
                        symbol: "circle",
                        symbolSize: 6,
                    },
                    {
                        value: [70, 65, 80, 72, 88, 55],
                        name: "2023",
                        areaStyle: {
                            color: "rgba(16, 185, 129, 0.2)",
                        },
                        lineStyle: { color: "#10b981", width: 2, type: "dashed" },
                        itemStyle: { color: "#10b981" },
                        symbol: "circle",
                        symbolSize: 6,
                    },
                ],
            },
        ],
    };

    return (
        <div className="bg-white rounded-xl p-4 shadow-sm border border-light-300">
            <ReactECharts option={option} style={{ height }} />
        </div>
    );
}