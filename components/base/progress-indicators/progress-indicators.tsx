"use client";

import type { CSSProperties, ComponentPropsWithRef, ReactNode } from "react";
import { createContext, useContext, useEffect, useId, useState } from "react";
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
     * The number of tick lines on the track of the `thick-subtle` type. They divide the track into `ticks + 1` equal sections.
     * @default 19
     */
    ticks?: number;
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
    /** Accessible name of the progress bar, for when it has no visible label. */
    "aria-label"?: string;
}

interface ProgressBarContextValue {
    /** The value as a percentage of the range from `min` to `max`. */
    percentage: number;
    /** The value text: the result of `valueFormatter`, or the rounded percentage. */
    formattedValue: string | number;
    /** The id that `ProgressBar.Label` renders with, so the track can point at it. */
    labelId: string;
    /** Whether a `ProgressBar.Label` is rendered. */
    hasLabel: boolean;
    setHasLabel: (hasLabel: boolean) => void;
    value: number;
    min: number;
    max: number;
}

const ProgressBarContext = createContext<ProgressBarContextValue | null>(null);

const useProgressBar = (part: string) => {
    const context = useContext(ProgressBarContext);

    if (!context) {
        throw new Error(`ProgressBar.${part} must be used within ProgressBar.Root`);
    }

    return context;
};

/** The type of the track a part is rendered in. `ProgressBar.FloatingValue` needs it to line up with the end of the fill. */
const ProgressBarTrackContext = createContext<ProgressBarType>("default");

interface ProgressBarProviderProps extends Pick<ProgressBarProps, "value" | "min" | "max" | "valueFormatter"> {
    /** Whether a label is rendered from the first render on. Without it, the label is picked up once it has mounted. */
    isLabelled?: boolean;
    children: ReactNode;
}

const ProgressBarProvider = ({ value, min = 0, max = 100, valueFormatter, isLabelled = false, children }: ProgressBarProviderProps) => {
    const labelId = useId();
    const [hasLabel, setHasLabel] = useState(isLabelled);

    const percentage = ((value - min) * 100) / (max - min);
    const formattedValue = valueFormatter ? valueFormatter(value, percentage) : `${percentage.toFixed(0)}%`; // Default to rounded percentage

    return (
        <ProgressBarContext.Provider value={{ value, min, max, percentage, formattedValue, labelId, hasLabel, setHasLabel }}>
            {children}
        </ProgressBarContext.Provider>
    );
};

export interface ProgressBarRootProps extends ComponentPropsWithRef<"div">, Pick<ProgressBarProps, "value" | "min" | "max" | "valueFormatter"> {}

/**
 * Holds the value of a progress bar and shares it with the parts inside it. Renders a column that stacks its children.
 */
const ProgressBarRoot = ({ value, min, max, valueFormatter, className, children, ...props }: ProgressBarRootProps) => {
    return (
        <ProgressBarProvider {...{ value, min, max, valueFormatter }}>
            <div {...props} className={cx("flex flex-col gap-2", className)}>
                {children}
            </div>
        </ProgressBarProvider>
    );
};

/**
 * The title of a progress bar. It also names the track for assistive technology.
 */
const ProgressBarLabel = ({ className, ...props }: ComponentPropsWithRef<"span">) => {
    const { labelId, setHasLabel } = useProgressBar("Label");

    useEffect(() => {
        setHasLabel(true);

        return () => setHasLabel(false);
    }, [setHasLabel]);

    return <span {...props} id={labelId} className={cx("text-sm font-semibold text-secondary", className)} />;
};

/**
 * The value text of a progress bar: the result of `valueFormatter`, or the rounded percentage.
 */
const ProgressBarValue = ({ className, ...props }: Omit<ComponentPropsWithRef<"span">, "children">) => {
    const { formattedValue } = useProgressBar("Value");

    return (
        <span {...props} className={cx("text-sm font-medium text-tertiary tabular-nums", className)}>
            {formattedValue}
        </span>
    );
};

export interface ProgressBarTrackProps extends Pick<ProgressBarProps, "type" | "ticks" | "className" | "progressClassName"> {
    /**
     * Whether to show the value text inside the track. Only the `thick-circle`, `thick-square`, `thick-inset` and `thick-subtle` types have room for it.
     * @default false
     */
    showValue?: boolean;
    /** Parts that are positioned against the track, such as `ProgressBar.FloatingValue`. */
    children?: ReactNode;
    /** Accessible name of the progress bar, for when there is no `ProgressBar.Label`. */
    "aria-label"?: string;
    /** Id of the element that names the progress bar, for when there is no `ProgressBar.Label`. */
    "aria-labelledby"?: string;
}

/**
 * The track of a progress bar and its fill. This is the element with the `progressbar` role.
 */
const ProgressBarTrack = ({
    type = "default",
    ticks = 19,
    className,
    progressClassName,
    showValue = false,
    children,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
}: ProgressBarTrackProps) => {
    const { value, min, max, percentage, formattedValue, labelId, hasLabel } = useProgressBar("Track");
    const styles = types[type];

    return (
        <div
            role="progressbar"
            aria-valuenow={value}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-label={ariaLabel}
            aria-labelledby={hasLabel ? labelId : ariaLabelledBy}
            className={cx("group/progress relative w-full", styles.track, className)}
        >
            {type === "thick-subtle" && (
                <div className="flex size-full items-center justify-between px-[10.5px]">
                    {/* A hidden line at each end keeps the visible ones evenly spaced between the two ends. */}
                    {Array.from({ length: Math.max(0, ticks) + 2 }, (_, index) => (
                        <span key={index} className="h-3.25 w-px rounded-full bg-border-primary first:invisible last:invisible" />
                    ))}
                </div>
            )}

            {type === "thick-inset" && showValue && (
                <span className="absolute inset-y-0 end-1.5 flex items-center text-xs font-semibold text-quaternary tabular-nums">{formattedValue}</span>
            )}

            <div className={cx("absolute", styles.inner)}>
                <div
                    style={{ width: `${percentage}%` }}
                    className={cx("relative h-full overflow-hidden transition-[width] duration-75 ease-linear", styles.fill, progressClassName)}
                >
                    {(type === "thick-circle" || type === "thick-square") && showValue && (
                        <span className="absolute inset-y-0 end-1.5 flex items-center text-xs font-semibold text-white tabular-nums">{formattedValue}</span>
                    )}
                    {type === "thick-subtle" && showValue && (
                        <span className="absolute inset-y-0 end-4.75 flex items-center text-xs font-semibold text-quaternary tabular-nums">
                            {formattedValue}
                        </span>
                    )}

                    {type === "thick-inset" && (
                        <span className="absolute inset-y-1.25 end-1.25 w-0.5 rounded-lg bg-fg-white opacity-50 transition duration-100 ease-linear group-hover/progress:opacity-100" />
                    )}
                    {type === "thick-subtle" && (
                        <span className="absolute inset-y-3 end-1.5 w-0.75 rounded-lg bg-fg-quaternary opacity-50 transition duration-100 ease-linear group-hover/progress:opacity-100" />
                    )}
                </div>
            </div>

            <ProgressBarTrackContext.Provider value={type}>{children}</ProgressBarTrackContext.Provider>
        </div>
    );
};

export interface ProgressBarFloatingValueProps {
    /**
     * Whether the tooltip sits above or below the track.
     * @default "top"
     */
    placement?: "top" | "bottom";
    /** The class name applied to the tooltip. */
    className?: string;
}

/**
 * The value text in a tooltip that follows the end of the fill. Must be rendered inside `ProgressBar.Track`.
 */
const ProgressBarFloatingValue = ({ placement = "top", className }: ProgressBarFloatingValueProps) => {
    const { percentage, formattedValue } = useProgressBar("FloatingValue");
    const styles = types[useContext(ProgressBarTrackContext)];

    // The tooltip is centered on the last `handleWidth` pixels of the fill.
    const style: CSSProperties = {
        insetInlineStart: `calc(${styles.inset}px + (100% - ${styles.inset * 2}px) * ${percentage / 100} - ${styles.handleWidth / 2}px)`,
    };

    return (
        <div style={style} className={cx(floatingLabelStyles, placement === "top" ? "-top-2 -translate-y-full" : "-bottom-2 translate-y-full", className)}>
            <div className="text-xs font-semibold text-secondary tabular-nums">{formattedValue}</div>
        </div>
    );
};

/**
 * A basic progress bar component: the track and its fill, without any text.
 */
export const ProgressBarBase = ({ value, min, max, type, ticks, className, progressClassName, "aria-label": ariaLabel }: ProgressBarProps) => {
    return (
        <ProgressBarProvider {...{ value, min, max }}>
            <ProgressBarTrack {...{ type, ticks, className, progressClassName }} aria-label={ariaLabel} />
        </ProgressBarProvider>
    );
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
 * For a layout it doesn't cover, compose `ProgressBar.Root`, `ProgressBar.Label`, `ProgressBar.Value`,
 * `ProgressBar.Track` and `ProgressBar.FloatingValue` yourself.
 */
const ProgressBarComponent = ({
    value,
    min,
    max,
    type,
    ticks,
    valueFormatter,
    label,
    labelPosition,
    className,
    progressClassName,
    "aria-label": ariaLabel,
}: ProgressIndicatorWithTextProps) => {
    const positions = Array.isArray(labelPosition) ? labelPosition : labelPosition ? [labelPosition] : [];
    const hasPosition = (position: ProgressBarLabelPosition) => positions.includes(position);

    let content = (
        <ProgressBarTrack {...{ type, ticks, className, progressClassName }} aria-label={ariaLabel} showValue={hasPosition("inset")}>
            {hasPosition("top-floating") && <ProgressBarFloatingValue placement="top" />}
            {hasPosition("bottom-floating") && <ProgressBarFloatingValue placement="bottom" />}
        </ProgressBarTrack>
    );

    if (hasPosition("right")) {
        content = (
            <div className="flex items-center gap-3">
                {content}
                {/* The negative margin keeps the row as tall as the track, so the text doesn't add height to the thin types. */}
                <ProgressBarValue className="-my-2.5 shrink-0" />
            </div>
        );
    }

    if (hasPosition("bottom")) {
        content = (
            <div className="flex flex-col items-end gap-2">
                {content}
                <ProgressBarValue className="text-secondary" />
            </div>
        );
    }

    if (label !== undefined || hasPosition("top")) {
        content = (
            <div className="flex flex-col gap-2">
                <div className="flex gap-3">
                    {label !== undefined ? <ProgressBarLabel className="flex-1">{label}</ProgressBarLabel> : <span className="flex-1" />}
                    {hasPosition("top") && <ProgressBarValue className="shrink-0" />}
                </div>
                {content}
            </div>
        );
    }

    return (
        <ProgressBarProvider {...{ value, min, max, valueFormatter }} isLabelled={label !== undefined}>
            {content}
        </ProgressBarProvider>
    );
};

const ProgressBar = ProgressBarComponent as typeof ProgressBarComponent & {
    Root: typeof ProgressBarRoot;
    Label: typeof ProgressBarLabel;
    Value: typeof ProgressBarValue;
    Track: typeof ProgressBarTrack;
    FloatingValue: typeof ProgressBarFloatingValue;
};
ProgressBar.Root = ProgressBarRoot;
ProgressBar.Label = ProgressBarLabel;
ProgressBar.Value = ProgressBarValue;
ProgressBar.Track = ProgressBarTrack;
ProgressBar.FloatingValue = ProgressBarFloatingValue;

export { ProgressBar };
