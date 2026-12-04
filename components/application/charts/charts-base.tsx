"use client";

import { type ReactNode, useId, useLayoutEffect, useRef } from "react";
import type { PieSectorShapeProps, TooltipProps } from "recharts";
import { Sector, usePlotArea, useXAxisScale, useYAxisScale } from "recharts";
import type { Props as LegendContentProps } from "recharts/types/component/DefaultLegendContent";
import type { NameType, ValueType } from "recharts/types/component/DefaultTooltipContent";
import type { Props as DotProps } from "recharts/types/shape/Dot";
import { cx } from "@/utils/cx";

/**
 * Selects evenly spaced items from an array. Used for rendering
 * certain number of x-axis labels.
 * @param dataArray - The array of items to select from.
 * @param count - The number of items to select.
 * @returns The selected items.
 */
export const selectEvenlySpacedItems = <T extends readonly unknown[]>(dataArray: T, count: number): Array<T[number]> => {
    if (!dataArray || dataArray.length === 0) {
        return [];
    }

    const selectedItems: Array<T[number]> = [];

    if (dataArray.length === 1) {
        for (let i = 0; i < count; i++) {
            selectedItems.push(dataArray[0]);
        }
        return selectedItems;
    }

    for (let i = 0; i < count; i++) {
        const targetIndex = Math.round((i * (dataArray.length - 1)) / (count - 1));
        const boundedIndex = Math.max(0, Math.min(targetIndex, dataArray.length - 1));
        selectedItems.push(dataArray[boundedIndex]);
    }

    return selectedItems;
};

/**
 * Renders the legend content for a chart.
 * @param reversed - Whether to reverse the payload.
 * @param payload - The payload of the legend.
 * @param align - The alignment of the legend.
 * @param layout - The layout of the legend.
 * @param className - The class name of the legend.
 * @returns The legend content.
 */
export const ChartLegendContent = ({
    reversed,
    payload,
    align,
    layout,
    className,
}: LegendContentProps & {
    /** Whether the legend entries are listed in the reverse of the order Recharts supplies them, so a stacked chart's legend reads in the same order as its stack. */
    reversed?: boolean;
    /** Additional classes for the legend list, merged after the layout and alignment classes derived from the Recharts `Legend` props. */
    className?: string;
}) => {
    // Series with `legendType="none"` stay out of the legend, as they do in the default Recharts legend.
    payload = payload?.filter((entry) => entry.type !== "none");
    payload = reversed && payload ? [...payload].reverse() : payload;

    return (
        <ul
            className={cx(
                "flex",
                layout === "vertical"
                    ? `flex-col gap-1 pl-4 ${align === "center" ? "items-center" : align === "right" ? "items-start" : "items-start"}`
                    : `flex-row gap-3 ${align === "center" ? "justify-center" : align === "right" ? "justify-end" : "justify-start"}`,
                className,
            )}
        >
            {payload?.map((entry, index) => (
                <li className="flex items-center gap-1.5 text-sm text-tertiary" key={index}>
                    <span
                        className={cx(
                            "block size-2 rounded-full bg-current ring-[0.5px] ring-alpha-black/10 ring-inset",
                            (entry.payload as { className?: string })?.className,
                        )}
                    />
                    {entry.value}
                </li>
            ))}
        </ul>
    );
};

interface ChartTooltipContentProps extends TooltipProps<ValueType, NameType> {
    /**
     * The surface of the tooltip. `glass` is translucent and blurs the chart behind it.
     * @default "default"
     */
    type?: "default" | "glass";
    /** The color class of each series, keyed by its `dataKey` (for example `{ A: "text-utility-brand-600" }`). It colors the dot next to the series name. Pie and radial charts read the class from each data entry's `className` instead. Without it, a series gets a dot only when its `stroke` or `fill` is an actual color and not `currentColor`. */
    colors?: Record<string, string>;
    /** Whether the tooltip belongs to a Recharts `RadialBarChart`. The series name and the dot color are read from the hovered data entry (`payload[0].payload`), and no heading is shown. */
    isRadialChart?: boolean;
    /** Whether the tooltip belongs to a Recharts `PieChart`. The dot color is read from the hovered slice's `className`, and no heading is shown. */
    isPieChart?: boolean;
    /** The category label Recharts passes for the hovered position. Shown as the tooltip heading. */
    label?: string;
    /** The active data points Recharts passes to the `Tooltip` content. Each entry supplies the series name and value rendered as a row in the tooltip. A series without a `name` shows its value alone. */
    // We have to use `any` here because the `payload` prop is not typed correctly in the `recharts` library.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    payload?: any;
}

export const ChartTooltipContent = ({
    active,
    payload,
    label,
    type = "default",
    colors,
    isRadialChart,
    isPieChart,
    formatter,
    labelFormatter,
}: ChartTooltipContentProps) => {
    const canRender = Boolean(active && payload && payload.length);
    const ref = useRef<HTMLDivElement>(null);

    // Recharts slides its tooltip from one position to the next. As the tooltip appears, that would slide it in from where it
    // was last, or from the top left corner of the chart the first time. Recharts sets the new position a render after the
    // tooltip appears, once it has measured it, so the slide stays off until that position is in place.
    useLayoutEffect(() => {
        const wrapper = ref.current?.parentElement;
        if (!canRender || !wrapper) return;

        const transition = wrapper.style.transition;
        const startPosition = wrapper.style.transform;
        let frame = 0;
        const observer = new MutationObserver(() => {
            if (wrapper.style.transform !== startPosition) restore();
        });
        const restore = () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
            // Reading the style applies the position while the slide is still off.
            void getComputedStyle(wrapper).transform;
            wrapper.style.transition = transition;
        };

        wrapper.style.transition = "none";
        observer.observe(wrapper, { attributes: true, attributeFilter: ["style"] });
        // A tooltip that appears where it was last gets no new position: the slide comes back after two frames.
        frame = requestAnimationFrame(() => (frame = requestAnimationFrame(restore)));

        return restore;
    }, [canRender]);

    if (!canRender) {
        return null;
    }

    // Pie and radial charts have no category axis, so there is nothing to show as a heading.
    const hasHeading = !isRadialChart && !isPieChart && label !== undefined && label !== null && label !== "";
    const heading = hasHeading ? (labelFormatter ? labelFormatter(label, payload) : label) : null;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rows = (payload as any[]).map((entry, index) => {
        let name: ReactNode = isRadialChart ? entry.payload?.name : entry.name;
        let value: ReactNode = entry.value;
        // Recharts fills in the `dataKey` as the name of a series that has no `name`. That is a key of the data,
        // often a single letter, so it is not shown: the row then holds the value alone.
        let hasName = name !== undefined && name !== null && name !== "" && (isRadialChart || entry.name !== entry.dataKey);

        if (formatter) {
            const formatted = formatter(entry.value, entry.name, entry, index, payload);

            // Recharts lets a formatter return `[value, name]` to rename the series as well.
            if (Array.isArray(formatted)) {
                [value, name] = formatted;
                hasName = name !== undefined && name !== null && name !== "";
            } else {
                value = formatted;
            }
        }

        // The dot takes the series' color class from `colors`, or from the data entry in a pie or radial chart.
        // Without one it uses the color Recharts reports for the series (its `stroke` or `fill`). When that is
        // `currentColor`, the color comes from a class on the series, which Recharts does not pass on, so there is no dot.
        const colorClassName = colors?.[String(entry.dataKey)] ?? (isRadialChart || isPieChart ? entry.payload?.className : undefined);
        const color = !colorClassName && typeof entry.color === "string" && entry.color !== "currentColor" && entry.color !== "none" ? entry.color : undefined;

        return { name: hasName ? name : undefined, value, colorClassName, color };
    });

    return (
        <div
            ref={ref}
            className={cx(
                "flex flex-col gap-1 rounded-lg px-3 py-2 whitespace-nowrap ring-1 ring-secondary",
                type === "glass" ? "bg-alpha-white/60 backdrop-blur-xs" : "bg-primary shadow-lg",
            )}
        >
            {heading && <p className="text-xs font-medium text-quaternary">{heading}</p>}

            <div className="grid grid-cols-[auto_auto] gap-x-5 gap-y-0.5">
                {rows.map((row, index) => (
                    <div key={index} className="col-span-2 grid grid-cols-subgrid items-center">
                        <div className={cx("flex items-center gap-1.5", row.name === undefined && "col-span-2")}>
                            {(row.colorClassName || row.color) && (
                                <span
                                    className={cx("block size-2 shrink-0 rounded-full bg-current ring-[0.5px] ring-secondary ring-inset", row.colorClassName)}
                                    style={row.color ? { color: row.color } : undefined}
                                />
                            )}
                            <p className="text-xs font-medium text-secondary">{row.name === undefined ? row.value : row.name}</p>
                        </div>
                        {row.name !== undefined && <p className="text-xs text-tertiary">{row.value}</p>}
                    </div>
                ))}
            </div>
        </div>
    );
};

interface ChartActiveDotProps extends DotProps {
    /**
     * The marker drawn on the hovered point. `line` is a ring with the surface color inside, `dash` is a smaller solid dot. Use the same `type` as the chart's `ChartMarker`.
     * @default "line"
     */
    type?: "line" | "dash";
    /** The data point Recharts passes to the `activeDot` renderer. Accepted so the dot can be dropped straight into a `Line` or `Area`; the marker itself is drawn from `cx` and `cy` only. */
    // We have to use `any` here because the `payload` prop is not typed correctly in the `recharts` library.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    payload?: any;
}

export const ChartActiveDot = ({ cx = 0, cy = 0, type = "line" }: ChartActiveDotProps) => {
    if (type === "dash") {
        return <circle cx={cx} cy={cy} r={3} className="fill-utility-brand-600" />;
    }

    return <circle cx={cx} cy={cy} r={5} strokeWidth={2} className="fill-bg-primary stroke-utility-brand-600" />;
};

interface ChartMarkerProps {
    /**
     * The style of the vertical line drawn at the hovered position. `line` and `dash` start at the highest hovered point and fade out towards the x-axis, `minimal` is a solid line over the full height of the plot.
     * @default "line"
     */
    type?: "line" | "minimal" | "dash";
    /** The top and bottom points of the cursor line. Recharts passes them to the `cursor` element of a `Tooltip`. */
    points?: { x: number; y: number }[];
    /** The active data points. Recharts passes them to the `cursor` element of a `Tooltip`. */
    // We have to use `any` here because the `payload` prop is not typed correctly in the `recharts` library.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    payload?: any;
}

/** The cursor of a line chart's `Tooltip`: pass it as `<Tooltip cursor={<ChartMarker />} />`. */
export const ChartMarker = ({ type = "line", points, payload }: ChartMarkerProps) => {
    const id = useId();
    const yScale = useYAxisScale();

    const [top, bottom] = points ?? [];

    if (!top || !bottom) {
        return null;
    }

    if (type === "minimal") {
        return <line x1={top.x} y1={top.y} x2={bottom.x} y2={bottom.y} strokeWidth={2} strokeLinecap="round" className="stroke-utility-brand-600" />;
    }

    // The line hangs from the highest hovered point.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const values: number[] = ((payload ?? []) as any[]).map((entry) => yScale?.(entry.value)).filter((value): value is number => typeof value === "number");
    const start = values.length > 0 ? Math.min(...values) : top.y;
    // The fade spans the whole marker, which starts at the top edge of the dot.
    const fadeStart = start - (type === "dash" ? 3 : 6);

    return (
        <g className="text-utility-brand-600">
            <defs>
                <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={top.x} y1={fadeStart} x2={bottom.x} y2={bottom.y}>
                    <stop offset="20%" stopColor="currentColor" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
            </defs>
            <line
                x1={top.x}
                y1={start}
                x2={bottom.x}
                y2={bottom.y}
                stroke={`url(#${id})`}
                strokeWidth={2}
                strokeLinecap="round"
                strokeDasharray={type === "dash" ? "0.1 6" : undefined}
            />
        </g>
    );
};

interface ChartPieGapSectorProps extends Partial<PieSectorShapeProps> {
    /**
     * The width of the space between two slices, in pixels. It stays the same from the center to the edge.
     * @default 4
     */
    gap?: number;
    /**
     * The corner radius of each slice, in pixels.
     * @default 2
     */
    cornerRadius?: number;
}

/** A pie slice with an even gap around it and rounded corners: pass it as `<Pie shape={<ChartPieGapSector />} />`. */
export const ChartPieGapSector = ({ gap = 4, cornerRadius = 2, ...props }: ChartPieGapSectorProps) => {
    const { cx = 0, cy = 0, innerRadius = 0, outerRadius = 0, startAngle = 0, endAngle = 0, className } = props;

    const span = Math.abs(endAngle - startAngle);

    // A single slice that fills the whole circle has no neighbors to keep a gap from.
    if (span >= 360) {
        return <Sector {...props} cornerRadius={0} />;
    }

    // The whole slice, gap included, invisible: the pointer stays on a slice while it crosses a gap, so the tooltip moves
    // to the next slice instead of closing and opening again.
    const hitArea = <Sector {...props} className={undefined} fill="transparent" stroke="none" cornerRadius={0} />;

    const direction = endAngle > startAngle ? 1 : -1;
    const toDegrees = (radians: number) => (radians * 180) / Math.PI;
    const point = (angle: number, radius: number) => {
        const radians = (-angle * Math.PI) / 180;
        return `${cx + radius * Math.cos(radians)} ${cy + radius * Math.sin(radians)}`;
    };

    // The outline is drawn `cornerRadius` inside the slice, and a round stroke of the same width grows it back with rounded corners.
    const inset = gap / 2 + cornerRadius;
    const outer = outerRadius - cornerRadius;
    const inner = innerRadius > 0 ? innerRadius + cornerRadius : 0;

    if (outer <= inset) {
        return hitArea;
    }

    // The straight edges run parallel to the slice's sides, so they meet a circle a little further in than the slice's own angles.
    const outerOffset = toDegrees(Math.asin(inset / outer));
    const outerStart = startAngle + direction * outerOffset;
    const outerEnd = endAngle - direction * outerOffset;
    const outerSpan = span - 2 * outerOffset;

    // The slice is too thin to leave anything between its two gaps.
    if (outerSpan <= 0) {
        return hitArea;
    }

    const sweep = direction > 0 ? 0 : 1;
    const innerOffset = inner > inset ? toDegrees(Math.asin(inset / inner)) : Infinity;
    const innerSpan = span - 2 * innerOffset;

    let path = `M ${point(outerStart, outer)} A ${outer} ${outer} 0 ${outerSpan > 180 ? 1 : 0} ${sweep} ${point(outerEnd, outer)}`;

    if (innerSpan > 0) {
        path += ` L ${point(endAngle - direction * innerOffset, inner)} A ${inner} ${inner} 0 ${innerSpan > 180 ? 1 : 0} ${1 - sweep} ${point(startAngle + direction * innerOffset, inner)} Z`;
    } else {
        // Without a hole the two edges meet in a single point on the slice's center line.
        path += ` L ${point((startAngle + endAngle) / 2, inset / Math.sin((span * Math.PI) / 360))} Z`;
    }

    return (
        <g>
            {hitArea}
            <path d={path} fill="currentColor" stroke="currentColor" strokeWidth={cornerRadius * 2} strokeLinejoin="round" className={className} />
        </g>
    );
};

interface ChartPixelAreaProps<T> {
    /** The data of the chart: the same array the chart itself gets. */
    data: T[];
    /** The key of the value on the y-axis. */
    dataKey: keyof T;
    /** The key of the value on the x-axis: the `dataKey` of the chart's `XAxis`. */
    xDataKey: keyof T;
    /**
     * The width and height of a pixel.
     * @default 6
     */
    size?: number;
    /**
     * The space between two pixels.
     * @default 2
     */
    gap?: number;
    /**
     * The corner radius of a pixel.
     * @default 1
     */
    radius?: number;
    /** The color class of the pixels that trace the series, for example `text-utility-brand-600`. */
    className?: string;
    /** The color class of the pixels that fill the area under the series. The fill uses `className` without it. */
    fillClassName?: string;
    /**
     * The opacity of the pixels that fill the area under the series, before they fade out towards the x-axis.
     * @default 0.4
     */
    fillOpacity?: number;
}

/**
 * A series drawn as a column of pixels at every step along the x-axis: one pixel at the value, and faded pixels under it.
 * Render it inside a Recharts chart, next to an `Area` or `Line` with the same `dataKey` that carries the legend, the tooltip and the active dot.
 */
export const ChartPixelArea = <T,>({
    data,
    dataKey,
    xDataKey,
    size = 6,
    gap = 2,
    radius = 1,
    className,
    fillClassName,
    fillOpacity = 0.4,
}: ChartPixelAreaProps<T>) => {
    const id = useId();
    const plot = usePlotArea();
    const xScale = useXAxisScale();
    const yScale = useYAxisScale();

    if (!plot || !xScale || !yScale) {
        return null;
    }

    const points = data
        .map((item) => ({ x: xScale(item[xDataKey]), y: yScale(item[dataKey]) }))
        .filter((point): point is { x: number; y: number } => typeof point.x === "number" && typeof point.y === "number")
        .sort((a, b) => a.x - b.x);

    const first = points[0];
    const last = points[points.length - 1];

    if (!first || !last) {
        return null;
    }

    const pitch = size + gap;
    // Whole pixels keep the squares sharp when the plot ends on half a pixel.
    const bottom = Math.round(plot.y + plot.height);
    const columns: { left: number; row: number }[] = [];

    // The grid of pixels starts in the bottom left corner of the plot.
    for (let left = Math.round(plot.x); left + pitch <= plot.x + plot.width; left += pitch) {
        const center = left + pitch / 2;

        if (center < first.x || center > last.x) {
            continue;
        }

        // The value at this column lies on the straight line between the two nearest data points.
        const next = points.find((point) => point.x >= center) ?? last;
        const previous = points[Math.max(0, points.indexOf(next) - 1)] ?? first;
        const progress = next.x === previous.x ? 0 : (center - previous.x) / (next.x - previous.x);
        const y = previous.y + (next.y - previous.y) * progress;

        columns.push({ left, row: Math.max(0, Math.floor((bottom - y) / pitch)) });
    }

    return (
        <g>
            <defs>
                <pattern id={`${id}-pixels`} x={Math.round(plot.x)} y={bottom} width={pitch} height={pitch} patternUnits="userSpaceOnUse">
                    <rect x={gap / 2} y={gap / 2} width={size} height={size} rx={radius} fill="currentColor" className={fillClassName ?? className} />
                </pattern>
                <linearGradient id={`${id}-fade`} gradientUnits="userSpaceOnUse" x1={0} y1={plot.y} x2={0} y2={bottom}>
                    <stop offset="0%" stopColor="currentColor" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
                <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x={plot.x} y={plot.y} width={plot.width} height={plot.height} style={{ maskType: "alpha" }}>
                    <rect x={plot.x} y={plot.y} width={plot.width} height={plot.height} fill={`url(#${id}-fade)`} />
                </mask>
            </defs>

            <path
                d={columns.map((column) => `M${column.left},${bottom - column.row * pitch} h${pitch} V${bottom} h${-pitch} Z`).join(" ")}
                fill={`url(#${id}-pixels)`}
                opacity={fillOpacity}
                mask={`url(#${id}-mask)`}
            />

            <g className={className}>
                {columns.map((column) => (
                    <rect
                        key={column.left}
                        x={column.left + gap / 2}
                        y={bottom - (column.row + 1) * pitch + gap / 2}
                        width={size}
                        height={size}
                        rx={radius}
                        fill="currentColor"
                    />
                ))}
            </g>
        </g>
    );
};
