"use client";

import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "@untitledui/icons";
import type { SliderProps as AriaSliderProps } from "react-aria-components";
import {
    Label as AriaLabel,
    Slider as AriaSlider,
    SliderOutput as AriaSliderOutput,
    SliderThumb as AriaSliderThumb,
    SliderTrack as AriaSliderTrack,
} from "react-aria-components";
import { cx, sortCx } from "@/utils/cx";

/**
 * How far the track extends past the first and last thumb position on each side.
 * A thumb sits fully inside the track at the minimum and maximum, and the marks
 * of the scale line up with the thumb centers.
 */
const TRACK_INSET = 10;

const types = sortCx({
    circle: {
        root: "gap-2",
        track: "h-5",
        rail: "h-2 rounded-full bg-quaternary",
        fill: "h-2 rounded-full bg-fg-brand-primary",
        thumb: "size-5 rounded-full",
        handle: "inset-0 rounded-full bg-fg-white shadow-sm ring-2 ring-fg-brand-primary ring-inset",
        thumbWidth: 20,
    },
    square: {
        root: "gap-3",
        track: "h-5",
        rail: "h-3 rounded-sm bg-quaternary",
        fill: "h-3 rounded-sm bg-fg-brand-primary",
        thumb: "size-5 rounded-md",
        handle: "inset-0 rounded-md bg-fg-white shadow-sm ring-2 ring-fg-brand-primary ring-inset",
        thumbWidth: 20,
    },
    pill: {
        root: "gap-2",
        track: "h-4",
        rail: "h-2 rounded-full bg-quaternary",
        fill: "h-2 rounded-full bg-fg-brand-primary",
        thumb: "h-4 w-8 rounded-full",
        handle: "inset-0 rounded-full bg-fg-white shadow-sm ring-1 ring-secondary",
        thumbWidth: 32,
    },
    "pill-handle": {
        root: "gap-2",
        track: "h-5",
        rail: "h-2 rounded-full bg-quaternary",
        fill: "h-2 rounded-full bg-fg-brand-primary",
        thumb: "h-5 w-9 rounded-full",
        handle: "inset-0 flex items-center justify-between rounded-full bg-fg-white p-1 shadow-sm ring-1 ring-secondary",
        thumbWidth: 36,
    },
    "thick-circle": {
        root: "gap-2",
        track: "h-6",
        rail: "h-6 rounded-full bg-tertiary",
        fill: "h-6 rounded-full bg-fg-brand-primary",
        thumb: "size-6 rounded-full",
        handle: "inset-0.5 rounded-full bg-fg-white",
        thumbWidth: 24,
    },
    "thick-square": {
        root: "gap-2",
        track: "h-6",
        rail: "h-6 rounded-md bg-tertiary",
        fill: "h-6 rounded-md bg-fg-brand-primary",
        thumb: "h-6 w-5 rounded-md",
        handle: "inset-0.5 rounded-sm bg-fg-white",
        thumbWidth: 20,
    },
    "thick-inset": {
        root: "gap-2",
        track: "h-6",
        rail: "h-6 rounded-md bg-tertiary",
        fill: "h-6 rounded-md bg-fg-brand-primary",
        thumb: "h-6 w-3 rounded-lg",
        handle: "inset-1.25 rounded-lg bg-fg-white opacity-50",
        thumbWidth: 12,
    },
    "thick-subtle": {
        root: "gap-2",
        track: "h-10",
        rail: "h-10 rounded-lg bg-secondary ring-1 ring-secondary ring-inset",
        fill: "h-10 rounded-lg bg-primary_hover ring-1 ring-secondary backdrop-blur-xs ring-inset",
        thumb: "h-10 w-3.75 rounded-lg",
        handle: "inset-x-1.5 inset-y-3 rounded-lg bg-fg-quaternary opacity-50",
        thumbWidth: 15,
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

/** Number of marks the scale shows when `scale` is `true`. */
const DEFAULT_SCALE_MARKS = 11;

/** Number of tick lines behind the `thick-subtle` track, including the hidden first and last one. */
const SUBTLE_TRACK_TICKS = 21;

export interface SliderTrackProps {
    /**
     * The visual style of the track and its thumbs.
     * @default "circle"
     */
    type?: SliderType;
    /**
     * Where the value label sits relative to the thumb. `default` hides it, `bottom` places it below, and `top-floating` shows it in a tooltip above while the thumb is hovered, dragged or focused with the keyboard.
     * @default "default"
     */
    labelPosition?: SliderLabelPosition;
    /** Formats the value shown in the label. Called with the raw thumb value. Without it the value is formatted as a percentage. */
    labelFormatter?: (value: number) => string;
}

/**
 * The track, fill and thumbs of a slider. Must be rendered inside a React Aria `Slider`.
 */
export const SliderTrack = ({ type = "circle", labelPosition = "default", labelFormatter }: SliderTrackProps) => {
    const styles = types[type];

    return (
        <AriaSliderTrack className={cx("relative mx-2.5", styles.track)}>
            {({ state: { values, getThumbValue, getThumbPercent, getFormattedValue } }) => {
                const isRange = values.length > 1;
                const start = isRange ? getThumbPercent(0) : 0;
                const end = getThumbPercent(values.length - 1);

                // The fill runs to the outer edge of each thumb. With one thumb it starts at the beginning of the track.
                const fillStart = isRange ? `calc(${start * 100}% - ${styles.thumbWidth / 2}px)` : `-${TRACK_INSET}px`;
                const fillWidth = isRange
                    ? `calc(${(end - start) * 100}% + ${styles.thumbWidth}px)`
                    : `calc(${end * 100}% + ${TRACK_INSET + styles.thumbWidth / 2}px)`;

                return (
                    <>
                        <span className={cx("absolute -inset-x-2.5 top-1/2 -translate-y-1/2", styles.rail)}>
                            {type === "thick-subtle" && (
                                <span className="flex size-full items-center justify-between px-[10.5px]">
                                    {Array.from({ length: SUBTLE_TRACK_TICKS }, (_, index) => (
                                        <span key={index} className="h-3.25 w-px rounded-full bg-border-primary first:invisible last:invisible" />
                                    ))}
                                </span>
                            )}
                        </span>
                        <span className={cx("absolute top-1/2 -translate-y-1/2", styles.fill)} style={{ insetInlineStart: fillStart, width: fillWidth }} />
                        {values.map((_, index) => {
                            return (
                                <AriaSliderThumb
                                    key={index}
                                    index={index}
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
                                                {labelFormatter ? labelFormatter(getThumbValue(index)) : getFormattedValue(getThumbValue(index) / 100)}
                                            </AriaSliderOutput>
                                        </>
                                    )}
                                </AriaSliderThumb>
                            );
                        })}
                    </>
                );
            }}
        </AriaSliderTrack>
    );
};

export interface SliderScaleProps {
    /** The values to mark, or `true` for eleven evenly spaced marks from `minValue` to `maxValue`. */
    marks: true | number[];
    /** The lowest value of the slider. */
    minValue: number;
    /** The highest value of the slider. */
    maxValue: number;
}

/**
 * A row of marks with their values, shown below the track of a slider.
 */
export const SliderScale = ({ marks, minValue, maxValue }: SliderScaleProps) => {
    const values =
        marks === true
            ? Array.from({ length: DEFAULT_SCALE_MARKS }, (_, index) => minValue + ((maxValue - minValue) * index) / (DEFAULT_SCALE_MARKS - 1))
            : marks;

    return (
        <div aria-hidden="true" className="relative mx-2.5 h-6.5">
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

export interface SliderProps extends AriaSliderProps, SliderTrackProps {
    /** Text shown above the start of the track. */
    labelStart?: ReactNode;
    /** Text shown above the end of the track. */
    labelEnd?: ReactNode;
    /**
     * Shows a scale with marks and their values below the track. `true` shows eleven evenly spaced marks from `minValue` to `maxValue`. Pass an array to mark specific values.
     * @default false
     */
    scale?: boolean | number[];
}

export const Slider = ({
    type = "circle",
    labelPosition = "default",
    minValue = 0,
    maxValue = 100,
    labelFormatter,
    formatOptions,
    labelStart,
    labelEnd,
    scale = false,
    className,
    ...rest
}: SliderProps) => {
    // Format thumb value as percentage by default.
    const defaultFormatOptions: Intl.NumberFormatOptions = {
        style: "percent",
        maximumFractionDigits: 0,
    };

    const hasLabels = labelStart !== undefined || labelEnd !== undefined;

    return (
        <AriaSlider
            {...rest}
            {...{ minValue, maxValue }}
            formatOptions={formatOptions ?? defaultFormatOptions}
            className={(state) => cx("flex flex-col", types[type].root, typeof className === "function" ? className(state) : className)}
        >
            <AriaLabel className="hidden" />
            {hasLabels && (
                <div className="flex gap-3 text-sm font-medium text-tertiary">
                    <span className="flex-1">{labelStart}</span>
                    <span className="flex-1 text-end">{labelEnd}</span>
                </div>
            )}
            <SliderTrack type={type} labelPosition={labelPosition} labelFormatter={labelFormatter} />
            {scale !== false && <SliderScale marks={scale} minValue={minValue} maxValue={maxValue} />}
        </AriaSlider>
    );
};
