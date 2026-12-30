"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useLayoutEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "@untitledui/icons";
import type {
    LabelProps as AriaLabelProps,
    SliderOutputProps as AriaSliderOutputProps,
    SliderProps as AriaSliderProps,
    SliderThumbProps as AriaSliderThumbProps,
} from "react-aria-components";
import {
    Label as AriaLabel,
    Slider as AriaSlider,
    SliderOutput as AriaSliderOutput,
    SliderStateContext as AriaSliderStateContext,
    SliderThumb as AriaSliderThumb,
    SliderTrack as AriaSliderTrack,
} from "react-aria-components";
import { cx, sortCx } from "@/utils/cx";

/**
 * `inset` is how far the rail extends past the first and last thumb position on each side, with `margin` and
 * `railInset` as its classes. It is half the width of the thumb, so at the lowest and the highest value the
 * thumb and the fill are flush with the ends of the rail. The scale uses the same inset, which lines its marks
 * up with the thumb centers.
 */
const types = sortCx({
    circle: {
        root: "gap-2",
        track: "h-5",
        rail: "h-2 rounded-full bg-quaternary",
        fill: "h-2 rounded-full bg-fg-brand-primary",
        thumb: "size-5 rounded-full",
        handle: "inset-0 rounded-full bg-fg-white shadow-sm ring-2 ring-fg-brand-primary ring-inset",
        thumbWidth: 20,
        inset: 10,
        margin: "mx-2.5",
        railInset: "-inset-x-2.5",
    },
    square: {
        root: "gap-3",
        track: "h-5",
        rail: "h-3 rounded-sm bg-quaternary",
        fill: "h-3 rounded-sm bg-fg-brand-primary",
        thumb: "size-5 rounded-md",
        handle: "inset-0 rounded-md bg-fg-white shadow-sm ring-2 ring-fg-brand-primary ring-inset",
        thumbWidth: 20,
        inset: 10,
        margin: "mx-2.5",
        railInset: "-inset-x-2.5",
    },
    pill: {
        root: "gap-2",
        track: "h-4",
        rail: "h-2 rounded-full bg-quaternary",
        fill: "h-2 rounded-full bg-fg-brand-primary",
        thumb: "h-4 w-8 rounded-full",
        handle: "inset-0 rounded-full bg-fg-white shadow-sm ring-1 ring-secondary",
        thumbWidth: 32,
        inset: 16,
        margin: "mx-4",
        railInset: "-inset-x-4",
    },
    "pill-handle": {
        root: "gap-2",
        track: "h-5",
        rail: "h-2 rounded-full bg-quaternary",
        fill: "h-2 rounded-full bg-fg-brand-primary",
        thumb: "h-5 w-9 rounded-full",
        handle: "inset-0 flex items-center justify-between rounded-full bg-fg-white p-1 shadow-sm ring-1 ring-secondary",
        thumbWidth: 36,
        inset: 18,
        margin: "mx-4.5",
        railInset: "-inset-x-4.5",
    },
    "thick-circle": {
        root: "gap-2",
        track: "h-6",
        rail: "h-6 rounded-full bg-tertiary",
        fill: "h-6 rounded-full bg-fg-brand-primary",
        thumb: "size-6 rounded-full",
        handle: "inset-0.5 rounded-full bg-fg-white",
        thumbWidth: 24,
        inset: 12,
        margin: "mx-3",
        railInset: "-inset-x-3",
    },
    "thick-square": {
        root: "gap-2",
        track: "h-6",
        rail: "h-6 rounded-md bg-tertiary",
        fill: "h-6 rounded-md bg-fg-brand-primary",
        thumb: "h-6 w-5 rounded-md",
        handle: "inset-0.5 rounded-sm bg-fg-white",
        thumbWidth: 20,
        inset: 10,
        margin: "mx-2.5",
        railInset: "-inset-x-2.5",
    },
    "thick-inset": {
        root: "gap-2",
        track: "h-6",
        rail: "h-6 rounded-md bg-tertiary",
        fill: "h-6 rounded-md bg-fg-brand-primary",
        thumb: "h-6 w-3 rounded-lg",
        handle: "inset-1.25 rounded-lg bg-fg-white opacity-50",
        thumbWidth: 12,
        inset: 6,
        margin: "mx-1.5",
        railInset: "-inset-x-1.5",
    },
    "thick-subtle": {
        root: "gap-2",
        track: "h-10",
        rail: "h-10 rounded-lg bg-secondary ring-1 ring-secondary ring-inset",
        fill: "h-10 rounded-lg bg-primary_hover ring-1 ring-secondary backdrop-blur-xs ring-inset",
        thumb: "h-10 w-3.75 rounded-lg",
        handle: "inset-x-1.5 inset-y-3 rounded-lg bg-fg-quaternary opacity-50",
        thumbWidth: 15,
        inset: 7.5,
        margin: "mx-[7.5px]",
        railInset: "-inset-x-[7.5px]",
    },
});

const labelStyles = sortCx({
    default: "hidden",
    bottom: "absolute top-full left-1/2 mt-2 -translate-x-1/2 text-md font-medium text-primary",
    "top-floating":
        "pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full rounded-lg bg-primary_alt px-2 py-1.5 text-xs font-semibold text-secondary shadow-lg ring-1 ring-secondary transition duration-100 ease-linear",
});

export type SliderType = keyof typeof types;

export type SliderLabelPosition = keyof typeof labelStyles;

/** The type set on `Slider.Root`, for the parts inside it. */
const SliderTypeContext = createContext<SliderType>("circle");

const defaultFormatOptions: Intl.NumberFormatOptions = {
    style: "unit",
    unit: "percent",
    maximumFractionDigits: 0,
};

/** Shows a value of 20 as "20%". The `percent` style expects a fraction and would show "2,000%", so it becomes the percent unit. */
export const getSliderFormatOptions = (formatOptions: Intl.NumberFormatOptions = defaultFormatOptions): Intl.NumberFormatOptions =>
    formatOptions.style === "percent" ? { ...formatOptions, style: "unit", unit: "percent" } : formatOptions;

export interface SliderRootProps extends AriaSliderProps {
    /**
     * The visual style of the track and its thumbs.
     * @default "circle"
     */
    type?: SliderType;
}

/**
 * Holds the value of a slider and shares it with the parts inside it. Renders a column that stacks its children.
 */
const SliderRoot = ({ type = "circle", minValue = 0, maxValue = 100, formatOptions, className, ...props }: SliderRootProps) => {
    return (
        <SliderTypeContext.Provider value={type}>
            <AriaSlider
                {...props}
                {...{ minValue, maxValue }}
                formatOptions={getSliderFormatOptions(formatOptions)}
                className={(state) => cx("flex flex-col", types[type].root, typeof className === "function" ? className(state) : className)}
            />
        </SliderTypeContext.Provider>
    );
};

/**
 * The title of a slider. It also names the slider for assistive technology.
 */
const SliderLabel = ({ className, ...props }: AriaLabelProps) => {
    return <AriaLabel {...props} className={cx("text-sm font-medium text-secondary", className)} />;
};

/**
 * The current value of a slider as text. A range shows both values.
 */
const SliderOutput = ({ className, children, ...props }: AriaSliderOutputProps) => {
    return (
        <AriaSliderOutput
            {...props}
            className={(state) => cx("text-sm font-medium text-tertiary tabular-nums", typeof className === "function" ? className(state) : className)}
        >
            {children ?? (({ state }) => state.values.map((value) => state.getFormattedValue(value)).join(" – "))}
        </AriaSliderOutput>
    );
};

/**
 * Keeps the grabbing cursor on the whole page while it is mounted. Without it the cursor flickers
 * during a drag, whenever the pointer runs ahead of the thumb.
 */
const GrabbingCursor = () => {
    useEffect(() => {
        const style = document.createElement("style");
        style.textContent = "* { cursor: grabbing !important; }";
        document.head.appendChild(style);

        return () => style.remove();
    }, []);

    return null;
};

interface SliderThumbProps extends AriaSliderThumbProps {
    /** The value as assistive technology reads it. Without it the value is formatted with the `formatOptions` of the slider. */
    valueText?: string;
}

const SliderThumb = ({ valueText, ...props }: SliderThumbProps) => {
    const inputRef = useRef<HTMLInputElement>(null);

    // React Aria sets the value text from the slider's `formatOptions` and has no prop to change it. It sets it again
    // whenever the value changes, which can leave `valueText` the same, so this runs after every render.
    useLayoutEffect(() => {
        if (valueText !== undefined) inputRef.current?.setAttribute("aria-valuetext", valueText);
    });

    return <AriaSliderThumb {...props} inputRef={inputRef} />;
};

export interface SliderTrackProps {
    /**
     * The visual style of the track and its thumbs. Defaults to the type of the `Slider.Root` it is rendered in.
     * @default "circle"
     */
    type?: SliderType;
    /**
     * Where the value label sits relative to the thumb. `default` hides it, `bottom` places it below, and `top-floating` shows it in a tooltip above while the thumb is hovered, dragged or focused with the keyboard.
     * @default "default"
     */
    labelPosition?: SliderLabelPosition;
    /** Formats the value shown in the label. Called with the raw thumb value. Without it the value is formatted with the `formatOptions` of the slider, a percentage by default. */
    labelFormatter?: (value: number) => string;
    /**
     * The number of tick lines on the track of the `thick-subtle` type. They divide the track into `ticks + 1` equal sections.
     * @default 19
     */
    ticks?: number;
}

/**
 * The track, fill and thumbs of a slider.
 */
const SliderTrack = ({ type: typeProp, labelPosition = "default", labelFormatter, ticks = 19 }: SliderTrackProps) => {
    const contextType = useContext(SliderTypeContext);
    const type = typeProp ?? contextType;
    const styles = types[type];

    return (
        <AriaSliderTrack className={cx("relative", styles.margin, styles.track)}>
            {({ state: { values, getThumbValue, getThumbPercent, getFormattedValue, isThumbDragging } }) => {
                const isRange = values.length > 1;
                const start = isRange ? getThumbPercent(0) : 0;
                const end = getThumbPercent(values.length - 1);

                // The fill runs to the outer edge of each thumb. With one thumb it starts at the beginning of the rail.
                const fillStart = isRange ? `calc(${start * 100}% - ${styles.thumbWidth / 2}px)` : `-${styles.inset}px`;
                const fillWidth = isRange
                    ? `calc(${(end - start) * 100}% + ${styles.thumbWidth}px)`
                    : `calc(${end * 100}% + ${styles.inset + styles.thumbWidth / 2}px)`;

                return (
                    <>
                        {values.some((_, index) => isThumbDragging(index)) && <GrabbingCursor />}

                        <span className={cx("absolute top-1/2 -translate-y-1/2", styles.railInset, styles.rail)}>
                            {type === "thick-subtle" && (
                                // The lines stand 1px after the thumb center for their value
                                <span className="flex size-full items-center justify-between px-2">
                                    {/* A hidden line at each end keeps the visible ones evenly spaced between the two ends. */}
                                    {Array.from({ length: Math.max(0, ticks) + 2 }, (_, index) => (
                                        <span key={index} className="h-3.25 w-px rounded-full bg-border-primary first:invisible last:invisible" />
                                    ))}
                                </span>
                            )}
                        </span>
                        <span className={cx("absolute top-1/2 -translate-y-1/2", styles.fill)} style={{ insetInlineStart: fillStart, width: fillWidth }} />
                        {values.map((_, index) => {
                            return (
                                <SliderThumb
                                    key={index}
                                    index={index}
                                    valueText={labelFormatter?.(getThumbValue(index))}
                                    className={({ isFocusVisible, isDragging }) =>
                                        cx(
                                            "top-1/2 cursor-grab",
                                            styles.thumb,
                                            isFocusVisible && "outline-2 outline-offset-2 outline-focus-ring",
                                            isDragging && "cursor-grabbing",
                                        )
                                    }
                                >
                                    {({ isHovered, isDragging, isFocusVisible }) => (
                                        <>
                                            <span
                                                className={cx(
                                                    "absolute transition duration-100 ease-linear",
                                                    styles.handle,
                                                    (isHovered || isDragging) && "opacity-100",
                                                )}
                                            >
                                                {type === "pill-handle" && (
                                                    <>
                                                        <ChevronLeft aria-hidden="true" className="size-3 stroke-[3px] text-fg-quaternary" />
                                                        <ChevronRight aria-hidden="true" className="size-3 stroke-[3px] text-fg-quaternary" />
                                                    </>
                                                )}
                                            </span>
                                            <AriaSliderOutput
                                                className={cx(
                                                    "whitespace-nowrap",
                                                    labelStyles[labelPosition],
                                                    labelPosition === "top-floating" && !(isHovered || isDragging || isFocusVisible) && "opacity-0",
                                                )}
                                            >
                                                {labelFormatter ? labelFormatter(getThumbValue(index)) : getFormattedValue(getThumbValue(index))}
                                            </AriaSliderOutput>
                                        </>
                                    )}
                                </SliderThumb>
                            );
                        })}
                    </>
                );
            }}
        </AriaSliderTrack>
    );
};

export interface SliderScaleProps {
    /**
     * The marks of the scale: a number of evenly spaced marks from the lowest to the highest value, or the values to mark.
     * @default 11
     */
    marks?: number | number[];
}

/**
 * A row of marks with their values, shown below the track of a slider.
 */
const SliderScale = ({ marks = 11 }: SliderScaleProps) => {
    const state = useContext(AriaSliderStateContext)!;
    const type = useContext(SliderTypeContext);

    const minValue = state.getThumbMinValue(0);
    const maxValue = state.getThumbMaxValue(state.values.length - 1);
    const values = Array.isArray(marks)
        ? marks
        : Array.from({ length: Math.max(2, marks) }, (_, index) => minValue + ((maxValue - minValue) * index) / (Math.max(2, marks) - 1));

    return (
        <div aria-hidden="true" className={cx("relative h-6.5", types[type].margin)}>
            {values.map((value) => (
                <div
                    key={value}
                    style={{ insetInlineStart: `${((value - minValue) * 100) / (maxValue - minValue)}%` }}
                    className="absolute top-0 flex w-5 -translate-x-1/2 flex-col items-center gap-1 rtl:translate-x-1/2"
                >
                    <span className="-my-[0.5px] h-1.25 w-px rounded-full bg-border-primary" />
                    <span className="text-xs whitespace-nowrap text-quaternary">{value}</span>
                </div>
            ))}
        </div>
    );
};

export interface SliderProps extends SliderRootProps, Omit<SliderTrackProps, "type"> {
    /** Text shown above the start of the track. */
    labelStart?: ReactNode;
    /** Text shown above the end of the track. */
    labelEnd?: ReactNode;
    /**
     * Shows a scale with marks and their values below the track. `true` shows eleven evenly spaced marks from `minValue` to `maxValue`. Pass a number to set how many marks there are, or an array to mark specific values.
     * @default false
     */
    scale?: boolean | number | number[];
}

/**
 * A slider with one or more thumbs. For a layout it doesn't cover, compose `Slider.Root`, `Slider.Label`,
 * `Slider.Output`, `Slider.Track` and `Slider.Scale` yourself.
 */
const SliderComponent = ({ labelPosition, labelFormatter, ticks, labelStart, labelEnd, scale = false, ...rest }: SliderProps) => {
    const hasLabels = labelStart !== undefined || labelEnd !== undefined;

    return (
        <SliderRoot {...rest}>
            {hasLabels && (
                <div className="flex gap-3 text-sm font-medium text-tertiary">
                    <span className="flex-1">{labelStart}</span>
                    <span className="flex-1 text-end">{labelEnd}</span>
                </div>
            )}
            <SliderTrack labelPosition={labelPosition} labelFormatter={labelFormatter} ticks={ticks} />
            {scale !== false && <SliderScale marks={scale === true ? undefined : scale} />}
        </SliderRoot>
    );
};

const Slider = SliderComponent as typeof SliderComponent & {
    Root: typeof SliderRoot;
    Label: typeof SliderLabel;
    Output: typeof SliderOutput;
    Track: typeof SliderTrack;
    Scale: typeof SliderScale;
};
Slider.Root = SliderRoot;
Slider.Label = SliderLabel;
Slider.Output = SliderOutput;
Slider.Track = SliderTrack;
Slider.Scale = SliderScale;

export { Slider };
