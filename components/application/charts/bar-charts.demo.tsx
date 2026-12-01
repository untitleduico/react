"use client";

import {
    Bar,
    CartesianGrid,
    Cell,
    ComposedChart,
    Label,
    Legend,
    Line,
    BarChart as RechartsBarChart,
    ReferenceLine,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    useYAxisScale,
} from "recharts";
import { ChartLegendContent, ChartTooltipContent, selectEvenlySpacedItems } from "@/components/application/charts/charts-base";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import { cx } from "@/utils/cx";

const barData = [
    // collapse-start
    {
        month: new Date(2026, 0, 1),
        A: 300,
        B: 200,
        C: 350,
    },
    {
        month: new Date(2026, 1, 1),
        A: 320,
        B: 300,
        C: 300,
    },
    {
        month: new Date(2026, 2, 1),
        A: 300,
        B: 200,
        C: 240,
    },
    {
        month: new Date(2026, 3, 1),
        A: 240,
        B: 300,
        C: 280,
    },
    {
        month: new Date(2026, 4, 1),
        A: 320,
        B: 280,
        C: 100,
    },
    {
        month: new Date(2026, 5, 1),
        A: 330,
        B: 300,
        C: 130,
    },
    {
        month: new Date(2026, 6, 1),
        A: 300,
        B: 200,
        C: 100,
    },
    {
        month: new Date(2026, 7, 1),
        A: 350,
        B: 300,
        C: 200,
    },
    {
        month: new Date(2026, 8, 1),
        A: 300,
        B: 200,
        C: 100,
    },
    {
        month: new Date(2026, 9, 1),
        A: 200,
        B: 300,
        C: 280,
    },
    {
        month: new Date(2026, 10, 1),
        A: 240,
        B: 300,
        C: 300,
    },
    {
        month: new Date(2026, 11, 1),
        A: 200,
        B: 400,
        C: 350,
    },
    // collapse-end
];

const weeklyData = [
    // collapse-start
    { A: 633, B: 190, date: "2026-01-01" },
    { A: 443, B: 228, date: "2026-01-08" },
    { A: 506, B: 225, date: "2026-01-15" },
    { A: 316, B: 227, date: "2026-01-22" },
    { A: 760, B: 209, date: "2026-01-29" },
    { A: 950, B: 220, date: "2026-02-05" },
    { A: 760, B: 224, date: "2026-02-12" },
    { A: 570, B: 279, date: "2026-02-19" },
    { A: 253, B: 296, date: "2026-02-26" },
    { A: 380, B: 263, date: "2026-03-05" },
    { A: 443, B: 333, date: "2026-03-12" },
    { A: 443, B: 306, date: "2026-03-19" },
    { A: 316, B: 315, date: "2026-03-26" },
    { A: 190, B: 325, date: "2026-04-02" },
    { A: 380, B: 367, date: "2026-04-09" },
    { A: 506, B: 372, date: "2026-04-16" },
    { A: 443, B: 374, date: "2026-04-23" },
    { A: 696, B: 278, date: "2026-04-30" },
    { A: 950, B: 258, date: "2026-05-07" },
    { A: 633, B: 357, date: "2026-05-14" },
    { A: 570, B: 372, date: "2026-05-21" },
    { A: 253, B: 404, date: "2026-05-28" },
    { A: 316, B: 314, date: "2026-06-04" },
    { A: 380, B: 359, date: "2026-06-11" },
    { A: 253, B: 400, date: "2026-06-18" },
    { A: 190, B: 381, date: "2026-06-25" },
    { A: 316, B: 427, date: "2026-07-02" },
    { A: 633, B: 371, date: "2026-07-09" },
    { A: 570, B: 382, date: "2026-07-16" },
    { A: 760, B: 383, date: "2026-07-23" },
    { A: 950, B: 361, date: "2026-07-30" },
    { A: 696, B: 405, date: "2026-08-06" },
    { A: 570, B: 400, date: "2026-08-13" },
    { A: 443, B: 391, date: "2026-08-20" },
    { A: 316, B: 425, date: "2026-08-27" },
    { A: 253, B: 406, date: "2026-09-03" },
    { A: 380, B: 472, date: "2026-09-10" },
    { A: 633, B: 477, date: "2026-09-17" },
    { A: 570, B: 465, date: "2026-09-24" },
    { A: 443, B: 488, date: "2026-10-01" },
    { A: 380, B: 501, date: "2026-10-08" },
    { A: 316, B: 615, date: "2026-10-15" },
    { A: 570, B: 612, date: "2026-10-22" },
    { A: 506, B: 673, date: "2026-10-29" },
    { A: 443, B: 630, date: "2026-11-05" },
    { A: 760, B: 630, date: "2026-11-12" },
    { A: 443, B: 597, date: "2026-11-19" },
    { A: 506, B: 572, date: "2026-11-26" },
    { A: 316, B: 636, date: "2026-12-03" },
    { A: 633, B: 664, date: "2026-12-10" },
    { A: 380, B: 742, date: "2026-12-17" },
    { A: 633, B: 808, date: "2026-12-24" },
    // collapse-end
];

const goalData = [
    // collapse-start
    { month: new Date(2025, 0, 1), A: 310 },
    { month: new Date(2025, 1, 1), A: 480 },
    { month: new Date(2025, 2, 1), A: 330 },
    { month: new Date(2025, 3, 1), A: 350 },
    { month: new Date(2025, 4, 1), A: 440 },
    { month: new Date(2025, 5, 1), A: 460 },
    { month: new Date(2025, 6, 1), A: 420 },
    { month: new Date(2025, 7, 1), A: 430 },
    { month: new Date(2025, 8, 1), A: 520 },
    { month: new Date(2025, 9, 1), A: 550 },
    { month: new Date(2025, 10, 1), A: 450 },
    { month: new Date(2025, 11, 1), A: 540 },
    { month: new Date(2026, 0, 1), A: 650 },
    { month: new Date(2026, 1, 1), A: 560 },
    { month: new Date(2026, 2, 1), A: 500 },
    { month: new Date(2026, 3, 1), A: 690 },
    { month: new Date(2026, 4, 1), A: 740 },
    { month: new Date(2026, 5, 1), A: 600 },
    { month: new Date(2026, 6, 1), A: 670 },
    { month: new Date(2026, 7, 1), A: 810 },
    { month: new Date(2026, 8, 1), A: 840 },
    { month: new Date(2026, 9, 1), A: 730 },
    { month: new Date(2026, 10, 1), A: 770 },
    { month: new Date(2026, 11, 1), A: 970 },
    // collapse-end
];

// Response times in 64 buckets of 10ms, shaped like a bell curve.
const histogramData = Array.from({ length: 64 }, (_, index) => ({
    bucket: index * 10,
    A: Math.round(20 + 980 * Math.exp(-((index - 32) ** 2) / 200)),
}));

const divergingData = [
    // collapse-start
    220, 430, 300, 290, 170, 130, 190, 140, 230, 310, 250, 120, -160, -150, -330, -390, -420, -370, -280, -80, -70, -20, -210, -200, 10, 40, 180, 360, 450, 380,
    300, 410, 90, 70, 60, -10, -70, 80, -90, -80,
    // collapse-end
].map((value, index) => ({ week: index + 1, A: value }));

// 30 days of daily numbers that rise through the month, with a small wave in each series.
const dailyData = Array.from({ length: 30 }, (_, index) => ({
    day: new Date(2026, 0, index + 1),
    A: Math.round(90 + index * 5 + 18 * Math.sin(index * 1.7)),
    B: Math.round(80 + index * 6 + 24 * Math.sin(index * 0.9 + 1)),
    C: Math.round(70 + index * 4 + 30 * Math.sin(index * 1.3 + 2)),
}));

// Two years of monthly numbers that grow a little faster every month.
const growthData = Array.from({ length: 24 }, (_, index) => ({
    month: new Date(2025, index, 1),
    A: Math.round(34 * 1.1 ** index + 6 * Math.sin(index * 1.9)),
    B: Math.round(26 * 1.1 ** index + 8 * Math.sin(index * 1.1 + 1)),
    C: Math.round(22 * 1.1 ** index + 6 * Math.sin(index * 1.5 + 2)),
}));

// Two years of monthly numbers that swing up and down.
const volatileData = Array.from({ length: 24 }, (_, index) => ({
    month: new Date(2025, index, 1),
    A: Math.round(560 + 340 * Math.sin(index * 1.1)),
    B: Math.round(420 + 250 * Math.sin(index * 1.1 + 0.4)),
    C: Math.round(280 + 160 * Math.sin(index * 1.1 + 0.9)),
}));

// A year of weekly numbers that grow a little faster every week.
const weeklyGrowthData = Array.from({ length: 52 }, (_, index) => ({
    date: new Date(2026, 0, 1 + index * 7).getTime(),
    A: Math.round(40 * 1.062 ** index + 14 * Math.sin(index * 2.3)),
    B: Math.round(60 * 1.052 ** index),
}));

interface StackedBarSegmentProps {
    /** The radius of the segment's top corners. */
    radius: number;
    /** The left edge of the segment. Recharts passes it to the `shape` of a `Bar`. */
    x?: number;
    /** The top edge of the segment. Recharts passes it to the `shape` of a `Bar`. */
    y?: number;
    /** The width of the segment. Recharts passes it to the `shape` of a `Bar`. */
    width?: number;
    /** The height of the segment. Recharts passes it to the `shape` of a `Bar`. */
    height?: number;
}

/**
 * A segment of a stacked bar that reaches down to the x-axis and has rounded top corners.
 * Each segment is drawn over the one stacked above it, which shows around those corners.
 */
const StackedBarSegment = ({ radius, x = 0, y = 0, width = 0, height = 0 }: StackedBarSegmentProps) => {
    const yScale = useYAxisScale();
    const baseline = yScale?.(0) ?? y + height;
    const r = Math.max(0, Math.min(radius, width / 2, baseline - y));

    return (
        <path
            d={`M${x},${baseline} V${y + r} a${r},${r} 0 0 1 ${r},${-r} H${x + width - r} a${r},${r} 0 0 1 ${r},${r} V${baseline} Z`}
            fill="currentColor"
            className="recharts-rectangle"
        />
    );
};

export const BarChart = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-700",
        B: "text-utility-brand-500",
        C: "text-utility-neutral-200",
    };

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-60!">
            <RechartsBarChart data={barData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                <Legend
                    verticalAlign="top"
                    align="right"
                    layout={isDesktop ? "vertical" : "horizontal"}
                    content={<ChartLegendContent className={cx("-translate-y-2.75", isDesktop && "pl-3")} />}
                />

                <XAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickMargin={7.35}
                    height={52.5}
                    interval="preserveStartEnd"
                    dataKey="month"
                    tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                >
                    {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                    <Label value="Month" fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24} />
                </XAxis>

                <YAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickCount={6}
                    width={isDesktop ? 68 : 70}
                    interval="preserveStartEnd"
                    tickFormatter={(value) => Number(value).toLocaleString()}
                >
                    <Label
                        value="Active users"
                        fill="currentColor"
                        className="text-xs! font-medium"
                        style={{ textAnchor: "middle" }}
                        angle={-90}
                        position="insideLeft"
                        offset={9}
                        // The label is centered on the chart's height above the x-axis label, not on the plot.
                        viewBox={{ x: 0, y: 0, width: 0, height: 216 }}
                    />
                </YAxis>

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    formatter={(value) => Number(value).toLocaleString()}
                    labelFormatter={(value) => new Date(value as string | number | Date).toLocaleDateString(undefined, { month: "short", year: "numeric" })}
                    cursor={{
                        className: "fill-utility-neutral-200/20",
                    }}
                />

                {/* The first series is drawn last (highest `zIndex`), so each segment covers the lower part of the one above it. */}
                <Bar
                    isAnimationActive={false}
                    className={colors["A"]}
                    dataKey="A"
                    name="Series 1"
                    stackId="a"
                    fill="currentColor"
                    maxBarSize={isDesktop ? 32 : 16}
                    zIndex={302}
                    shape={<StackedBarSegment radius={isDesktop ? 6 : 0} />}
                />
                <Bar
                    isAnimationActive={false}
                    className={colors["B"]}
                    dataKey="B"
                    name="Series 2"
                    stackId="a"
                    fill="currentColor"
                    maxBarSize={isDesktop ? 32 : 16}
                    zIndex={301}
                    shape={<StackedBarSegment radius={isDesktop ? 6 : 0} />}
                />
                <Bar
                    isAnimationActive={false}
                    className={colors["C"]}
                    dataKey="C"
                    name="Series 3"
                    stackId="a"
                    fill="currentColor"
                    maxBarSize={isDesktop ? 32 : 16}
                    zIndex={300}
                    shape={<StackedBarSegment radius={isDesktop ? 6 : 4} />}
                />
            </RechartsBarChart>
        </ResponsiveContainer>
    );
};

export const BarChart02 = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-brand-400",
    };

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-60!">
            <ComposedChart data={weeklyData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                <XAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickMargin={7.35}
                    height={52.5}
                    interval="preserveStartEnd"
                    dataKey="date"
                    tickFormatter={(value) => new Date(value).toLocaleDateString(undefined, { month: "short" })}
                    ticks={selectEvenlySpacedItems(weeklyData, 12).map((item) => item.date)}
                >
                    {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                    <Label value="Month" fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24} />
                </XAxis>

                <YAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickCount={6}
                    width={isDesktop ? 68 : 70}
                    interval="preserveStartEnd"
                    tickFormatter={(value) => Number(value).toLocaleString()}
                >
                    <Label
                        value="Active users"
                        fill="currentColor"
                        className="text-xs! font-medium"
                        style={{ textAnchor: "middle" }}
                        angle={-90}
                        position="insideLeft"
                        offset={9}
                        // The label is centered on the chart's height above the x-axis label, not on the plot.
                        viewBox={{ x: 0, y: 0, width: 0, height: 216 }}
                    />
                </YAxis>

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    formatter={(value) => Number(value).toLocaleString()}
                    // Custom label formatter to show the week range
                    labelFormatter={(value) => {
                        const date = new Date(value as string | number | Date);
                        const endDate = new Date(date);
                        endDate.setDate(date.getDate() + 6); // Set end date to 7 days after start date

                        // If the start and end dates are in the same month, shorten the label (Jun 1-7, 2026)
                        if (date.getMonth() === endDate.getMonth()) {
                            return `${date.toLocaleDateString(undefined, { month: "long" })} ${date.getDate()}-${endDate.getDate()}, ${endDate.getFullYear()}`;
                        }

                        // Otherwise, show the full month range (May 30 - Jun 5, 2026)
                        return `${date.toLocaleDateString(undefined, { month: "short", day: "numeric" })} - ${endDate.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`;
                    }}
                    cursor={{
                        className: "fill-utility-neutral-200/20",
                    }}
                />

                <Bar
                    isAnimationActive={false}
                    className={colors["A"]}
                    name="Mobile"
                    dataKey="A"
                    fill="currentColor"
                    maxBarSize={12}
                    radius={isDesktop ? [4, 4, 0, 0] : [2, 2, 0, 0]}
                />
                <Line
                    isAnimationActive={false}
                    className={colors["B"]}
                    dataKey="B"
                    name="Desktop"
                    type="monotone"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeDasharray={isDesktop ? "0.1 8" : "0.1 6"}
                    strokeLinecap="round"
                    activeDot={false}
                    dot={false}
                />
            </ComposedChart>
        </ResponsiveContainer>
    );
};

export const BarChart03 = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-brand-400",
    };

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-60!">
            <ComposedChart data={weeklyData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                <XAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickMargin={7.35}
                    height={52.5}
                    interval="preserveStartEnd"
                    dataKey="date"
                    tickFormatter={(value) => new Date(value).toLocaleDateString(undefined, { month: "short" })}
                    ticks={selectEvenlySpacedItems(weeklyData, 12).map((item) => item.date)}
                >
                    {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                    <Label value="Month" fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24} />
                </XAxis>

                <YAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickCount={6}
                    width={isDesktop ? 68 : 70}
                    interval="preserveStartEnd"
                    tickFormatter={(value) => Number(value).toLocaleString()}
                >
                    <Label
                        value="Active users"
                        fill="currentColor"
                        className="text-xs! font-medium"
                        style={{ textAnchor: "middle" }}
                        angle={-90}
                        position="insideLeft"
                        offset={9}
                        // The label is centered on the chart's height above the x-axis label, not on the plot.
                        viewBox={{ x: 0, y: 0, width: 0, height: 216 }}
                    />
                </YAxis>

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    formatter={(value) => Number(value).toLocaleString()}
                    // Custom label formatter to show the week range
                    labelFormatter={(value) => {
                        const date = new Date(value as string | number | Date);
                        const endDate = new Date(date);
                        endDate.setDate(date.getDate() + 6); // Set end date to 7 days after start date

                        // If the start and end dates are in the same month, shorten the label (Jun 1-7, 2026)
                        if (date.getMonth() === endDate.getMonth()) {
                            return `${date.toLocaleDateString(undefined, { month: "long" })} ${date.getDate()}-${endDate.getDate()}, ${endDate.getFullYear()}`;
                        }

                        // Otherwise, show the full month range (May 30 - Jun 5, 2026)
                        return `${date.toLocaleDateString(undefined, { month: "short", day: "numeric" })} - ${endDate.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`;
                    }}
                    cursor={{
                        className: "fill-utility-neutral-200/20",
                    }}
                />

                <Bar
                    isAnimationActive={false}
                    className={colors["A"]}
                    name="Mobile"
                    dataKey="A"
                    fill="currentColor"
                    maxBarSize={8}
                    radius={isDesktop ? [4, 4, 0, 0] : [2, 2, 0, 0]}
                />
                <Line
                    isAnimationActive={false}
                    className={colors["B"]}
                    dataKey="B"
                    name="Desktop"
                    type="monotone"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeDasharray={isDesktop ? "0.1 8" : "0.1 6"}
                    strokeLinecap="round"
                    activeDot={false}
                    dot={false}
                />
            </ComposedChart>
        </ResponsiveContainer>
    );
};

export const BarChartGrouped = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-700",
        B: "text-utility-brand-500",
        C: "text-utility-neutral-200",
    };

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-60!">
            <RechartsBarChart
                data={barData}
                className="text-tertiary [&_.recharts-text]:text-xs"
                margin={{ top: 11, right: 0, bottom: 0, left: 0 }}
                barGap={isDesktop ? 4 : 1}
            >
                <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                <Legend
                    verticalAlign="top"
                    align="right"
                    layout={isDesktop ? "vertical" : "horizontal"}
                    content={<ChartLegendContent className={cx("-translate-y-2.75", isDesktop && "pl-3")} />}
                />

                <XAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickMargin={7.35}
                    height={52.5}
                    interval="preserveStartEnd"
                    dataKey="month"
                    tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                >
                    {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                    <Label value="Month" fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24} />
                </XAxis>

                <YAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickCount={6}
                    width={isDesktop ? 68 : 70}
                    interval="preserveStartEnd"
                    tickFormatter={(value) => Number(value).toLocaleString()}
                >
                    <Label
                        value="Active users"
                        fill="currentColor"
                        className="text-xs! font-medium"
                        style={{ textAnchor: "middle" }}
                        angle={-90}
                        position="insideLeft"
                        offset={9}
                        // The label is centered on the chart's height above the x-axis label, not on the plot.
                        viewBox={{ x: 0, y: 0, width: 0, height: 216 }}
                    />
                </YAxis>

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    formatter={(value) => Number(value).toLocaleString()}
                    labelFormatter={(value) => new Date(value as string | number | Date).toLocaleDateString(undefined, { month: "short", year: "numeric" })}
                    cursor={{
                        className: "fill-utility-neutral-200/20",
                    }}
                />

                <Bar
                    isAnimationActive={false}
                    className={colors["A"]}
                    dataKey="A"
                    name="Series 1"
                    fill="currentColor"
                    barSize={isDesktop ? 14 : 5}
                    radius={isDesktop ? [4, 4, 0, 0] : [2, 2, 0, 0]}
                />
                <Bar
                    isAnimationActive={false}
                    className={colors["B"]}
                    dataKey="B"
                    name="Series 2"
                    fill="currentColor"
                    barSize={isDesktop ? 14 : 5}
                    radius={isDesktop ? [4, 4, 0, 0] : [2, 2, 0, 0]}
                />
                <Bar
                    isAnimationActive={false}
                    className={colors["C"]}
                    dataKey="C"
                    name="Series 3"
                    fill="currentColor"
                    barSize={isDesktop ? 14 : 5}
                    radius={isDesktop ? [4, 4, 0, 0] : [2, 2, 0, 0]}
                />
            </RechartsBarChart>
        </ResponsiveContainer>
    );
};

export const BarChartCombo = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        B: "text-utility-neutral-200",
    };

    // Small screens show the last 26 weeks.
    const data = isDesktop ? weeklyData : weeklyData.slice(-26);

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-60!">
            <ComposedChart data={data} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                <XAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickMargin={7.35}
                    height={52.5}
                    interval="preserveStartEnd"
                    dataKey="date"
                    tickFormatter={(value) => new Date(value).toLocaleDateString(undefined, { month: "short" })}
                    ticks={selectEvenlySpacedItems(data, isDesktop ? 12 : 6).map((item) => item.date)}
                >
                    {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                    <Label value="Month" fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24} />
                </XAxis>

                <YAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickCount={6}
                    width={isDesktop ? 68 : 70}
                    interval="preserveStartEnd"
                    tickFormatter={(value) => Number(value).toLocaleString()}
                >
                    <Label
                        value="Active users"
                        fill="currentColor"
                        className="text-xs! font-medium"
                        style={{ textAnchor: "middle" }}
                        angle={-90}
                        position="insideLeft"
                        offset={9}
                        // The label is centered on the chart's height above the x-axis label, not on the plot.
                        viewBox={{ x: 0, y: 0, width: 0, height: 216 }}
                    />
                </YAxis>

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    formatter={(value) => Number(value).toLocaleString()}
                    // Custom label formatter to show the week range
                    labelFormatter={(value) => {
                        const date = new Date(value as string | number | Date);
                        const endDate = new Date(date);
                        endDate.setDate(date.getDate() + 6); // Set end date to 7 days after start date

                        // If the start and end dates are in the same month, shorten the label (Jun 1-7, 2026)
                        if (date.getMonth() === endDate.getMonth()) {
                            return `${date.toLocaleDateString(undefined, { month: "long" })} ${date.getDate()}-${endDate.getDate()}, ${endDate.getFullYear()}`;
                        }

                        // Otherwise, show the full month range (May 30 - Jun 5, 2026)
                        return `${date.toLocaleDateString(undefined, { month: "short", day: "numeric" })} - ${endDate.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`;
                    }}
                    cursor={{
                        className: "fill-utility-neutral-200/20",
                    }}
                />

                <Bar
                    isAnimationActive={false}
                    className={colors["B"]}
                    dataKey="B"
                    name="Desktop"
                    fill="currentColor"
                    maxBarSize={isDesktop ? 10 : 6}
                    radius={isDesktop ? [4, 4, 0, 0] : [2, 2, 0, 0]}
                />
                {/* The line follows the tops of the bars, so it stays out of the legend and the tooltip. */}
                <Line
                    isAnimationActive={false}
                    className="text-utility-brand-600"
                    dataKey="B"
                    type="linear"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    legendType="none"
                    tooltipType="none"
                    activeDot={false}
                    dot={false}
                />
            </ComposedChart>
        </ResponsiveContainer>
    );
};

export const BarChartGoal = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
    };

    const goal = 800;
    // Small screens show the last 12 months.
    const data = isDesktop ? goalData : goalData.slice(-12);

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-60!">
            <RechartsBarChart
                data={data}
                className="text-tertiary [&_.recharts-text]:text-xs"
                margin={{ top: 11, right: 0, bottom: 0, left: 0 }}
                barCategoryGap={isDesktop ? 8 : 4}
            >
                <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                <XAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickMargin={7.35}
                    height={52.5}
                    interval="preserveStartEnd"
                    dataKey="month"
                    tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                >
                    {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                    <Label value="Month" fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24} />
                </XAxis>

                <YAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickCount={6}
                    width={isDesktop ? 68 : 70}
                    interval="preserveStartEnd"
                    tickFormatter={(value) => Number(value).toLocaleString()}
                >
                    <Label
                        value="Active users"
                        fill="currentColor"
                        className="text-xs! font-medium"
                        style={{ textAnchor: "middle" }}
                        angle={-90}
                        position="insideLeft"
                        offset={9}
                        // The label is centered on the chart's height above the x-axis label, not on the plot.
                        viewBox={{ x: 0, y: 0, width: 0, height: 216 }}
                    />
                </YAxis>

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    formatter={(value) => Number(value).toLocaleString()}
                    labelFormatter={(value) => new Date(value as string | number | Date).toLocaleDateString(undefined, { month: "short", year: "numeric" })}
                    cursor={{
                        className: "fill-utility-neutral-200/20",
                    }}
                />

                <Bar isAnimationActive={false} dataKey="A" name="Active users" fill="currentColor" radius={isDesktop ? [6, 6, 0, 0] : [4, 4, 0, 0]}>
                    {/* The latest month is highlighted. */}
                    {data.map((item, index) => (
                        <Cell key={item.month.getTime()} className={index === data.length - 1 ? colors["A"] : "text-utility-neutral-200"} />
                    ))}
                </Bar>

                <ReferenceLine
                    y={goal}
                    stroke="currentColor"
                    className="text-utility-brand-600"
                    strokeWidth={2}
                    strokeDasharray={isDesktop ? "0.1 8" : "0.1 6"}
                    strokeLinecap="round"
                />
            </RechartsBarChart>
        </ResponsiveContainer>
    );
};

export const BarChartTrack = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
    };

    // Small screens show the last 26 weeks.
    const data = isDesktop ? weeklyData : weeklyData.slice(-26);

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-60!">
            <RechartsBarChart data={data} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                <XAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickMargin={7.35}
                    height={52.5}
                    interval="preserveStartEnd"
                    dataKey="date"
                    tickFormatter={(value) => new Date(value).toLocaleDateString(undefined, { month: "short" })}
                    ticks={selectEvenlySpacedItems(data, isDesktop ? 12 : 6).map((item) => item.date)}
                >
                    {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                    <Label value="Month" fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24} />
                </XAxis>

                <YAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickCount={6}
                    width={isDesktop ? 68 : 70}
                    interval="preserveStartEnd"
                    tickFormatter={(value) => Number(value).toLocaleString()}
                    domain={[0, 1000]}
                >
                    <Label
                        value="Active users"
                        fill="currentColor"
                        className="text-xs! font-medium"
                        style={{ textAnchor: "middle" }}
                        angle={-90}
                        position="insideLeft"
                        offset={9}
                        // The label is centered on the chart's height above the x-axis label, not on the plot.
                        viewBox={{ x: 0, y: 0, width: 0, height: 216 }}
                    />
                </YAxis>

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    formatter={(value) => Number(value).toLocaleString()}
                    // Custom label formatter to show the week range
                    labelFormatter={(value) => {
                        const date = new Date(value as string | number | Date);
                        const endDate = new Date(date);
                        endDate.setDate(date.getDate() + 6); // Set end date to 7 days after start date

                        // If the start and end dates are in the same month, shorten the label (Jun 1-7, 2026)
                        if (date.getMonth() === endDate.getMonth()) {
                            return `${date.toLocaleDateString(undefined, { month: "long" })} ${date.getDate()}-${endDate.getDate()}, ${endDate.getFullYear()}`;
                        }

                        // Otherwise, show the full month range (May 30 - Jun 5, 2026)
                        return `${date.toLocaleDateString(undefined, { month: "short", day: "numeric" })} - ${endDate.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`;
                    }}
                    cursor={{
                        className: "fill-utility-neutral-200/20",
                    }}
                />

                <Bar
                    isAnimationActive={false}
                    className={colors["A"]}
                    dataKey="A"
                    name="Mobile"
                    fill="currentColor"
                    maxBarSize={isDesktop ? 12 : 8}
                    radius={isDesktop ? 6 : 4}
                    background={{ className: "fill-utility-neutral-100", radius: isDesktop ? 6 : 4 }}
                />
            </RechartsBarChart>
        </ResponsiveContainer>
    );
};

export const BarChartHistogram = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
    };

    const selectedRange = { from: 230, to: 410 };

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-60!">
            <RechartsBarChart
                data={isDesktop ? histogramData : histogramData.filter((_, index) => index % 2 === 0)}
                className="text-tertiary [&_.recharts-text]:text-xs"
                margin={{ top: 11, right: 0, bottom: 0, left: 0 }}
                barCategoryGap={isDesktop ? 2 : 1}
            >
                <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                <XAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickMargin={7.35}
                    height={52.5}
                    interval="preserveStartEnd"
                    dataKey="bucket"
                    tickFormatter={(value) => `${value}ms`}
                >
                    {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                    <Label value="Response time" fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24} />
                </XAxis>

                <YAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickCount={6}
                    width={isDesktop ? 68 : 70}
                    interval="preserveStartEnd"
                    tickFormatter={(value) => Number(value).toLocaleString()}
                >
                    <Label
                        value="Requests"
                        fill="currentColor"
                        className="text-xs! font-medium"
                        style={{ textAnchor: "middle" }}
                        angle={-90}
                        position="insideLeft"
                        offset={9}
                        // The label is centered on the chart's height above the x-axis label, not on the plot.
                        viewBox={{ x: 0, y: 0, width: 0, height: 216 }}
                    />
                </YAxis>

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    formatter={(value) => Number(value).toLocaleString()}
                    labelFormatter={(value) => `${value}-${Number(value) + 10}ms`}
                    cursor={{
                        className: "fill-utility-neutral-200/20",
                    }}
                />

                <Bar isAnimationActive={false} dataKey="A" name="Requests" fill="currentColor" radius={isDesktop ? [3, 3, 0, 0] : [2, 2, 0, 0]}>
                    {/* The buckets inside the selected range are highlighted. */}
                    {histogramData.map((item) => (
                        <Cell
                            key={item.bucket}
                            className={item.bucket >= selectedRange.from && item.bucket < selectedRange.to ? colors["A"] : "text-utility-neutral-200"}
                        />
                    ))}
                </Bar>
            </RechartsBarChart>
        </ResponsiveContainer>
    );
};

export const BarChartDiverging = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
    };

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-60!">
            <RechartsBarChart
                data={isDesktop ? divergingData : divergingData.slice(-20)}
                className="text-tertiary [&_.recharts-text]:text-xs"
                margin={{ top: 11, right: 0, bottom: 0, left: 0 }}
                barCategoryGap={isDesktop ? 4 : 2}
            >
                <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                <XAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickMargin={7.35}
                    height={52.5}
                    interval="preserveStartEnd"
                    dataKey="week"
                    tickFormatter={(value) => `W${value}`}
                >
                    {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                    <Label value="Week" fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24} />
                </XAxis>

                <YAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickCount={6}
                    width={isDesktop ? 68 : 70}
                    interval="preserveStartEnd"
                    tickFormatter={(value) => Number(value).toLocaleString()}
                >
                    <Label
                        value="Net change"
                        fill="currentColor"
                        className="text-xs! font-medium"
                        style={{ textAnchor: "middle" }}
                        angle={-90}
                        position="insideLeft"
                        offset={9}
                        // The label is centered on the chart's height above the x-axis label, not on the plot.
                        viewBox={{ x: 0, y: 0, width: 0, height: 216 }}
                    />
                </YAxis>

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    formatter={(value) => Number(value).toLocaleString()}
                    labelFormatter={(value) => `Week ${value}`}
                    cursor={{
                        className: "fill-utility-neutral-200/20",
                    }}
                />

                {/* The radius is applied to the end of the bar that is away from zero. */}
                <Bar isAnimationActive={false} dataKey="A" name="Net change" fill="currentColor" radius={isDesktop ? [4, 4, 0, 0] : [2, 2, 0, 0]}>
                    {divergingData.map((item) => (
                        <Cell key={item.week} className={item.A >= 0 ? colors["A"] : "text-utility-neutral-300"} />
                    ))}
                </Bar>
            </RechartsBarChart>
        </ResponsiveContainer>
    );
};

export const BarChartStacked02 = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-700",
        B: "text-utility-brand-500",
        C: "text-utility-neutral-200",
    };

    // Small screens show every second day.
    const data = isDesktop ? dailyData : dailyData.filter((_, index) => index % 2 === 0);

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-60!">
            <RechartsBarChart data={data} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                <Legend
                    verticalAlign="top"
                    align="right"
                    layout={isDesktop ? "vertical" : "horizontal"}
                    content={<ChartLegendContent className={cx("-translate-y-2.75", isDesktop && "pl-3")} />}
                />

                <XAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickMargin={7.35}
                    height={52.5}
                    interval="preserveStartEnd"
                    dataKey="day"
                    tickFormatter={(value) => value.getDate()}
                >
                    {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                    <Label value="January" fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24} />
                </XAxis>

                <YAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickCount={6}
                    width={isDesktop ? 68 : 70}
                    interval="preserveStartEnd"
                    tickFormatter={(value) => Number(value).toLocaleString()}
                >
                    <Label
                        value="Active users"
                        fill="currentColor"
                        className="text-xs! font-medium"
                        style={{ textAnchor: "middle" }}
                        angle={-90}
                        position="insideLeft"
                        offset={9}
                        // The label is centered on the chart's height above the x-axis label, not on the plot.
                        viewBox={{ x: 0, y: 0, width: 0, height: 216 }}
                    />
                </YAxis>

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    formatter={(value) => Number(value).toLocaleString()}
                    labelFormatter={(value) =>
                        new Date(value as string | number | Date).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
                    }
                    cursor={{
                        className: "fill-utility-neutral-200/20",
                    }}
                />

                {/* The first series is drawn last (highest `zIndex`), so each segment covers the lower part of the one above it. */}
                <Bar
                    isAnimationActive={false}
                    className={colors["A"]}
                    dataKey="A"
                    name="Series 1"
                    stackId="a"
                    fill="currentColor"
                    maxBarSize={isDesktop ? 20 : 12}
                    zIndex={302}
                    shape={<StackedBarSegment radius={isDesktop ? 6 : 0} />}
                />
                <Bar
                    isAnimationActive={false}
                    className={colors["B"]}
                    dataKey="B"
                    name="Series 2"
                    stackId="a"
                    fill="currentColor"
                    maxBarSize={isDesktop ? 20 : 12}
                    zIndex={301}
                    shape={<StackedBarSegment radius={isDesktop ? 6 : 0} />}
                />
                <Bar
                    isAnimationActive={false}
                    className={colors["C"]}
                    dataKey="C"
                    name="Series 3"
                    stackId="a"
                    fill="currentColor"
                    maxBarSize={isDesktop ? 20 : 12}
                    zIndex={300}
                    shape={<StackedBarSegment radius={isDesktop ? 6 : 4} />}
                />
            </RechartsBarChart>
        </ResponsiveContainer>
    );
};

export const BarChartStacked03 = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-700",
        B: "text-utility-brand-500",
        C: "text-utility-neutral-200",
    };

    // Small screens show the last 12 months.
    const data = isDesktop ? growthData : growthData.slice(-12);

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-60!">
            <RechartsBarChart data={data} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                <Legend
                    verticalAlign="top"
                    align="right"
                    layout={isDesktop ? "vertical" : "horizontal"}
                    content={<ChartLegendContent className={cx("-translate-y-2.75", isDesktop && "pl-3")} />}
                />

                <XAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickMargin={7.35}
                    height={52.5}
                    interval="preserveStartEnd"
                    dataKey="month"
                    tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                >
                    {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                    <Label value="Month" fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24} />
                </XAxis>

                <YAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickCount={6}
                    width={isDesktop ? 68 : 70}
                    interval="preserveStartEnd"
                    tickFormatter={(value) => Number(value).toLocaleString()}
                >
                    <Label
                        value="Active users"
                        fill="currentColor"
                        className="text-xs! font-medium"
                        style={{ textAnchor: "middle" }}
                        angle={-90}
                        position="insideLeft"
                        offset={9}
                        // The label is centered on the chart's height above the x-axis label, not on the plot.
                        viewBox={{ x: 0, y: 0, width: 0, height: 216 }}
                    />
                </YAxis>

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    formatter={(value) => Number(value).toLocaleString()}
                    labelFormatter={(value) => new Date(value as string | number | Date).toLocaleDateString(undefined, { month: "short", year: "numeric" })}
                    cursor={{
                        className: "fill-utility-neutral-200/20",
                    }}
                />

                {/* The first series is drawn last (highest `zIndex`), so each segment covers the lower part of the one above it. */}
                <Bar
                    isAnimationActive={false}
                    className={colors["A"]}
                    dataKey="A"
                    name="Series 1"
                    stackId="a"
                    fill="currentColor"
                    maxBarSize={isDesktop ? 24 : 16}
                    zIndex={302}
                    shape={<StackedBarSegment radius={isDesktop ? 6 : 0} />}
                />
                <Bar
                    isAnimationActive={false}
                    className={colors["B"]}
                    dataKey="B"
                    name="Series 2"
                    stackId="a"
                    fill="currentColor"
                    maxBarSize={isDesktop ? 24 : 16}
                    zIndex={301}
                    shape={<StackedBarSegment radius={isDesktop ? 6 : 0} />}
                />
                <Bar
                    isAnimationActive={false}
                    className={colors["C"]}
                    dataKey="C"
                    name="Series 3"
                    stackId="a"
                    fill="currentColor"
                    maxBarSize={isDesktop ? 24 : 16}
                    zIndex={300}
                    shape={<StackedBarSegment radius={isDesktop ? 6 : 4} />}
                />
            </RechartsBarChart>
        </ResponsiveContainer>
    );
};

export const BarChartGrouped02 = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-700",
        B: "text-utility-brand-500",
        C: "text-utility-neutral-200",
    };

    // Small screens show the last 12 months.
    const data = isDesktop ? volatileData : volatileData.slice(-12);

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-60!">
            <RechartsBarChart
                data={data}
                className="text-tertiary [&_.recharts-text]:text-xs"
                margin={{ top: 11, right: 0, bottom: 0, left: 0 }}
                barGap={isDesktop ? 2 : 1}
            >
                <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                <Legend
                    verticalAlign="top"
                    align="right"
                    layout={isDesktop ? "vertical" : "horizontal"}
                    content={<ChartLegendContent className={cx("-translate-y-2.75", isDesktop && "pl-3")} />}
                />

                <XAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickMargin={7.35}
                    height={52.5}
                    interval="preserveStartEnd"
                    dataKey="month"
                    tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                >
                    {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                    <Label value="Month" fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24} />
                </XAxis>

                <YAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickCount={6}
                    width={isDesktop ? 68 : 70}
                    interval="preserveStartEnd"
                    tickFormatter={(value) => Number(value).toLocaleString()}
                >
                    <Label
                        value="Active users"
                        fill="currentColor"
                        className="text-xs! font-medium"
                        style={{ textAnchor: "middle" }}
                        angle={-90}
                        position="insideLeft"
                        offset={9}
                        // The label is centered on the chart's height above the x-axis label, not on the plot.
                        viewBox={{ x: 0, y: 0, width: 0, height: 216 }}
                    />
                </YAxis>

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    formatter={(value) => Number(value).toLocaleString()}
                    labelFormatter={(value) => new Date(value as string | number | Date).toLocaleDateString(undefined, { month: "short", year: "numeric" })}
                    cursor={{
                        className: "fill-utility-neutral-200/20",
                    }}
                />

                <Bar
                    isAnimationActive={false}
                    className={colors["A"]}
                    dataKey="A"
                    name="Series 1"
                    fill="currentColor"
                    barSize={isDesktop ? 7 : 5}
                    radius={[2, 2, 0, 0]}
                />
                <Bar
                    isAnimationActive={false}
                    className={colors["B"]}
                    dataKey="B"
                    name="Series 2"
                    fill="currentColor"
                    barSize={isDesktop ? 7 : 5}
                    radius={[2, 2, 0, 0]}
                />
                <Bar
                    isAnimationActive={false}
                    className={colors["C"]}
                    dataKey="C"
                    name="Series 3"
                    fill="currentColor"
                    barSize={isDesktop ? 7 : 5}
                    radius={[2, 2, 0, 0]}
                />
            </RechartsBarChart>
        </ResponsiveContainer>
    );
};

export const BarChartGrouped03 = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-700",
        B: "text-utility-brand-500",
        C: "text-utility-neutral-200",
    };

    // Small screens show the last 12 months.
    const data = isDesktop ? growthData : growthData.slice(-12);

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-60!">
            <RechartsBarChart
                data={data}
                className="text-tertiary [&_.recharts-text]:text-xs"
                margin={{ top: 11, right: 0, bottom: 0, left: 0 }}
                barGap={isDesktop ? 2 : 1}
            >
                <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                <Legend
                    verticalAlign="top"
                    align="right"
                    layout={isDesktop ? "vertical" : "horizontal"}
                    content={<ChartLegendContent className={cx("-translate-y-2.75", isDesktop && "pl-3")} />}
                />

                <XAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickMargin={7.35}
                    height={52.5}
                    interval="preserveStartEnd"
                    dataKey="month"
                    tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                >
                    {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                    <Label value="Month" fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24} />
                </XAxis>

                <YAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickCount={6}
                    width={isDesktop ? 68 : 70}
                    interval="preserveStartEnd"
                    tickFormatter={(value) => Number(value).toLocaleString()}
                >
                    <Label
                        value="Active users"
                        fill="currentColor"
                        className="text-xs! font-medium"
                        style={{ textAnchor: "middle" }}
                        angle={-90}
                        position="insideLeft"
                        offset={9}
                        // The label is centered on the chart's height above the x-axis label, not on the plot.
                        viewBox={{ x: 0, y: 0, width: 0, height: 216 }}
                    />
                </YAxis>

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    formatter={(value) => Number(value).toLocaleString()}
                    labelFormatter={(value) => new Date(value as string | number | Date).toLocaleDateString(undefined, { month: "short", year: "numeric" })}
                    cursor={{
                        className: "fill-utility-neutral-200/20",
                    }}
                />

                <Bar
                    isAnimationActive={false}
                    className={colors["A"]}
                    dataKey="A"
                    name="Series 1"
                    fill="currentColor"
                    barSize={isDesktop ? 7 : 5}
                    radius={[2, 2, 0, 0]}
                />
                <Bar
                    isAnimationActive={false}
                    className={colors["B"]}
                    dataKey="B"
                    name="Series 2"
                    fill="currentColor"
                    barSize={isDesktop ? 7 : 5}
                    radius={[2, 2, 0, 0]}
                />
                <Bar
                    isAnimationActive={false}
                    className={colors["C"]}
                    dataKey="C"
                    name="Series 3"
                    fill="currentColor"
                    barSize={isDesktop ? 7 : 5}
                    radius={[2, 2, 0, 0]}
                />
            </RechartsBarChart>
        </ResponsiveContainer>
    );
};

export const BarChartSingle03 = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-brand-400",
    };

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-60!">
            <ComposedChart data={weeklyGrowthData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                <XAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickMargin={7.35}
                    height={52.5}
                    interval="preserveStartEnd"
                    dataKey="date"
                    tickFormatter={(value) => new Date(value).toLocaleDateString(undefined, { month: "short" })}
                    ticks={selectEvenlySpacedItems(weeklyGrowthData, 12).map((item) => item.date)}
                >
                    {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                    <Label value="Month" fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24} />
                </XAxis>

                <YAxis
                    fill="currentColor"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "currentColor" }}
                    tickCount={6}
                    width={isDesktop ? 68 : 70}
                    interval="preserveStartEnd"
                    tickFormatter={(value) => Number(value).toLocaleString()}
                >
                    <Label
                        value="Active users"
                        fill="currentColor"
                        className="text-xs! font-medium"
                        style={{ textAnchor: "middle" }}
                        angle={-90}
                        position="insideLeft"
                        offset={9}
                        // The label is centered on the chart's height above the x-axis label, not on the plot.
                        viewBox={{ x: 0, y: 0, width: 0, height: 216 }}
                    />
                </YAxis>

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    formatter={(value) => Number(value).toLocaleString()}
                    // Custom label formatter to show the week range
                    labelFormatter={(value) => {
                        const date = new Date(value as string | number | Date);
                        const endDate = new Date(date);
                        endDate.setDate(date.getDate() + 6); // Set end date to 7 days after start date

                        // If the start and end dates are in the same month, shorten the label (Jun 1-7, 2026)
                        if (date.getMonth() === endDate.getMonth()) {
                            return `${date.toLocaleDateString(undefined, { month: "long" })} ${date.getDate()}-${endDate.getDate()}, ${endDate.getFullYear()}`;
                        }

                        // Otherwise, show the full month range (May 30 - Jun 5, 2026)
                        return `${date.toLocaleDateString(undefined, { month: "short", day: "numeric" })} - ${endDate.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`;
                    }}
                    cursor={{
                        className: "fill-utility-neutral-200/20",
                    }}
                />

                <Bar
                    isAnimationActive={false}
                    className={colors["A"]}
                    name="Mobile"
                    dataKey="A"
                    fill="currentColor"
                    maxBarSize={8}
                    radius={isDesktop ? [4, 4, 0, 0] : [2, 2, 0, 0]}
                />
                <Line
                    isAnimationActive={false}
                    className={colors["B"]}
                    dataKey="B"
                    name="Desktop"
                    type="monotone"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeDasharray={isDesktop ? "0.1 8" : "0.1 6"}
                    strokeLinecap="round"
                    activeDot={false}
                    dot={false}
                />
            </ComposedChart>
        </ResponsiveContainer>
    );
};
