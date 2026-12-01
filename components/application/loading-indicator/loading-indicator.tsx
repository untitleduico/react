"use client";

import { cx } from "@/utils/cx";

/**
 * Spinner geometry in pixels, as drawn in Figma: the layout box, the stroke width and the radius of the stroke's centre line.
 * The `xl` spinners and the `lg` dot circle are 2px wider than their box, so the SVGs let them overflow.
 */
const styles = {
    xs: {
        root: "gap-2",
        label: "text-xs font-medium",
        spinner: "size-4",
        dots: "-m-0.5 size-5",
        box: 16,
        stroke: 2,
        dotStroke: 2,
        radius: 7,
        bleed: 2,
    },
    sm: {
        root: "gap-2",
        label: "text-sm font-medium",
        spinner: "size-8",
        dots: "-m-1 size-10",
        box: 32,
        stroke: 4,
        dotStroke: 4,
        radius: 14,
        bleed: 4,
    },
    md: {
        root: "gap-3",
        label: "text-sm font-medium",
        spinner: "size-12",
        dots: "-m-1 size-14",
        box: 48,
        stroke: 6,
        dotStroke: 6,
        radius: 21,
        bleed: 4,
    },
    lg: {
        root: "gap-3",
        label: "text-lg font-medium",
        spinner: "size-14",
        dots: "-m-1 size-16",
        box: 56,
        stroke: 6,
        dotStroke: 8,
        radius: 25,
        bleed: 4,
    },
    xl: {
        root: "gap-4",
        label: "text-lg font-medium",
        spinner: "size-16",
        dots: "-m-1 size-18",
        box: 64,
        stroke: 8,
        dotStroke: 8,
        radius: 29,
        bleed: 4,
    },
};

interface LoadingIndicatorProps {
    /**
     * The visual style of the loading indicator.
     * @default 'line-simple'
     */
    type?: "line-simple" | "line-spinner" | "dot-circle";
    /**
     * The size of the loading indicator.
     * @default 'sm'
     */
    size?: "xs" | "sm" | "md" | "lg" | "xl";
    /**
     * Optional text label displayed below the indicator.
     */
    label?: string;
}

export const LoadingIndicator = ({ type = "line-simple", size = "sm", label }: LoadingIndicatorProps) => {
    const { box, stroke, dotStroke, radius, bleed, spinner, dots } = styles[size];
    const center = box / 2;

    const renderSpinner = () => {
        if (type === "line-spinner") {
            return (
                <svg className={cx("animate-spin overflow-visible", spinner)} viewBox={`0 0 ${box} ${box}`} fill="none">
                    <circle className="stroke-bg-primary" cx={center} cy={center} r={radius} strokeWidth={stroke} />
                    <circle
                        className="stroke-fg-brand-primary"
                        cx={center}
                        cy={center}
                        r={radius}
                        strokeWidth={stroke}
                        strokeLinecap="round"
                        pathLength="100"
                        strokeDasharray="60 40"
                        transform={`rotate(-135 ${center} ${center})`}
                    />
                </svg>
            );
        }

        if (type === "dot-circle") {
            return (
                // The SVG is larger than the layout box by `bleed` on each side, like the mask in Figma, so the mask covers the dots that overflow the box.
                <svg
                    className={cx("shrink-0 animate-spin [mask-image:conic-gradient(from_259.08deg,black,transparent_331.875deg)]", dots)}
                    viewBox={`${-bleed} ${-bleed} ${box + bleed * 2} ${box + bleed * 2}`}
                    fill="none"
                >
                    {/* 16 evenly spaced dots: zero-length dashes with round caps. */}
                    <circle
                        className="stroke-fg-brand-primary"
                        cx={center}
                        cy={center}
                        r={radius}
                        strokeWidth={dotStroke}
                        strokeLinecap="round"
                        pathLength="16"
                        strokeDasharray="0 1"
                    />
                </svg>
            );
        }

        // Default case: type === "line-simple"
        return (
            <svg className={cx("animate-spin overflow-visible", spinner)} viewBox={`0 0 ${box} ${box}`} fill="none">
                <circle className="stroke-bg-tertiary" cx={center} cy={center} r={radius} strokeWidth={stroke} />
                <circle
                    className="stroke-fg-brand-primary"
                    cx={center}
                    cy={center}
                    r={radius}
                    strokeWidth={stroke}
                    strokeLinecap="round"
                    pathLength="100"
                    strokeDasharray="25 75"
                    transform={`rotate(-90 ${center} ${center})`}
                />
            </svg>
        );
    };

    return (
        <div className={cx("flex flex-col items-center justify-center", styles[size].root)}>
            {renderSpinner()}
            {label && <span className={cx("text-secondary", styles[size].label)}>{label}</span>}
        </div>
    );
};
