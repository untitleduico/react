"use client";

import { useId } from "react";
import { Area, AreaChart, CartesianGrid, Label, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartActiveDot, ChartLegendContent, ChartMarker, ChartPixelArea, ChartTooltipContent } from "@/components/application/charts/charts-base";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import { cx } from "@/utils/cx";

const lineData = [
    // collapse-start
    {
        date: new Date(2026, 0, 1),
        A: 600,
        B: 400,
        C: 100,
    },
    {
        date: new Date(2026, 1, 1),
        A: 620,
        B: 405,
        C: 160,
    },
    {
        date: new Date(2026, 2, 1),
        A: 630,
        B: 400,
        C: 170,
    },
    {
        date: new Date(2026, 3, 1),
        A: 650,
        B: 410,
        C: 190,
    },
    {
        date: new Date(2026, 4, 1),
        A: 600,
        B: 320,
        C: 200,
    },
    {
        date: new Date(2026, 5, 1),
        A: 650,
        B: 430,
        C: 230,
    },
    {
        date: new Date(2026, 6, 1),
        A: 620,
        B: 400,
        C: 200,
    },
    {
        date: new Date(2026, 7, 1),
        A: 750,
        B: 540,
        C: 300,
    },
    {
        date: new Date(2026, 8, 1),
        A: 780,
        B: 490,
        C: 390,
    },
    {
        date: new Date(2026, 9, 1),
        A: 750,
        B: 450,
        C: 300,
    },
    {
        date: new Date(2026, 10, 1),
        A: 780,
        B: 480,
        C: 340,
    },
    {
        date: new Date(2026, 11, 1),
        A: 820,
        B: 500,
        C: 450,
    },
    // collapse-end
];

export const LineChart01 = () => {
    const id = useId();
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-brand-400",
        C: "text-utility-brand-700",
    };

    return (
        <div className="flex h-60 flex-col gap-2">
            <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-full">
                <AreaChart data={lineData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                    <defs>
                        <linearGradient id={`${id}-gradient`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="currentColor" className="text-utility-brand-600" stopOpacity="1" />
                            <stop offset="100%" stopColor="currentColor" className="text-utility-brand-600" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                    <Legend
                        align="right"
                        verticalAlign="top"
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
                        dataKey="date"
                        tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                        // The first label starts 16px from the left edge of the plot and the last one ends 24px from its right edge (0 and 8px on small screens).
                        padding={isDesktop ? { left: 26.5, right: 35.5 } : { left: 10.5, right: 19.5 }}
                    >
                        {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                        <Label fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24}>
                            Month
                        </Label>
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
                        cursor={<ChartMarker />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={cx(colors["A"], "[&_.recharts-area-area]:translate-y-1.5 [&_.recharts-area-area]:[clip-path:inset(0_0_6px_0)]")}
                        dataKey="A"
                        name="Series 1"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill={`url(#${id}-gradient)`}
                        fillOpacity={0.08}
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["B"]}
                        dataKey="B"
                        name="Series 2"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["C"]}
                        dataKey="C"
                        name="Series 3"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export const LineChart02 = () => {
    const id = useId();
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-brand-400",
        C: "text-utility-brand-700",
    };

    return (
        <div className="flex h-60 flex-col gap-2">
            <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-full">
                <AreaChart data={lineData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                    <defs>
                        <linearGradient id={`${id}-gradient`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="currentColor" className="text-utility-brand-600" stopOpacity="1" />
                            <stop offset="100%" stopColor="currentColor" className="text-utility-brand-600" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                    <Legend
                        align="right"
                        verticalAlign="top"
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
                        dataKey="date"
                        tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                        // The first label starts 16px from the left edge of the plot and the last one ends 24px from its right edge (0 and 8px on small screens).
                        padding={isDesktop ? { left: 26.5, right: 35.5 } : { left: 10.5, right: 19.5 }}
                    >
                        {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                        <Label fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24}>
                            Month
                        </Label>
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
                        cursor={<ChartMarker type="dash" />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={cx(colors["A"], "[&_.recharts-area-area]:translate-y-1.5 [&_.recharts-area-area]:[clip-path:inset(0_0_6px_0)]")}
                        dataKey="A"
                        name="Series 1"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill={`url(#${id}-gradient)`}
                        fillOpacity={0.05}
                        activeDot={<ChartActiveDot type="dash" />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["B"]}
                        dataKey="B"
                        name="Series 2"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        strokeDasharray="0.1 8"
                        strokeLinecap="round"
                        activeDot={<ChartActiveDot type="dash" />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["C"]}
                        dataKey="C"
                        name="Series 3"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        strokeDasharray="0.1 8"
                        strokeLinecap="round"
                        activeDot={<ChartActiveDot type="dash" />}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export const LineChart03 = () => {
    const id = useId();
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-brand-400",
        C: "text-utility-brand-700",
    };

    return (
        <div className="flex h-60 flex-col gap-2">
            <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-full">
                <AreaChart data={lineData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                    <defs>
                        <linearGradient id={`${id}-gradient`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="currentColor" className="text-utility-neutral-500" stopOpacity="1" />
                            <stop offset="100%" stopColor="currentColor" className="text-utility-neutral-500" stopOpacity="0" />
                        </linearGradient>

                        <pattern id={`${id}-lines`} width="8" height="8" patternUnits="userSpaceOnUse">
                            <line x1="0.5" y1="0" x2="0.5" y2="8" stroke="currentColor" className="text-utility-neutral-200" strokeWidth="1" />
                        </pattern>
                    </defs>

                    <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                    <Legend
                        align="right"
                        verticalAlign="top"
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
                        dataKey="date"
                        tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                        // The first label starts 16px from the left edge of the plot and the last one ends 24px from its right edge (0 and 8px on small screens).
                        padding={isDesktop ? { left: 26.5, right: 35.5 } : { left: 10.5, right: 19.5 }}
                    >
                        {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                        <Label fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24}>
                            Month
                        </Label>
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
                        cursor={<ChartMarker />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={cx(colors["A"], "[&_.recharts-area-area]:translate-y-1.5 [&_.recharts-area-area]:[clip-path:inset(0_0_6px_0)]")}
                        dataKey="A"
                        name="Series 1"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill={`url(#${id}-gradient)`}
                        fillOpacity={0.08}
                        activeDot={<ChartActiveDot />}
                    />

                    {/* The vertical lines are a second fill of the first series: they don't fade out with the gradient. */}
                    <Area
                        isAnimationActive={false}
                        className="[&_.recharts-area-area]:translate-y-1.5 [&_.recharts-area-area]:[clip-path:inset(0_0_6px_0)]"
                        dataKey="A"
                        type="monotone"
                        stroke="none"
                        fill={`url(#${id}-lines)`}
                        fillOpacity={1}
                        legendType="none"
                        tooltipType="none"
                        activeDot={false}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["B"]}
                        dataKey="B"
                        name="Series 2"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["C"]}
                        dataKey="C"
                        name="Series 3"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export const LineChart04 = () => {
    const id = useId();
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-neutral-500",
        C: "text-utility-neutral-400",
    };

    return (
        <div className="flex h-60 flex-col gap-2">
            <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-full">
                <AreaChart data={lineData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                    <defs>
                        <linearGradient id={`${id}-gradient`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="currentColor" className="text-utility-neutral-500" stopOpacity="1" />
                            <stop offset="100%" stopColor="currentColor" className="text-utility-neutral-500" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                    <Legend
                        align="right"
                        verticalAlign="top"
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
                        dataKey="date"
                        tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                        // The first label starts 16px from the left edge of the plot and the last one ends 24px from its right edge (0 and 8px on small screens).
                        padding={isDesktop ? { left: 26.5, right: 35.5 } : { left: 10.5, right: 19.5 }}
                    >
                        {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                        <Label fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24}>
                            Month
                        </Label>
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
                        cursor={<ChartMarker />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={cx(colors["A"], "[&_.recharts-area-area]:translate-y-1.5 [&_.recharts-area-area]:[clip-path:inset(0_0_6px_0)]")}
                        dataKey="A"
                        name="Series 1"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill={`url(#${id}-gradient)`}
                        fillOpacity={0.05}
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["B"]}
                        dataKey="B"
                        name="Series 2"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["C"]}
                        dataKey="C"
                        name="Series 3"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export const LineChart05 = () => {
    const id = useId();
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-neutral-500",
        C: "text-utility-neutral-400",
    };

    return (
        <div className="flex h-60 flex-col gap-2">
            <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-full">
                <AreaChart data={lineData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                    <defs>
                        <linearGradient id={`${id}-gradient`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="currentColor" className="text-utility-neutral-500" stopOpacity="1" />
                            <stop offset="100%" stopColor="currentColor" className="text-utility-neutral-500" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                    <Legend
                        align="right"
                        verticalAlign="top"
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
                        dataKey="date"
                        tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                        // The first label starts 16px from the left edge of the plot and the last one ends 24px from its right edge (0 and 8px on small screens).
                        padding={isDesktop ? { left: 26.5, right: 35.5 } : { left: 10.5, right: 19.5 }}
                    >
                        {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                        <Label fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24}>
                            Month
                        </Label>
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
                        cursor={<ChartMarker type="dash" />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={cx(colors["A"], "[&_.recharts-area-area]:translate-y-1.5 [&_.recharts-area-area]:[clip-path:inset(0_0_6px_0)]")}
                        dataKey="A"
                        name="Series 1"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill={`url(#${id}-gradient)`}
                        fillOpacity={0.05}
                        activeDot={<ChartActiveDot type="dash" />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["B"]}
                        dataKey="B"
                        name="Series 2"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        strokeDasharray="0.1 8"
                        strokeLinecap="round"
                        activeDot={<ChartActiveDot type="dash" />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["C"]}
                        dataKey="C"
                        name="Series 3"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        strokeDasharray="0.1 8"
                        strokeLinecap="round"
                        activeDot={<ChartActiveDot type="dash" />}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export const LineChartLegendTop = () => {
    const id = useId();
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-brand-400",
        C: "text-utility-brand-700",
    };

    return (
        <div className="flex h-60 flex-col gap-2">
            <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-full">
                <AreaChart data={lineData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                    <defs>
                        <linearGradient id={`${id}-gradient`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="currentColor" className="text-utility-brand-600" stopOpacity="1" />
                            <stop offset="100%" stopColor="currentColor" className="text-utility-brand-600" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                    <Legend align="right" verticalAlign="top" layout="horizontal" content={<ChartLegendContent className="-translate-y-2.75" />} />

                    <XAxis
                        fill="currentColor"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "currentColor" }}
                        tickMargin={7.35}
                        height={52.5}
                        interval="preserveStartEnd"
                        dataKey="date"
                        tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                        // The first label starts 16px from the left edge of the plot and the last one ends 24px from its right edge (0 and 8px on small screens).
                        padding={isDesktop ? { left: 26.5, right: 35.5 } : { left: 10.5, right: 19.5 }}
                    >
                        {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                        <Label fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24}>
                            Month
                        </Label>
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
                        cursor={<ChartMarker />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={cx(colors["A"], "[&_.recharts-area-area]:translate-y-1.5 [&_.recharts-area-area]:[clip-path:inset(0_0_6px_0)]")}
                        dataKey="A"
                        name="Series 1"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill={`url(#${id}-gradient)`}
                        fillOpacity={0.08}
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["B"]}
                        dataKey="B"
                        name="Series 2"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["C"]}
                        dataKey="C"
                        name="Series 3"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export const LineChartNoLegend = () => {
    const id = useId();
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-brand-400",
        C: "text-utility-brand-700",
    };

    return (
        <div className="flex h-60 flex-col gap-2">
            <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-full">
                <AreaChart data={lineData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                    <defs>
                        <linearGradient id={`${id}-gradient`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="currentColor" className="text-utility-brand-600" stopOpacity="1" />
                            <stop offset="100%" stopColor="currentColor" className="text-utility-brand-600" stopOpacity="0" />
                        </linearGradient>
                    </defs>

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
                        tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                        // The first label starts 16px from the left edge of the plot and the last one ends 24px from its right edge (0 and 8px on small screens).
                        padding={isDesktop ? { left: 26.5, right: 35.5 } : { left: 10.5, right: 19.5 }}
                    >
                        {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                        <Label fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24}>
                            Month
                        </Label>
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
                        cursor={<ChartMarker />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={cx(colors["A"], "[&_.recharts-area-area]:translate-y-1.5 [&_.recharts-area-area]:[clip-path:inset(0_0_6px_0)]")}
                        dataKey="A"
                        name="Series 1"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill={`url(#${id}-gradient)`}
                        fillOpacity={0.08}
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["B"]}
                        dataKey="B"
                        name="Series 2"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["C"]}
                        dataKey="C"
                        name="Series 3"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export const LineChartNoAxisLabels = () => {
    const id = useId();
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-brand-400",
        C: "text-utility-brand-700",
    };

    return (
        <div className="flex h-60 flex-col gap-2">
            <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-full">
                <AreaChart data={lineData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                    <defs>
                        <linearGradient id={`${id}-gradient`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="currentColor" className="text-utility-brand-600" stopOpacity="1" />
                            <stop offset="100%" stopColor="currentColor" className="text-utility-brand-600" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                    <Legend
                        align="right"
                        verticalAlign="top"
                        layout={isDesktop ? "vertical" : "horizontal"}
                        content={<ChartLegendContent className="-translate-y-2.75" />}
                    />

                    <XAxis
                        fill="currentColor"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "currentColor" }}
                        tickMargin={7.35}
                        height={26.5}
                        interval="preserveStartEnd"
                        dataKey="date"
                        tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                        // The first label starts 24px from the left edge of the plot and the last one ends 24px from its right edge (8px on small screens).
                        padding={isDesktop ? { left: 34.5, right: 35.5 } : { left: 18.5, right: 19.5 }}
                    />

                    {/* Without axis labels the y-axis shows no numbers either: it only spaces the grid lines. */}
                    <YAxis hide tickCount={6} />

                    <Tooltip
                        content={<ChartTooltipContent colors={colors} />}
                        formatter={(value) => Number(value).toLocaleString()}
                        labelFormatter={(value) => new Date(value as string | number | Date).toLocaleDateString(undefined, { month: "short", year: "numeric" })}
                        cursor={<ChartMarker />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={cx(colors["A"], "[&_.recharts-area-area]:translate-y-1.5 [&_.recharts-area-area]:[clip-path:inset(0_0_6px_0)]")}
                        dataKey="A"
                        name="Series 1"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill={`url(#${id}-gradient)`}
                        fillOpacity={0.08}
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["B"]}
                        dataKey="B"
                        name="Series 2"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["C"]}
                        dataKey="C"
                        name="Series 3"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export const LineChartPixel01 = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-brand-400",
        C: "text-utility-brand-700",
    };

    return (
        <div className="flex h-60 flex-col gap-2">
            <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-full">
                <AreaChart data={lineData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                    <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                    <Legend
                        align="right"
                        verticalAlign="top"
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
                        dataKey="date"
                        tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                        // The first label starts 16px from the left edge of the plot and the last one ends 24px from its right edge (0 and 8px on small screens).
                        padding={isDesktop ? { left: 26.5, right: 35.5 } : { left: 10.5, right: 19.5 }}
                    >
                        {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                        <Label fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24}>
                            Month
                        </Label>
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
                        cursor={<ChartMarker />}
                    />

                    {/* The pixels draw the first series. The area with the same `dataKey` has no line or fill: it puts the series in the legend and the tooltip, and draws the active dot. */}
                    <ChartPixelArea data={lineData} dataKey="A" xDataKey="date" className={colors["A"]} />
                    <Area
                        isAnimationActive={false}
                        className={colors["A"]}
                        dataKey="A"
                        name="Series 1"
                        type="linear"
                        stroke="none"
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["B"]}
                        dataKey="B"
                        name="Series 2"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["C"]}
                        dataKey="C"
                        name="Series 3"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export const LineChartPixel02 = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-brand-400",
        C: "text-utility-brand-700",
    };

    return (
        <div className="flex h-60 flex-col gap-2">
            <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-full">
                <AreaChart data={lineData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                    <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                    <Legend
                        align="right"
                        verticalAlign="top"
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
                        dataKey="date"
                        tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                        // The first label starts 16px from the left edge of the plot and the last one ends 24px from its right edge (0 and 8px on small screens).
                        padding={isDesktop ? { left: 26.5, right: 35.5 } : { left: 10.5, right: 19.5 }}
                    >
                        {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                        <Label fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24}>
                            Month
                        </Label>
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
                        cursor={<ChartMarker type="dash" />}
                    />

                    {/* The pixels draw the first series. The area with the same `dataKey` has no line or fill: it puts the series in the legend and the tooltip, and draws the active dot. */}
                    <ChartPixelArea data={lineData} dataKey="A" xDataKey="date" className={colors["A"]} />
                    <Area
                        isAnimationActive={false}
                        className={colors["A"]}
                        dataKey="A"
                        name="Series 1"
                        type="linear"
                        stroke="none"
                        fill="none"
                        activeDot={<ChartActiveDot type="dash" />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["B"]}
                        dataKey="B"
                        name="Series 2"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        strokeDasharray="0.1 8"
                        strokeLinecap="round"
                        activeDot={<ChartActiveDot type="dash" />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["C"]}
                        dataKey="C"
                        name="Series 3"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        strokeDasharray="0.1 8"
                        strokeLinecap="round"
                        activeDot={<ChartActiveDot type="dash" />}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export const LineChartPixel03 = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-brand-400",
        C: "text-utility-brand-700",
    };

    return (
        <div className="flex h-60 flex-col gap-2">
            <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-full">
                <AreaChart data={lineData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                    <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                    <Legend
                        align="right"
                        verticalAlign="top"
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
                        dataKey="date"
                        tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                        // The first label starts 16px from the left edge of the plot and the last one ends 24px from its right edge (0 and 8px on small screens).
                        padding={isDesktop ? { left: 26.5, right: 35.5 } : { left: 10.5, right: 19.5 }}
                    >
                        {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                        <Label fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24}>
                            Month
                        </Label>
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
                        cursor={<ChartMarker />}
                    />

                    {/* The pixels draw the first series. The area with the same `dataKey` has no line or fill: it puts the series in the legend and the tooltip, and draws the active dot. */}
                    <ChartPixelArea
                        data={lineData}
                        dataKey="A"
                        xDataKey="date"
                        className={colors["A"]}
                        fillClassName="text-utility-neutral-300"
                        fillOpacity={0.8}
                        radius={0}
                    />
                    <Area
                        isAnimationActive={false}
                        className={colors["A"]}
                        dataKey="A"
                        name="Series 1"
                        type="linear"
                        stroke="none"
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["B"]}
                        dataKey="B"
                        name="Series 2"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["C"]}
                        dataKey="C"
                        name="Series 3"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export const LineChartPixel04 = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-neutral-500",
        C: "text-utility-neutral-400",
    };

    return (
        <div className="flex h-60 flex-col gap-2">
            <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-full">
                <AreaChart data={lineData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                    <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                    <Legend
                        align="right"
                        verticalAlign="top"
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
                        dataKey="date"
                        tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                        // The first label starts 16px from the left edge of the plot and the last one ends 24px from its right edge (0 and 8px on small screens).
                        padding={isDesktop ? { left: 26.5, right: 35.5 } : { left: 10.5, right: 19.5 }}
                    >
                        {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                        <Label fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24}>
                            Month
                        </Label>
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
                        cursor={<ChartMarker />}
                    />

                    {/* The pixels draw the first series. The area with the same `dataKey` has no line or fill: it puts the series in the legend and the tooltip, and draws the active dot. */}
                    <ChartPixelArea data={lineData} dataKey="A" xDataKey="date" className={colors["A"]} />
                    <Area
                        isAnimationActive={false}
                        className={colors["A"]}
                        dataKey="A"
                        name="Series 1"
                        type="linear"
                        stroke="none"
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["B"]}
                        dataKey="B"
                        name="Series 2"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["C"]}
                        dataKey="C"
                        name="Series 3"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        activeDot={<ChartActiveDot />}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export const LineChartPixel05 = () => {
    const isDesktop = useBreakpoint("lg");

    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-neutral-500",
        C: "text-utility-neutral-400",
    };

    return (
        <div className="flex h-60 flex-col gap-2">
            <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} className="h-full">
                <AreaChart data={lineData} className="text-tertiary [&_.recharts-text]:text-xs" margin={{ top: 11, right: 0, bottom: 0, left: 0 }}>
                    <CartesianGrid vertical={false} stroke="currentColor" className="text-border-secondary opacity-50" />

                    <Legend
                        align="right"
                        verticalAlign="top"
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
                        dataKey="date"
                        tickFormatter={(value) => value.toLocaleDateString(undefined, { month: "short" })}
                        // The first label starts 16px from the left edge of the plot and the last one ends 24px from its right edge (0 and 8px on small screens).
                        padding={isDesktop ? { left: 26.5, right: 35.5 } : { left: 10.5, right: 19.5 }}
                    >
                        {/* The label is centered under the y-axis numbers and the plot together, so it sits half the numbers' column (48px) to the left. */}
                        <Label fill="currentColor" className="text-xs! font-medium" position="insideBottom" offset={4.65} dx={-24}>
                            Month
                        </Label>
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
                        cursor={<ChartMarker type="dash" />}
                    />

                    {/* The pixels draw the first series. The area with the same `dataKey` has no line or fill: it puts the series in the legend and the tooltip, and draws the active dot. */}
                    <ChartPixelArea
                        data={lineData}
                        dataKey="A"
                        xDataKey="date"
                        className={colors["A"]}
                        fillClassName="text-utility-neutral-300"
                        fillOpacity={0.8}
                    />
                    <Area
                        isAnimationActive={false}
                        className={colors["A"]}
                        dataKey="A"
                        name="Series 1"
                        type="linear"
                        stroke="none"
                        fill="none"
                        activeDot={<ChartActiveDot type="dash" />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["B"]}
                        dataKey="B"
                        name="Series 2"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        strokeDasharray="0.1 8"
                        strokeLinecap="round"
                        activeDot={<ChartActiveDot type="dash" />}
                    />

                    <Area
                        isAnimationActive={false}
                        className={colors["C"]}
                        dataKey="C"
                        name="Series 3"
                        type="monotone"
                        stroke="currentColor"
                        strokeWidth={2}
                        fill="none"
                        strokeDasharray="0.1 8"
                        strokeLinecap="round"
                        activeDot={<ChartActiveDot type="dash" />}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};
