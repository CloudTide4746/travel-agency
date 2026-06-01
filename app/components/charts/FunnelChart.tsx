import React from "react";
import ReactECharts from "echarts-for-react";

interface FunnelChartProps {
    data?: {
        name: string;
        value: number;
        color?: string;
    }[];
    height?: number;
    title?: string;
}

const defaultData = [
    { name: "Visitors", value: 48200, color: "#3b82f6" },
    { name: "Product Views", value: 32100, color: "#60a5fa" },
    { name: "Add to Cart", value: 18600, color: "#818cf8" },
    { name: "Checkout", value: 12400, color: "#a78bfa" },
    { name: "Purchase", value: 8600, color: "#10b981" },
];

export default function FunnelChart({
    data = defaultData,
    height = 380,
    title = "Sales Conversion Funnel",
}: FunnelChartProps) {
    const option = {
        title: {
            text: title,
            subtext: "Visitor to Purchase Journey",
            left: "center",
            textStyle: { fontSize: 15, fontWeight: 600, color: "#1e293b" },
            subtextStyle: { fontSize: 12, color: "#64748b" },
        },
        tooltip: {
            trigger: "item",
            formatter: (params: any) => {
                return `${params.name}<br/>Count: ${params.value.toLocaleString()}<br/>Conversion: ${params.data._rate || "—"}`;
            },
        },
        legend: {
            data: data.map((d) => d.name),
            bottom: 0,
            itemGap: 16,
            itemWidth: 12,
            itemHeight: 12,
            textStyle: { fontSize: 11, color: "#64748b" },
        },
        series: [
            {
                type: "funnel",
                left: "8%",
                top: "15%",
                bottom: "18%",
                width: "84%",
                minSize: "10%",
                maxSize: "100%",
                sort: "descending",
                gap: 4,
                label: {
                    show: true,
                    position: "inside",
                    formatter: (params: any) => {
                        const rate = ((params.value / data[0].value) * 100).toFixed(1);
                        return `${params.name}\n${params.value.toLocaleString()}\n(${rate}%)`;
                    },
                    fontSize: 11,
                    color: "#fff",
                    lineHeight: 18,
                },
                itemStyle: {
                    borderColor: "#fff",
                    borderWidth: 2,
                },
                emphasis: {
                    label: {
                        fontSize: 13,
                    },
                },
                data: data.map((d, i) => {
                    const rate = i === 0 ? "100%" : ((d.value / data[0].value) * 100).toFixed(1) + "%";
                    return {
                        ...d,
                        itemStyle: { color: d.color },
                        _rate: rate,
                    };
                }),
            },
        ],
    };

    return (
        <div className="bg-white rounded-xl p-4 shadow-sm border border-light-300">
            <ReactECharts option={option} style={{ height }} />
        </div>
    );
}