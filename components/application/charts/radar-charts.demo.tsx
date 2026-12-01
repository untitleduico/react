"use client";

import { Fragment, useEffect, useRef } from "react";
import {
    type BaseTickContentProps,
    Legend,
    PolarAngleAxis,
    PolarGrid,
    PolarRadiusAxis,
    Radar,
    RadarChart as RechartsRadarChart,
    ResponsiveContainer,
    Tooltip,
} from "recharts";
import { ChartActiveDot, ChartLegendContent, ChartTooltipContent } from "@/components/application/charts/charts-base";
import { cx } from "@/utils/cx";

export const CustomRadarChartTick = ({ payload, x, y, textAnchor, stroke }: BaseTickContentProps) => {
    const textRef = useRef<SVGTextElement>(null);
    const rectRef = useRef<SVGRectElement>(null);

    useEffect(() => {
        if (textRef.current && rectRef.current) {
            const textBoundingBox = textRef.current.getBBox();

            // The badge is 22px tall with 8px of padding on each side. Its 1px border sits outside that box,
            // and an SVG stroke is centered on its outline, so the outline is 0.5px larger on every side.
            const HEIGHT = 23;
            const EXTRA_WIDTH = 17;

            rectRef.current.setAttribute("width", (textBoundingBox.width + EXTRA_WIDTH).toString());
            rectRef.current.setAttribute("height", HEIGHT.toString());
            rectRef.current.setAttribute("x", (textBoundingBox.x - EXTRA_WIDTH / 2).toString());
            rectRef.current.setAttribute("y", (textBoundingBox.y + textBoundingBox.height / 2 - HEIGHT / 2).toString());
        }
    }, [x, y]);

    // The center of the chart needs no badge.
    if (payload.value === 0) {
        return null;
    }

    return (
        <Fragment>
            <rect ref={rectRef} x={x} y={y} rx={11.5} className="fill-utility-neutral-50 stroke-border-secondary stroke-1"></rect>
            <text
                ref={textRef}
                x={x}
                y={Number(y) + 6.25}
                stroke={stroke}
                textAnchor={textAnchor}
                className="recharts-text recharts-polar-angle-axis-tick-value"
            >
                <tspan x={x} dy="0em" className="fill-utility-neutral-700 text-xs font-medium">
                    {Number(payload.value).toLocaleString()}
                </tspan>
            </text>
        </Fragment>
    );
};

const radarData = [
    // collapse-start
    {
        subject: "Mon",
        A: 800,
        B: 400,
        C: 600,
    },
    {
        subject: "Tue",
        A: 600,
        B: 1000,
        C: 800,
    },
    {
        subject: "Wed",
        A: 600,
        B: 200,
        C: 400,
    },
    {
        subject: "Thu",
        A: 200,
        B: 600,
        C: 800,
    },
    {
        subject: "Fri",
        A: 400,
        B: 200,
        C: 600,
    },
    {
        subject: "Sat",
        A: 1000,
        B: 800,
        C: 600,
    },
    {
        subject: "Sun",
        A: 400,
        B: 1000,
        C: 800,
    },
    // collapse-end
];

export const RadarChart = () => {
    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-pink-500",
        C: "text-utility-sky-500",
    };

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} height={408} className="max-w-98">
            <RechartsRadarChart
                cx="50%"
                cy={201}
                outerRadius={160}
                data={radarData}
                className="size-full font-medium text-tertiary [&_.recharts-polar-grid]:text-utility-neutral-100 [&_.recharts-text]:text-sm"
                margin={{
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                }}
            >
                {/* The legend sits 16px under the chart's 372px frame. */}
                <Legend verticalAlign="bottom" align="center" layout="horizontal" content={ChartLegendContent} />

                <PolarGrid stroke="currentColor" className="text-utility-neutral-100" />
                <PolarAngleAxis
                    dataKey="subject"
                    stroke="currentColor"
                    tick={({ x, y, textAnchor, index, payload, ...props }) => (
                        <text
                            x={x}
                            // Labels above the center sit over their corner of the grid, labels below it sit under theirs. The top one clears the badge of the highest value.
                            y={index === 0 ? Number(y) - 18 : Number(y) < 201 ? Number(y) - 4 : Number(y) + 16}
                            textAnchor={textAnchor}
                            {...props}
                            className={cx("recharts-text recharts-polar-angle-axis-tick-value", props.className)}
                        >
                            <tspan dy="0em" className="fill-current text-sm font-medium text-tertiary">
                                {payload.value}
                            </tspan>
                        </text>
                    )}
                    tickLine={false}
                    axisLine={false}
                />
                <PolarRadiusAxis
                    textAnchor="middle"
                    tick={(props) => <CustomRadarChartTick {...props} />}
                    tickCount={6}
                    // The badges are drawn above the grid and under the series.
                    zIndex={0}
                    axisLine={false}
                    angle={90}
                    domain={[0, 1000]}
                />

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    cursor={{
                        className: "stroke-utility-brand-600  stroke-2",
                        style: {
                            transform: "translateZ(0)",
                        },
                    }}
                />

                <Radar
                    isAnimationActive={false}
                    className={colors["A"]}
                    dataKey="A"
                    name="Series 1"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinejoin="round"
                    fill="currentColor"
                    fillOpacity={0.2}
                    activeDot={<ChartActiveDot />}
                />
                <Radar
                    isAnimationActive={false}
                    className={colors["B"]}
                    dataKey="B"
                    name="Series 2"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinejoin="round"
                    fill="currentColor"
                    fillOpacity={0.2}
                    activeDot={<ChartActiveDot />}
                />
                <Radar
                    isAnimationActive={false}
                    className={colors["C"]}
                    dataKey="C"
                    name="Series 3"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinejoin="round"
                    fill="currentColor"
                    fillOpacity={0.2}
                    activeDot={<ChartActiveDot />}
                />
            </RechartsRadarChart>
        </ResponsiveContainer>
    );
};

export const RadarChartLegendRight = () => {
    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-pink-500",
        C: "text-utility-sky-500",
    };

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} height={372} className="max-w-116">
            <RechartsRadarChart
                cx={196}
                cy={201}
                outerRadius={160}
                data={radarData}
                className="size-full font-medium text-tertiary [&_.recharts-polar-grid]:text-utility-neutral-100 [&_.recharts-text]:text-sm"
                margin={{
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                }}
            >
                {/* The legend starts where the chart's 392px frame ends, with a 2px gap. */}
                <Legend
                    verticalAlign="top"
                    align="right"
                    layout="vertical"
                    wrapperStyle={{ left: 392, right: "auto" }}
                    content={<ChartLegendContent className="pl-0.5" />}
                />

                <PolarGrid stroke="currentColor" className="text-utility-neutral-100" />
                <PolarAngleAxis
                    dataKey="subject"
                    stroke="currentColor"
                    tick={({ x, y, textAnchor, index, payload, ...props }) => (
                        <text
                            x={x}
                            // Labels above the center sit over their corner of the grid, labels below it sit under theirs. The top one clears the badge of the highest value.
                            y={index === 0 ? Number(y) - 18 : Number(y) < 201 ? Number(y) - 4 : Number(y) + 16}
                            textAnchor={textAnchor}
                            {...props}
                            className={cx("recharts-text recharts-polar-angle-axis-tick-value", props.className)}
                        >
                            <tspan dy="0em" className="fill-current text-sm font-medium text-tertiary">
                                {payload.value}
                            </tspan>
                        </text>
                    )}
                    tickLine={false}
                    axisLine={false}
                />
                <PolarRadiusAxis
                    textAnchor="middle"
                    tick={(props) => <CustomRadarChartTick {...props} />}
                    tickCount={6}
                    // The badges are drawn above the grid and under the series.
                    zIndex={0}
                    axisLine={false}
                    angle={90}
                    domain={[0, 1000]}
                />

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    cursor={{
                        className: "stroke-utility-brand-600  stroke-2",
                        style: {
                            transform: "translateZ(0)",
                        },
                    }}
                />

                <Radar
                    isAnimationActive={false}
                    className={colors["A"]}
                    dataKey="A"
                    name="Series 1"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinejoin="round"
                    fill="currentColor"
                    fillOpacity={0.2}
                    activeDot={<ChartActiveDot />}
                />
                <Radar
                    isAnimationActive={false}
                    className={colors["B"]}
                    dataKey="B"
                    name="Series 2"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinejoin="round"
                    fill="currentColor"
                    fillOpacity={0.2}
                    activeDot={<ChartActiveDot />}
                />
                <Radar
                    isAnimationActive={false}
                    className={colors["C"]}
                    dataKey="C"
                    name="Series 3"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinejoin="round"
                    fill="currentColor"
                    fillOpacity={0.2}
                    activeDot={<ChartActiveDot />}
                />
            </RechartsRadarChart>
        </ResponsiveContainer>
    );
};

export const RadarChartNoLegend = () => {
    const colors: Record<string, string> = {
        A: "text-utility-brand-600",
        B: "text-utility-pink-500",
        C: "text-utility-sky-500",
    };

    return (
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} height={372} className="max-w-98">
            <RechartsRadarChart
                cx="50%"
                cy={201}
                outerRadius={160}
                data={radarData}
                className="size-full font-medium text-tertiary [&_.recharts-polar-grid]:text-utility-neutral-100 [&_.recharts-text]:text-sm"
                margin={{
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                }}
            >
                <PolarGrid stroke="currentColor" className="text-utility-neutral-100" />
                <PolarAngleAxis
                    dataKey="subject"
                    stroke="currentColor"
                    tick={({ x, y, textAnchor, index, payload, ...props }) => (
                        <text
                            x={x}
                            // Labels above the center sit over their corner of the grid, labels below it sit under theirs. The top one clears the badge of the highest value.
                            y={index === 0 ? Number(y) - 18 : Number(y) < 201 ? Number(y) - 4 : Number(y) + 16}
                            textAnchor={textAnchor}
                            {...props}
                            className={cx("recharts-text recharts-polar-angle-axis-tick-value", props.className)}
                        >
                            <tspan dy="0em" className="fill-current text-sm font-medium text-tertiary">
                                {payload.value}
                            </tspan>
                        </text>
                    )}
                    tickLine={false}
                    axisLine={false}
                />
                <PolarRadiusAxis
                    textAnchor="middle"
                    tick={(props) => <CustomRadarChartTick {...props} />}
                    tickCount={6}
                    // The badges are drawn above the grid and under the series.
                    zIndex={0}
                    axisLine={false}
                    angle={90}
                    domain={[0, 1000]}
                />

                <Tooltip
                    content={<ChartTooltipContent colors={colors} />}
                    cursor={{
                        className: "stroke-utility-brand-600  stroke-2",
                        style: {
                            transform: "translateZ(0)",
                        },
                    }}
                />

                <Radar
                    isAnimationActive={false}
                    className={colors["A"]}
                    dataKey="A"
                    name="Series 1"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinejoin="round"
                    fill="currentColor"
                    fillOpacity={0.2}
                    activeDot={<ChartActiveDot />}
                />
                <Radar
                    isAnimationActive={false}
                    className={colors["B"]}
                    dataKey="B"
                    name="Series 2"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinejoin="round"
                    fill="currentColor"
                    fillOpacity={0.2}
                    activeDot={<ChartActiveDot />}
                />
                <Radar
                    isAnimationActive={false}
                    className={colors["C"]}
                    dataKey="C"
                    name="Series 3"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinejoin="round"
                    fill="currentColor"
                    fillOpacity={0.2}
                    activeDot={<ChartActiveDot />}
                />
            </RechartsRadarChart>
        </ResponsiveContainer>
    );
};
