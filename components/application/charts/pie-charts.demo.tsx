"use client";

import { Legend, Pie, PieChart as RechartsPieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ChartLegendContent, ChartPieGapSector, ChartTooltipContent } from "@/components/application/charts/charts-base";

const pieChartData = [
    // collapse-start
    {
        name: "Series 1",
        value: 200,
        className: "text-utility-brand-600",
    },
    {
        name: "Series 2",
        value: 350,
        className: "text-utility-brand-500",
    },
    {
        name: "Series 3",
        value: 100,
        className: "text-utility-brand-400",
    },
    {
        name: "Series 4",
        value: 120,
        className: "text-utility-brand-300",
    },
    {
        name: "Series 5",
        value: 180,
        className: "text-utility-brand-200",
    },
    {
        name: "Series 6",
        value: 50,
        className: "text-utility-neutral-200",
    },
    // collapse-end
];

interface PieChartProps {
    data?: { name: string; value: number; className?: string }[];
}

export const PieChartXxs = ({ data = pieChartData }: PieChartProps) => {
    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} height={120} className="max-w-52.5">
            <RechartsPieChart
                margin={{
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                }}
            >
                {/* The legend starts where the pie ends. The 16px gap between them is the legend's own padding. */}
                <Legend verticalAlign="top" align="right" layout="vertical" wrapperStyle={{ left: 120, right: "auto" }} content={ChartLegendContent} />
                <Tooltip content={<ChartTooltipContent isPieChart />} />

                <Pie
                    isAnimationActive={false}
                    startAngle={-270}
                    endAngle={-630}
                    stroke="none"
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    fill="currentColor"
                    cx={60}
                    innerRadius={30}
                    outerRadius={60}
                />
            </RechartsPieChart>
        </ResponsiveContainer>
    );
};

export const PieChartXs = ({ data = pieChartData }: PieChartProps) => {
    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} height={160} className="max-w-62.5">
            <RechartsPieChart
                margin={{
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                }}
            >
                {/* The legend starts where the pie ends. The 16px gap between them is the legend's own padding. */}
                <Legend verticalAlign="top" align="right" layout="vertical" wrapperStyle={{ left: 160, right: "auto" }} content={ChartLegendContent} />
                <Tooltip content={<ChartTooltipContent isPieChart />} />

                <Pie
                    isAnimationActive={false}
                    startAngle={-270}
                    endAngle={-630}
                    stroke="none"
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    fill="currentColor"
                    cx={80}
                    innerRadius={40}
                    outerRadius={80}
                />
            </RechartsPieChart>
        </ResponsiveContainer>
    );
};

export const PieChartSm = ({ data = pieChartData }: PieChartProps) => {
    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} height={200} className="max-w-72.5">
            <RechartsPieChart
                margin={{
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                }}
            >
                {/* The legend starts where the pie ends. The 16px gap between them is the legend's own padding. */}
                <Legend verticalAlign="top" align="right" layout="vertical" wrapperStyle={{ left: 200, right: "auto" }} content={ChartLegendContent} />
                <Tooltip content={<ChartTooltipContent isPieChart />} />

                <Pie
                    isAnimationActive={false}
                    startAngle={-270}
                    endAngle={-630}
                    stroke="none"
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    fill="currentColor"
                    cx={100}
                    innerRadius={50}
                    outerRadius={100}
                />
            </RechartsPieChart>
        </ResponsiveContainer>
    );
};

export const PieChartMd = ({ data = pieChartData }: PieChartProps) => {
    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} height={240} className="max-w-96">
            <RechartsPieChart
                margin={{
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                }}
            >
                {/* The legend starts where the pie ends. The 16px gap between them is the legend's own padding. */}
                <Legend verticalAlign="top" align="right" layout="vertical" wrapperStyle={{ left: 240, right: "auto" }} content={ChartLegendContent} />
                <Tooltip content={<ChartTooltipContent isPieChart />} />

                <Pie
                    isAnimationActive={false}
                    startAngle={-270}
                    endAngle={-630}
                    stroke="none"
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    fill="currentColor"
                    cx={120}
                    innerRadius={60}
                    outerRadius={120}
                />
            </RechartsPieChart>
        </ResponsiveContainer>
    );
};

export const PieChartLg = ({ data = pieChartData }: PieChartProps) => {
    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} height={280} className="max-w-96">
            <RechartsPieChart
                margin={{
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                }}
            >
                {/* The legend starts where the pie ends. The 16px gap between them is the legend's own padding. */}
                <Legend verticalAlign="top" align="right" layout="vertical" wrapperStyle={{ left: 280, right: "auto" }} content={ChartLegendContent} />
                <Tooltip content={<ChartTooltipContent isPieChart />} />

                <Pie
                    isAnimationActive={false}
                    startAngle={-270}
                    endAngle={-630}
                    stroke="none"
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    fill="currentColor"
                    cx={140}
                    innerRadius={70}
                    outerRadius={140}
                />
            </RechartsPieChart>
        </ResponsiveContainer>
    );
};

export const PieChartGap = ({ data = pieChartData }: PieChartProps) => {
    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} height={160} className="max-w-62.5">
            <RechartsPieChart
                margin={{
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                }}
            >
                {/* The legend starts where the pie ends. The 16px gap between them is the legend's own padding. */}
                <Legend verticalAlign="top" align="right" layout="vertical" wrapperStyle={{ left: 160, right: "auto" }} content={ChartLegendContent} />
                <Tooltip content={<ChartTooltipContent isPieChart />} />

                <Pie
                    isAnimationActive={false}
                    startAngle={-270}
                    endAngle={-630}
                    stroke="none"
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    fill="currentColor"
                    cx={80}
                    innerRadius={40}
                    outerRadius={80}
                    shape={<ChartPieGapSector />}
                />
            </RechartsPieChart>
        </ResponsiveContainer>
    );
};

export const PieChartGapSolid = ({ data = pieChartData }: PieChartProps) => {
    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} height={160} className="max-w-62.5">
            <RechartsPieChart
                margin={{
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                }}
            >
                {/* The legend starts where the pie ends. The 16px gap between them is the legend's own padding. */}
                <Legend verticalAlign="top" align="right" layout="vertical" wrapperStyle={{ left: 160, right: "auto" }} content={ChartLegendContent} />
                <Tooltip content={<ChartTooltipContent isPieChart />} />

                <Pie
                    isAnimationActive={false}
                    startAngle={-270}
                    endAngle={-630}
                    stroke="none"
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    fill="currentColor"
                    cx={80}
                    innerRadius={0}
                    outerRadius={80}
                    shape={<ChartPieGapSector />}
                />
            </RechartsPieChart>
        </ResponsiveContainer>
    );
};
