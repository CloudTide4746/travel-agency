import React from "react";
import ReactECharts from "echarts-for-react";

interface PieChartProps {
    data?: {
        name: string;
        value: number;
        color?: string;
    }[];
    height?: number;
    title?: string;
}

const defaultData = [
    { name: "High Value (≥$5000)", value: 142, color: "#3b82f6" },
    { name: "Medium ($1000-$4999)", value: 358, color: "#10b981" },
    { name: "Low (<$1000)", value: 215, color: "#f59e0b" },
    { name: "New (<3 Bookings)", value: 189, color: "#8b5cf6" },
    { name: "Frequent (5+ Bookings)", value: 96, color: "#ef4444" },
];

export default function CustomerPieChart({
    data = defaultData,
    height = 320,
    title = "Customer Distribution",
}: PieChartProps) {
    const option = {
        title: {
            text: title,
            left: "center",
            textStyle: { fontSize: 15, fontWeight: 600, color: "#1e293b" },
        },
        tooltip: {
            trigger: "item",
            formatter: "{b}: {c} ({d}%)",
        },
        legend: {
            orient: "horizontal",
            bottom: 0,
            itemGap: 16,
            itemWidth: 12,
            itemHeight: 12,
            textStyle: { fontSize: 11, color: "#64748b" },
        },
        series: [
            {
                type: "pie",
                radius: ["38%", "68%"],
                center: ["50%", "45%"],
                avoidLabelOverlap: true,
                padAngle: 3,
                itemStyle: {
                    borderRadius: 6,
                    borderColor: "#fff",
                    borderWidth: 2,
                },
                label: {
                    show: false,
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: 14,
                        fontWeight: 600,
                        formatter: "{b}\n{d}%",
                    },
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: "rgba(0, 0, 0, 0.2)",
                    },
                },
                data: data.map((d) => ({
                    ...d,
                    itemStyle: { color: d.color },
                })),
            },
        ],
    };

    return (
        <div className="bg-white rounded-xl p-4 shadow-sm border border-light-300">
            <ReactECharts option={option} style={{ height }} />
        </div>
    );
}