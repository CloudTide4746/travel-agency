import React from "react";
import ReactECharts from "echarts-for-react";

interface GaugeChartProps {
    value?: number;
    max?: number;
    title?: string;
    subtitle?: string;
    height?: number;
}

export default function GaugeChart({
    value = 78,
    max = 100,
    title = "Overall Score",
    subtitle = "Performance Indicator",
    height = 320,
}: GaugeChartProps) {
    const option = {
        title: {
            text: title,
            subtext: subtitle,
            left: "center",
            top: 10,
            textStyle: { fontSize: 15, fontWeight: 600, color: "#1e293b" },
            subtextStyle: { fontSize: 12, color: "#64748b" },
        },
        series: [
            {
                type: "gauge",
                center: ["50%", "55%"],
                radius: "72%",
                startAngle: 200,
                endAngle: -20,
                min: 0,
                max: max,
                splitNumber: 5,
                itemStyle: {
                    color: {
                        type: "linear",
                        x: 0, y: 0, x2: 1, y2: 0,
                        colorStops: [
                            { offset: 0, color: "#3b82f6" },
                            { offset: 1, color: "#10b981" },
                        ],
                    },
                },
                progress: {
                    show: true,
                    width: 18,
                    roundCap: true,
                },
                pointer: {
                    show: false,
                },
                axisLine: {
                    lineStyle: {
                        width: 18,
                        color: [[1, "#f1f5f9"]],
                        roundCap: true,
                    },
                },
                axisTick: {
                    show: false,
                },
                splitLine: {
                    show: false,
                },
                axisLabel: {
                    show: false,
                },
                anchor: {
                    show: false,
                },
                detail: {
                    valueAnimation: true,
                    fontSize: 36,
                    fontWeight: 600,
                    color: "#1e293b",
                    offsetCenter: [0, "10%"],
                    formatter: (params: number) => `${params}%`,
                },
                data: [{ value: value, name: "" }],
            },
        ],
    };

    return (
        <div className="bg-white rounded-xl p-4 shadow-sm border border-light-300">
            <ReactECharts option={option} style={{ height }} />
        </div>
    );
}