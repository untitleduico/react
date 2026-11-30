"use client";

import type { CSSProperties, ReactNode } from "react";
import { useId } from "react";
import { cx, sortCx } from "@/utils/cx";

const types = sortCx({
    default: {
        track: "h-2 rounded-full bg-quaternary",
        inner: "inset-0",
        fill: "rounded-full bg-fg-brand-primary",
        handleWidth: 8,
        inset: 0,
    },
    square: {
        track: "h-3 rounded-sm bg-quaternary",
        inner: "inset-0",
        fill: "rounded-sm bg-fg-brand-primary",
        handleWidth: 12,
        inset: 0,
    },
    "thick-circle": {
        track: "h-6 rounded-full bg-tertiary",
        inner: "inset-0",
        fill: "rounded-full bg-fg-brand-primary",
        handleWidth: 24,
        inset: 0,
    },
    "thick-square": {
        track: "h-6 rounded-md bg-tertiary",
        inner: "inset-0",
        fill: "rounded-md bg-fg-brand-primary",
        handleWidth: 24,
        inset: 0,
    },
    "thick-inset": {
        track: "h-6 rounded-md bg-tertiary",
        inner: "inset-0",
        fill: "rounded-md bg-fg-brand-primary",
        handleWidth: 12,
        inset: 0,
    },
    "inner-circle": {
        track: "h-5 rounded-full bg-primary ring-1 ring-secondary ring-inset",
        inner: "inset-0.75",
        fill: "rounded-full bg-tertiary ring-1 ring-secondary ring-inset",
        handleWidth: 20,
        inset: 3,
    },
    "inner-square": {
        track: "h-5 rounded-md bg-primary ring-1 ring-secondary ring-inset",
        inner: "inset-0.75",
        fill: "rounded-sm bg-tertiary ring-1 ring-secondary ring-inset",
        handleWidth: 20,
        inset: 3,
    },
    "thick-subtle": {
        track: "h-10 rounded-lg bg-secondary ring-1 ring-secondary ring-inset",
        inner: "inset-0",
        fill: "rounded-lg bg-primary_hover ring-1 ring-secondary backdrop-blur-xs ring-inset",
        handleWidth: 15,
        inset: 0,
    },
});

export type ProgressBarType = keyof typeof types;

/** Number of tick lines behind the `thick-subtle` track, including the hidden first and last one. */
const SUBTLE_TRACK_TICKS = 21;

const floatingLabelStyles = "absolute -translate-x-1/2 rounded-lg bg-primary_alt px-2 py-1.5 shadow-lg ring-1 ring-secondary rtl:translate-x-1/2";

export interface ProgressBarProps {
    /**
     * The current value of the progress bar.
     */
    value: number;
    /**
     * The minimum value of the progress bar.
     * @default 0
     */
    min?: number;
    /**
     * The maximum value of the progress bar.
     * @default 100
     */
    max?: number;
    /**
     * The visual style of the track and its fill.
     * @default "default"
     */
    type?: ProgressBarType;
    /**
     * Optional additional CSS class names for the progress bar container.
     */
    className?: string;
    /**
     * Optional additional CSS class names for the progress bar indicator element.
     */
    progressClassName?: string;
    /**
     * Optional function to format the displayed value.
     * It receives the raw value and the calculated percentage.
     */
    valueFormatter?: (value: number, valueInPercentage: number) => string | number;
}

interface ProgressBarTrackProps extends Omit<ProgressBarProps, "valueFormatter"> {
    /** Value text shown inside the track. Only the `thick-circle`, `thick-square`, `thick-inset` and `thick-subtle` types have room for it. */
    insetLabel?: ReactNode;
    /** Value text shown in a tooltip above the end of the fill. */
    topFloatingLabel?: ReactNode;
    /** Value text shown in a tooltip below the end of the fill. */
    bottomFloatingLabel?: ReactNode;
    /** Id of the element that labels the progress bar. */
    "aria-labelledby"?: string;
}

const ProgressBarTrack = ({
    value,
    min = 0,
    max = 100,
    type = "default",
    className,
    progressClassName,
    insetLabel,
    topFloatingLabel,
    bottomFloatingLabel,
    "aria-labelledby": ariaLabelledBy,
}: ProgressBarTrackProps) => {
    const percentage = ((value - min) * 100) / (max - min);
    const styles = types[type];

    // The tooltip is centered on the last `handleWidth` pixels of the fill.
    const floatingLabelStyle: CSSProperties = {
        insetInlineStart: `calc(${styles.inset}px + (100% - ${styles.inset * 2}px) * ${percentage / 100} - ${styles.handleWidth / 2}px)`,
    };

    return (
        <div
            role="progressbar"
            aria-valuenow={value}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-labelledby={ariaLabelledBy}
            className={cx("group/progress relative w-full", styles.track, className)}
        >
            {type === "thick-subtle" && (
                <div className="flex size-full items-center justify-between px-[10.5px]">
                    {Array.from({ length: SUBTLE_TRACK_TICKS }, (_, index) => (
                        <span key={index} className="h-3.25 w-px rounded-full bg-border-primary first:invisible last:invisible" />
                    ))}
                </div>
            )}

            {type === "thick-inset" && insetLabel !== undefined && (
                <span className="absolute inset-y-0 end-1.5 flex items-center text-xs font-semibold text-quaternary tabular-nums">{insetLabel}</span>
            )}

            <div className={cx("absolute", styles.inner)}>
                <div
                    style={{ width: `${percentage}%` }}
                    className={cx("relative h-full overflow-hidden transition-[width] duration-75 ease-linear", styles.fill, progressClassName)}
                >
                    {(type === "thick-circle" || type === "thick-square") && insetLabel !== undefined && (
                        <span className="absolute inset-y-0 end-1.5 flex items-center text-xs font-semibold text-white tabular-nums">{insetLabel}</span>
                    )}
                    {type === "thick-subtle" && insetLabel !== undefined && (
                        <span className="absolute inset-y-0 end-4.75 flex items-center text-xs font-semibold text-quaternary tabular-nums">{insetLabel}</span>
                    )}

                    {type === "thick-inset" && (
                        <span className="absolute inset-y-1.25 end-1.25 w-0.5 rounded-lg bg-fg-white opacity-50 transition duration-100 ease-linear group-hover/progress:opacity-100" />
                    )}
                    {type === "thick-subtle" && (
                        <span className="absolute inset-y-3 end-1.5 w-0.75 rounded-lg bg-fg-quaternary opacity-50 transition duration-100 ease-linear group-hover/progress:opacity-100" />
                    )}
                </div>
            </div>

            {topFloatingLabel !== undefined && (
                <div style={floatingLabelStyle} className={cx(floatingLabelStyles, "-top-2 -translate-y-full")}>
                    <div className="text-xs font-semibold text-secondary tabular-nums">{topFloatingLabel}</div>
                </div>
            )}
            {bottomFloatingLabel !== undefined && (
                <div style={floatingLabelStyle} className={cx(floatingLabelStyles, "-bottom-2 translate-y-full")}>
                    <div className="text-xs font-semibold text-secondary tabular-nums">{bottomFloatingLabel}</div>
                </div>
            )}
        </div>
    );
};

/**
 * A basic progress bar component.
 */
export const ProgressBarBase = ({ value, min = 0, max = 100, type = "default", className, progressClassName }: ProgressBarProps) => {
    return <ProgressBarTrack {...{ value, min, max, type, className, progressClassName }} />;
};

type ProgressBarLabelPosition = "top" | "right" | "bottom" | "inset" | "top-floating" | "bottom-floating";

export interface ProgressIndicatorWithTextProps extends ProgressBarProps {
    /** Text shown above the start of the progress bar. It also labels the progress bar for assistive technology. */
    label?: ReactNode;
    /**
     * Specifies the layout of the text relative to the progress bar. Pass an array to show the text in several places at once.
     * - `top`: Text is displayed above the progress bar, aligned to the end.
     * - `right`: Text is displayed to the right of the progress bar.
     * - `bottom`: Text is displayed below the progress bar, aligned to the right.
     * - `inset`: Text is displayed inside the progress bar. Only the `thick-circle`, `thick-square`, `thick-inset` and `thick-subtle` types support it.
     * - `top-floating`: Text is displayed in a floating tooltip above the progress indicator.
     * - `bottom-floating`: Text is displayed in a floating tooltip below the progress indicator.
     */
    labelPosition?: ProgressBarLabelPosition | ProgressBarLabelPosition[];
}

/**
 * A progress bar component that displays the value text in various configurable layouts.
 */
export const ProgressBar = ({
    value,
    min = 0,
    max = 100,
    type = "default",
    valueFormatter,
    label,
    labelPosition,
    className,
    progressClassName,
}: ProgressIndicatorWithTextProps) => {
    const labelId = useId();
    const percentage = ((value - min) * 100) / (max - min);
    const formattedValue = valueFormatter ? valueFormatter(value, percentage) : `${percentage.toFixed(0)}%`; // Default to rounded percentage

    const positions = Array.isArray(labelPosition) ? labelPosition : labelPosition ? [labelPosition] : [];
    const hasPosition = (position: ProgressBarLabelPosition) => positions.includes(position);

    let content = (
        <ProgressBarTrack
            {...{ value, min, max, type, className, progressClassName }}
            aria-labelledby={label !== undefined ? labelId : undefined}
            insetLabel={hasPosition("inset") ? formattedValue : undefined}
            topFloatingLabel={hasPosition("top-floating") ? formattedValue : undefined}
            bottomFloatingLabel={hasPosition("bottom-floating") ? formattedValue : undefined}
        />
    );

    if (hasPosition("right")) {
        content = (
            <div className="flex items-center gap-3">
                {content}
                {/* The negative margin keeps the row as tall as the track, so the text doesn't add height to the thin types. */}
                <span className="-my-2.5 shrink-0 text-sm font-medium text-tertiary tabular-nums">{formattedValue}</span>
            </div>
        );
    }

    if (hasPosition("bottom")) {
        content = (
            <div className="flex flex-col items-end gap-2">
                {content}
                <span className="text-sm font-medium text-secondary tabular-nums">{formattedValue}</span>
            </div>
        );
    }

    if (label === undefined && !hasPosition("top")) {
        return content;
    }

    return (
        <div className="flex flex-col gap-2">
            <div className="flex gap-3">
                <span id={labelId} className="flex-1 text-sm font-semibold text-secondary">
                    {label}
                </span>
                {hasPosition("top") && <span className="shrink-0 text-sm font-medium text-tertiary tabular-nums">{formattedValue}</span>}
            </div>
            {content}
        </div>
    );
};
