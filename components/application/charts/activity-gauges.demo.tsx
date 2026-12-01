"use client";

import { Legend, PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer, Tooltip } from "recharts";
import { ChartLegendContent, ChartTooltipContent } from "@/components/application/charts/charts-base";
import { cx } from "@/utils/cx";

const radialData = [
    // collapse-start
    {
        name: "Series 3",
        value: 660,
        className: "text-utility-brand-400",
    },
    {
        name: "Series 2",
        value: 774,
        className: "text-utility-brand-600",
    },
    {
        name: "Series 1",
        value: 866,
        className: "text-utility-brand-700",
    },
    // collapse-end
];

interface ActivityGaugeBarProps {
    /** The horizontal center of the gauge. Recharts passes it to the `shape` of a `RadialBar`. */
    cx?: number;
    /** The vertical center of the gauge. Recharts passes it to the `shape` of a `RadialBar`. */
    cy?: number;
    /** The inner radius of the bar. Recharts passes it to the `shape` of a `RadialBar`. */
    innerRadius?: number;
    /** The outer radius of the bar. Recharts passes it to the `shape` of a `RadialBar`. */
    outerRadius?: number;
    /** The angle the bar starts at, in degrees. Recharts passes it to the `shape` of a `RadialBar`. */
    startAngle?: number;
    /** The angle the bar ends at, in degrees. Recharts passes it to the `shape` of a `RadialBar`. */
    endAngle?: number;
    /** The color class of the bar, taken from its data entry. Recharts passes it to the `shape` of a `RadialBar`. */
    className?: string;
    /** The position of the bar, counted from the center. Recharts passes it to the `shape` and the `background` of a `RadialBar`. */
    index?: number;
    /** The radius of the middle of each bar, from the innermost to the outermost. Set it when the rings are not evenly spaced: Recharts can only space them evenly. */
    radii?: number[];
    /** The width of the bar when `radii` is set. */
    barSize?: number;
    /** Whether this is the track behind a bar instead of the bar itself. */
    isTrack?: boolean;
}

/** A bar of the gauge drawn as a line with round caps, so both ends reach half the bar's width past its value. */
const ActivityGaugeBar = ({
    cx = 0,
    cy = 0,
    innerRadius = 0,
    outerRadius = 0,
    startAngle = 0,
    endAngle = 0,
    className,
    index = 0,
    radii,
    barSize,
    isTrack,
}: ActivityGaugeBarProps) => {
    const radius = radii?.[index] ?? (innerRadius + outerRadius) / 2;
    const span = Math.abs(endAngle - startAngle);
    const point = (angle: number) => {
        const radians = (-angle * Math.PI) / 180;
        return `${cx + radius * Math.cos(radians)} ${cy + radius * Math.sin(radians)}`;
    };

    const props = {
        fill: "none",
        stroke: "currentColor",
        strokeWidth: (radii && barSize) || outerRadius - innerRadius,
        strokeLinecap: "round" as const,
        className: isTrack ? "text-utility-neutral-100" : className,
    };

    if (span >= 360) {
        return <circle cx={cx} cy={cy} r={radius} {...props} />;
    }

    return <path d={`M ${point(startAngle)} A ${radius} ${radius} 0 ${span > 180 ? 1 : 0} ${endAngle > startAngle ? 0 : 1} ${point(endAngle)}`} {...props} />;
};

interface ActivityGaugeProps {
    title?: string;
    subtitle?: string;
    data?: {
        name: string;
        value: number;
        className?: string;
    }[];
}

export const ActivityGaugeXs = ({ title = "1,000", subtitle = "Active users", data = radialData }: ActivityGaugeProps) => {
    return (
        // The gauge is 160px, followed by a 16px gap and the 20px legend.
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} height={196}>
            <RadialBarChart
                data={data}
                accessibilityLayer
                cy={80}
                innerRadius={46}
                outerRadius={82}
                barSize={8}
                // This is needed to start the chart at the top and go clockwise
                startAngle={90}
                endAngle={360 + 90}
                className="font-medium text-tertiary [&_.recharts-polar-grid]:text-utility-neutral-100 [&_.recharts-text]:text-sm"
                margin={{
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                }}
            >
                <PolarAngleAxis tick={false} domain={[0, 1000]} type="number" reversed />

                <Legend verticalAlign="bottom" align="center" layout="horizontal" content={<ChartLegendContent />} />

                <Tooltip content={<ChartTooltipContent isRadialChart />} cursor={false} />

                <RadialBar
                    isAnimationActive={false}
                    dataKey="value"
                    fill="currentColor"
                    shape={<ActivityGaugeBar />}
                    background={{
                        className: "fill-utility-neutral-100",
                    }}
                />

                {/* Each line of text is centered on its `y`: 0.364em is the distance from the middle of a line to its baseline. */}
                {(title || subtitle) && (
                    <text x="50%" textAnchor="middle">
                        {subtitle && (
                            <tspan x="50%" y={title ? 65 : 80} dy="0.364em" className={cx("fill-current text-tertiary", "text-xs font-medium")}>
                                {subtitle}
                            </tspan>
                        )}
                        {title && (
                            <tspan x="50%" y={subtitle ? 89 : 80} dy="0.364em" className={cx("fill-current text-primary", "text-xl font-semibold")}>
                                {title}
                            </tspan>
                        )}
                    </text>
                )}
            </RadialBarChart>
        </ResponsiveContainer>
    );
};

export const ActivityGaugeSm = ({ title = "1,000", subtitle = "Active users", data = radialData }: ActivityGaugeProps) => {
    return (
        // The gauge is 200px, followed by a 16px gap and the 20px legend.
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} height={236}>
            <RadialBarChart
                data={data}
                accessibilityLayer
                cy={100}
                // The rings of this size are not evenly spaced: 5px between the outer two and 4px between the inner two.
                // Recharts spaces them evenly (4.5px), so the bars and their tracks are drawn at their own radii below.
                innerRadius={52.75}
                outerRadius={102.25}
                barSize={12}
                // This is needed to start the chart at the top and go clockwise
                startAngle={90}
                endAngle={360 + 90}
                className="font-medium text-tertiary [&_.recharts-polar-grid]:text-utility-neutral-100 [&_.recharts-text]:text-sm"
                margin={{
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                }}
            >
                <PolarAngleAxis tick={false} domain={[0, 1000]} type="number" reversed />

                <Legend verticalAlign="bottom" align="center" layout="horizontal" content={<ChartLegendContent />} />

                <Tooltip content={<ChartTooltipContent isRadialChart />} cursor={false} />

                <RadialBar
                    isAnimationActive={false}
                    dataKey="value"
                    fill="currentColor"
                    shape={<ActivityGaugeBar radii={[61, 77, 94]} barSize={12} />}
                    background={<ActivityGaugeBar radii={[61, 77, 94]} barSize={12} isTrack />}
                />

                {/* Each line of text is centered on its `y`: 0.364em is the distance from the middle of a line to its baseline. */}
                {(title || subtitle) && (
                    <text x="50%" textAnchor="middle">
                        {subtitle && (
                            <tspan x="50%" y={title ? 84 : 100} dy="0.364em" className={cx("fill-current text-tertiary", "text-xs font-medium")}>
                                {subtitle}
                            </tspan>
                        )}
                        {title && (
                            <tspan x="50%" y={subtitle ? 109 : 100} dy="0.364em" className={cx("fill-current text-primary", "text-display-xs font-semibold")}>
                                {title}
                            </tspan>
                        )}
                    </text>
                )}
            </RadialBarChart>
        </ResponsiveContainer>
    );
};

export const ActivityGaugeMd = ({ title = "1,000", subtitle = "Active users", data = radialData }: ActivityGaugeProps) => {
    return (
        // The gauge is 240px, followed by a 16px gap and the 20px legend.
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} height={276}>
            <RadialBarChart
                data={data}
                accessibilityLayer
                cy={120}
                innerRadius={62}
                outerRadius={122}
                barSize={16}
                // This is needed to start the chart at the top and go clockwise
                startAngle={90}
                endAngle={360 + 90}
                className="font-medium text-tertiary [&_.recharts-polar-grid]:text-utility-neutral-100 [&_.recharts-text]:text-sm"
                margin={{
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                }}
            >
                <PolarAngleAxis tick={false} domain={[0, 1000]} type="number" reversed />

                <Legend verticalAlign="bottom" align="center" layout="horizontal" content={<ChartLegendContent />} />

                <Tooltip content={<ChartTooltipContent isRadialChart />} cursor={false} />

                <RadialBar
                    isAnimationActive={false}
                    dataKey="value"
                    fill="currentColor"
                    shape={<ActivityGaugeBar />}
                    background={{
                        className: "fill-utility-neutral-100",
                    }}
                />

                {/* Each line of text is centered on its `y`: 0.364em is the distance from the middle of a line to its baseline. */}
                {(title || subtitle) && (
                    <text x="50%" textAnchor="middle">
                        {subtitle && (
                            <tspan x="50%" y={title ? 101 : 120} dy="0.364em" className={cx("fill-current text-tertiary", "text-sm font-medium")}>
                                {subtitle}
                            </tspan>
                        )}
                        {title && (
                            <tspan x="50%" y={subtitle ? 130 : 120} dy="0.364em" className={cx("fill-current text-primary", "text-display-sm font-semibold")}>
                                {title}
                            </tspan>
                        )}
                    </text>
                )}
            </RadialBarChart>
        </ResponsiveContainer>
    );
};

export const ActivityGaugeLg = ({ title = "1,000", subtitle = "Active users", data = radialData }: ActivityGaugeProps) => {
    return (
        // The gauge is 280px, followed by a 16px gap and the 20px legend.
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} height={316}>
            <RadialBarChart
                data={data}
                accessibilityLayer
                cy={140}
                innerRadius={71}
                outerRadius={143}
                barSize={18}
                // This is needed to start the chart at the top and go clockwise
                startAngle={90}
                endAngle={360 + 90}
                className="font-medium text-tertiary [&_.recharts-polar-grid]:text-utility-neutral-100 [&_.recharts-text]:text-sm"
                margin={{
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                }}
            >
                <PolarAngleAxis tick={false} domain={[0, 1000]} type="number" reversed />

                <Legend verticalAlign="bottom" align="center" layout="horizontal" content={<ChartLegendContent />} />

                <Tooltip content={<ChartTooltipContent isRadialChart />} cursor={false} />

                <RadialBar
                    isAnimationActive={false}
                    dataKey="value"
                    fill="currentColor"
                    shape={<ActivityGaugeBar />}
                    background={{
                        className: "fill-utility-neutral-100",
                    }}
                />

                {/* Each line of text is centered on its `y`: 0.364em is the distance from the middle of a line to its baseline. */}
                {(title || subtitle) && (
                    <text x="50%" textAnchor="middle">
                        {subtitle && (
                            <tspan x="50%" y={title ? 118 : 140} dy="0.364em" className={cx("fill-current text-tertiary", "text-sm font-medium")}>
                                {subtitle}
                            </tspan>
                        )}
                        {title && (
                            <tspan x="50%" y={subtitle ? 150 : 140} dy="0.364em" className={cx("fill-current text-primary", "text-display-md font-semibold")}>
                                {title}
                            </tspan>
                        )}
                    </text>
                )}
            </RadialBarChart>
        </ResponsiveContainer>
    );
};

export const ActivityGaugeLegendRight = ({ title = "1,000", subtitle = "Active users", data = radialData }: ActivityGaugeProps) => {
    return (
        // The gauge is 240px. The legend starts where it ends: the 16px gap between them is the legend's own padding.
        <ResponsiveContainer initialDimension={{ width: 1, height: 1 }} height={240} className="max-w-96">
            <RadialBarChart
                data={data}
                accessibilityLayer
                cx={120}
                cy={120}
                innerRadius={62}
                outerRadius={122}
                barSize={16}
                // This is needed to start the chart at the top and go clockwise
                startAngle={90}
                endAngle={360 + 90}
                className="font-medium text-tertiary [&_.recharts-polar-grid]:text-utility-neutral-100 [&_.recharts-text]:text-sm"
                margin={{
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                }}
            >
                <PolarAngleAxis tick={false} domain={[0, 1000]} type="number" reversed />

                <Legend verticalAlign="top" align="right" layout="vertical" wrapperStyle={{ left: 240, right: "auto" }} content={<ChartLegendContent />} />

                <Tooltip content={<ChartTooltipContent isRadialChart />} cursor={false} />

                <RadialBar
                    isAnimationActive={false}
                    dataKey="value"
                    fill="currentColor"
                    shape={<ActivityGaugeBar />}
                    background={{
                        className: "fill-utility-neutral-100",
                    }}
                />

                {/* Each line of text is centered on its `y`: 0.364em is the distance from the middle of a line to its baseline. */}
                {(title || subtitle) && (
                    <text x={120} textAnchor="middle">
                        {subtitle && (
                            <tspan x={120} y={title ? 101 : 120} dy="0.364em" className={cx("fill-current text-tertiary", "text-sm font-medium")}>
                                {subtitle}
                            </tspan>
                        )}
                        {title && (
                            <tspan x={120} y={subtitle ? 130 : 120} dy="0.364em" className={cx("fill-current text-primary", "text-display-sm font-semibold")}>
                                {title}
                            </tspan>
                        )}
                    </text>
                )}
            </RadialBarChart>
        </ResponsiveContainer>
    );
};
