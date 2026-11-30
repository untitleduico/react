"use client";

import type { ReactNode } from "react";
import { useId } from "react";
import { cx } from "@/utils/cx";

export type CreditCardChipType = "gold" | "silver" | "neutral" | "white" | "glass" | "liquid-glass";
export type CreditCardLogoType = "mastercard" | "visa";
export type CreditCardLogoColor = "brand" | "white" | "silver" | "gold" | "glass" | "liquid-glass";
export type PaypassIconColor = "neutral" | "white" | "silver" | "gold" | "glass" | "liquid-glass";

type GradientStop = [offset: number, color: string, opacity?: number];

/** Vector paths */
const CHIP_GROOVE =
    "M19 9L13 9L13 15L19 15L19 9ZM13 9L11.172 7.172C10.421 6.421 9.404 6 8.343 6L0 6M13 15L9.877 17.499C8.69 18.448 8 19.884 8 21.403L8 24M0 12L10 12M22 12L32 12M0 18L5 18M27 6L32 6M16 0L16 6.5M16 17L16 24M19 15L20.828 16.828C21.579 17.579 22.596 18 23.657 18L32 18M19 9L22.123 6.501C23.31 5.552 24 4.116 24 2.597L24 0";

const PAYPASS_ARCS =
    "M0 6.857C0.764 8.014 1.17 9.351 1.17 10.714C1.17 12.078 0.764 13.414 0 14.571M13.714 0C15.595 3.258 16.585 6.953 16.585 10.714C16.585 14.476 15.595 18.171 13.714 21.429M9 2.357C10.467 4.898 11.239 7.78 11.239 10.714C11.239 13.648 10.467 16.531 9 19.071M4.5 4.521C5.561 6.378 6.119 8.485 6.119 10.629C6.119 12.773 5.561 14.879 4.5 16.736";

const PAYPASS_SHAPE =
    "M16.585 12C16.585 8.464 15.654 4.99 13.886 1.928C13.531 1.313 13.742 0.527 14.357 0.172C14.972 -0.183 15.759 0.028 16.114 0.643C18.107 4.096 19.157 8.013 19.157 12C19.157 15.987 18.107 19.904 16.114 23.357C15.759 23.972 14.972 24.183 14.357 23.828C13.742 23.473 13.532 22.687 13.886 22.072C15.654 19.01 16.585 15.535 16.585 12ZM11.239 12C11.239 9.291 10.526 6.631 9.172 4.286C8.817 3.671 9.028 2.885 9.643 2.53C10.258 2.175 11.044 2.385 11.399 3C12.979 5.736 13.811 8.84 13.811 12C13.811 15.159 12.979 18.263 11.399 21C11.044 21.615 10.258 21.825 9.643 21.47C9.028 21.115 8.817 20.329 9.172 19.714C10.527 17.369 11.239 14.708 11.239 12ZM6.119 11.915C6.119 9.994 5.619 8.107 4.669 6.445C4.317 5.828 4.531 5.043 5.148 4.691C5.764 4.339 6.55 4.553 6.902 5.17C8.074 7.221 8.691 9.548 8.691 11.915C8.691 14.282 8.074 16.607 6.902 18.659C6.55 19.275 5.764 19.49 5.148 19.138C4.531 18.786 4.317 18 4.669 17.383C5.619 15.722 6.119 13.835 6.119 11.915ZM1.169 12C1.169 10.893 0.841 9.802 0.213 8.852C-0.178 8.26 -0.016 7.461 0.577 7.07C1.169 6.678 1.966 6.842 2.358 7.434C3.259 8.798 3.741 10.38 3.741 12C3.741 13.62 3.259 15.203 2.358 16.566C1.966 17.158 1.169 17.322 0.577 16.93C-0.016 16.539 -0.178 15.741 0.213 15.148C0.841 14.198 1.169 13.107 1.169 12Z";

const VISA =
    "M20.628 0.309L13.515 17.235L8.874 17.235L5.374 3.728C5.161 2.896 4.977 2.591 4.33 2.24C3.276 1.669 1.533 1.134 0 0.802L0.104 0.309L7.574 0.309C8.527 0.309 9.383 0.941 9.599 2.035L11.448 11.829L16.016 0.309L20.628 0.309ZM38.812 11.709C38.831 7.242 32.618 6.996 32.661 5C32.674 4.393 33.254 3.747 34.523 3.582C35.152 3.5 36.886 3.437 38.852 4.34L39.623 0.75C38.566 0.368 37.207 0 35.516 0C31.177 0 28.123 2.301 28.097 5.595C28.069 8.032 30.277 9.391 31.94 10.201C33.651 11.03 34.225 11.563 34.219 12.305C34.207 13.44 32.854 13.942 31.59 13.961C29.383 13.995 28.103 13.366 27.082 12.893L26.287 16.601C27.312 17.07 29.206 17.479 31.169 17.5C35.781 17.5 38.798 15.228 38.812 11.709ZM50.271 17.236L54.331 17.236L50.787 0.309L47.039 0.309C46.197 0.309 45.486 0.799 45.171 1.551L38.583 17.235L43.193 17.235L44.109 14.707L49.741 14.707L50.271 17.235L50.271 17.236ZM45.372 11.238L47.683 4.883L49.013 11.238L45.373 11.238L45.372 11.238ZM26.901 0.309L23.271 17.235L18.881 17.235L22.513 0.309L26.901 0.309Z";

const MASTERCARD_WHITE = {
    left: "M12.5 0C15.416 0 18.097 1.002 20.224 2.676C17.318 4.964 15.451 8.511 15.451 12.496C15.451 16.483 17.321 20.032 20.23 22.319C18.102 23.996 15.419 25 12.5 25C5.596 25 0 19.404 0 12.5C0 5.596 5.596 0 12.5 0Z",
    right: "M7.723 0C14.624 0 20.219 5.595 20.219 12.496C20.219 19.397 14.624 24.991 7.723 24.991C4.809 24.991 2.131 23.991 0.006 22.319C2.91 20.03 4.776 16.484 4.776 12.5C4.776 8.513 2.907 4.965 0 2.676C2.126 1.002 4.807 0 7.723 0Z",
    overlap: "M4.772 0C7.68 2.289 9.549 5.837 9.549 9.824C9.549 13.809 7.682 17.355 4.778 19.644C1.87 17.356 0 13.808 0 9.82C0 5.835 1.867 2.288 4.772 0Z",
};

const MASTERCARD_BRAND = {
    left: "M15.454 12.497C15.454 8.679 17.224 5.035 20.209 2.675C14.794 -1.594 6.916 -0.657 2.647 4.792C-1.587 10.207 -0.65 18.05 4.799 22.319C9.346 25.894 15.697 25.894 20.243 22.319C17.224 19.959 15.454 16.315 15.454 12.497Z",
    right: "M20.199 12.497C20.199 19.404 14.611 24.991 7.705 24.991C4.894 24.991 2.186 24.054 0 22.319C5.414 18.05 6.351 10.207 2.082 4.758C1.458 3.994 0.764 3.265 0 2.675C5.414 -1.594 13.293 -0.657 17.527 4.792C19.262 6.979 20.199 9.686 20.199 12.497Z",
};

/** Mastercard circles: center x, center y, radius. */
const MASTERCARD_LEFT = [26.5, 20, 12.5] as const;
const MASTERCARD_RIGHT = [41.9465, 19.9955, 12.4955] as const;

/** Finishes */
const metals = {
    gold: {
        chip: {
            fill: [
                [0, "#DAC48E"],
                [0.45, "#FBEEAC"],
                [0.7, "#CAB378"],
                [1, "#EBD89C"],
            ] as GradientStop[],
            stroke: "#4A3508",
            // The top left inner shadow of the gold chip has no opacity in Figma.
            highlightOpacity: 0,
            shade: "#332105",
            shadeOpacity: 0.36,
            grooveHighlight: "#FFF6D6",
            grooveHighlightClassName: "mix-blend-screen",
        },
        paypass: [
            [0, "#E6D396"],
            [0.45, "#FDF6BA"],
            [0.7, "#D8C288"],
            [1, "#FBF0B4"],
        ] as GradientStop[],
        visa: [
            [0, "#D3BD85"],
            [0.35, "#F9EBA9"],
            [0.55, "#C9B277"],
            [0.8, "#FBF0B4"],
            [1, "#D7C28A"],
        ] as GradientStop[],
        mastercardLeft: [
            [0, "#DAC48E"],
            [0.45, "#FBEEAC"],
            [0.7, "#CAB378"],
            [1, "#EBD89C"],
        ] as GradientStop[],
        mastercardRight: [
            [0, "#FBF0B4"],
            [0.45, "#E6D396"],
            [0.7, "#FDF6BA"],
            [1, "#D8C288"],
        ] as GradientStop[],
        stroke: "#6B5117",
        shade: "#4A3508",
    },
    silver: {
        chip: {
            fill: [
                [0, "#D9D9D9"],
                [0.45, "#F2F2F2"],
                [0.7, "#C4C4C4"],
                [1, "#E4E4E4"],
            ] as GradientStop[],
            stroke: "#2F2F2F",
            highlightOpacity: 0.6,
            shade: "#1C1C1C",
            shadeOpacity: 0.32,
            grooveHighlight: "#FFFFFF",
            grooveHighlightClassName: undefined,
        },
        paypass: [
            [0, "#E0E0E0"],
            [0.45, "#FAFAFA"],
            [0.7, "#D2D2D2"],
            [1, "#F7F7F7"],
        ] as GradientStop[],
        visa: [
            [0, "#C8C8C8"],
            [0.35, "#EFEFEF"],
            [0.55, "#BDBDBD"],
            [0.8, "#F5F5F5"],
            [1, "#CFCFCF"],
        ] as GradientStop[],
        mastercardLeft: [
            [0, "#D9D9D9"],
            [0.45, "#F2F2F2"],
            [0.7, "#C4C4C4"],
            [1, "#E4E4E4"],
        ] as GradientStop[],
        mastercardRight: [
            [0, "#F7F7F7"],
            [0.45, "#E0E0E0"],
            [0.7, "#FAFAFA"],
            [1, "#D2D2D2"],
        ] as GradientStop[],
        stroke: "#737373",
        shade: "#2F2F2F",
    },
};

/** White gradients of the glass finishes. */
const glassFills = {
    chip: [
        [0, "white", 0.18],
        [0.45, "white", 0.1],
        [0.7, "white", 0.05],
        [1, "white", 0.12],
    ] as GradientStop[],
    paypass: [
        [0, "white", 0.16],
        [0.4, "white", 0.28],
        [0.7, "white", 0.1],
        [1, "white", 0.2],
    ] as GradientStop[],
    visa: [
        [0, "white", 0.45],
        [0.35, "white", 0.7],
        [0.55, "white", 0.35],
        [0.8, "white", 0.65],
        [1, "white", 0.45],
    ] as GradientStop[],
    mastercardLeft: [
        [0, "white", 0.14],
        [0.45, "white", 0.26],
        [0.7, "white", 0.08],
        [1, "white", 0.18],
    ] as GradientStop[],
    mastercardRight: [
        [0, "white", 0.22],
        [0.4, "white", 0.12],
        [0.75, "white", 0.34],
        [1, "white", 0.14],
    ] as GradientStop[],
};

/**
 * Figma's glass effect lights the edges that face its light, which comes from the top left at 29.4° from vertical.
 * The liquid glass finish approximates that with a white inside stroke that fades along the same axis.
 */
const liquidRim: GradientStop[] = [
    [0, "white", 1],
    [0.1, "white", 1],
    [0.3, "white", 0],
    [0.7, "white", 0],
    [0.9, "white", 1],
    [1, "white", 1],
];

const liquidRimChip: GradientStop[] = [
    [0, "white", 1],
    [0.17, "white", 0.58],
    [0.83, "white", 0.58],
    [1, "white", 1],
];

/** SVG building blocks */
const HARD_ALPHA = "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0";

const LinearGradient = ({ id, from, to, stops }: { id: string; from: [number, number]; to: [number, number]; stops: GradientStop[] }) => (
    <linearGradient id={id} x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} gradientUnits="userSpaceOnUse">
        {stops.map(([offset, color, opacity]) => (
            <stop key={offset} offset={offset} stopColor={color} stopOpacity={opacity} />
        ))}
    </linearGradient>
);

const Filter = ({ id, children }: { id: string; children: ReactNode }) => (
    <filter id={id} x="-25%" y="-25%" width="150%" height="150%" colorInterpolationFilters="sRGB">
        {children}
    </filter>
);

/**
 * A drop shadow that isn't drawn behind the shape, which matters for the
 * translucent finishes. `blur` is the shadow's blur radius.
 */
const DropShadow = ({ dx = 0, dy, blur, opacity, hideSource }: { dx?: number; dy: number; blur: number; opacity: number; hideSource?: boolean }) => (
    <>
        <feColorMatrix in="SourceAlpha" type="matrix" values={HARD_ALPHA} result="hardAlpha" />
        <feOffset dx={dx} dy={dy} />
        <feGaussianBlur stdDeviation={blur / 2} />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix type="matrix" values={`0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${opacity} 0`} result="dropShadow" />
        {!hideSource && <feBlend in="SourceGraphic" in2="dropShadow" result="shape" />}
    </>
);

/** An inner shadow, blended over the result of the previous effect (`in2`). */
const InnerShadow = ({
    dx = 0,
    dy = 0,
    blur,
    color,
    opacity,
    mode = "normal",
    in2 = "shape",
}: {
    dx?: number;
    dy?: number;
    blur: number;
    color: string;
    opacity: number;
    mode?: "normal" | "multiply" | "screen";
    in2?: string;
}) => (
    <>
        <feColorMatrix in="SourceAlpha" type="matrix" values={HARD_ALPHA} result="hardAlpha" />
        <feOffset dx={dx} dy={dy} />
        <feGaussianBlur stdDeviation={blur / 2} />
        <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" result="innerShadow" />
        <feFlood floodColor={color} floodOpacity={opacity} />
        <feComposite in2="innerShadow" operator="in" />
        <feBlend mode={mode} in2={in2} result="shape" />
    </>
);

/** Chip */
const ChipGroove = ({
    id,
    inset = 0,
    ...props
}: {
    id: string;
    inset?: number;
    className?: string;
    stroke?: string;
    strokeOpacity?: number;
    filter?: string;
}) => (
    <>
        {/* The groove ends are cut square at the chip's edge and round inside it. */}
        <path d={CHIP_GROOVE} clipPath={`url(#${id})`} strokeWidth="0.75" strokeLinecap="round" {...props} />
        <defs>
            <clipPath id={id}>
                <rect x={inset} y={inset} width={32 - inset * 2} height={24 - inset * 2} />
            </clipPath>
        </defs>
    </>
);

const ChipFlat = ({ type, className }: { type: "neutral" | "white"; className?: string }) => {
    const id = useId();
    const paint = type === "neutral" ? { className: "stroke-neutral-700" } : { stroke: "white", strokeOpacity: 0.6 };

    return (
        <svg viewBox="0 0 32 24" fill="none" className={cx("h-6 w-8", className)}>
            {type === "neutral" ? (
                <rect width="32" height="24" rx="4" className="fill-neutral-100" />
            ) : (
                <rect width="32" height="24" rx="4" fill="white" fillOpacity="0.12" />
            )}
            <rect x="0.375" y="0.375" width="31.25" height="23.25" rx="3.625" strokeWidth="0.75" {...paint} />
            <ChipGroove id={`${id}-groove`} {...paint} />
        </svg>
    );
};

const ChipMetal = ({ type, hideBorder, className }: { type: "gold" | "silver"; hideBorder?: boolean; className?: string }) => {
    const id = useId();
    const metal = metals[type].chip;

    return (
        <svg viewBox="0 0 32 24" fill="none" className={cx("isolate h-6 w-8 overflow-visible", className)}>
            <g filter={`url(#${id}-background)`}>
                <rect width="32" height="24" rx="4" fill={`url(#${id}-fill)`} />
                {!hideBorder && (
                    <rect
                        x="0.25"
                        y="0.25"
                        width="31.5"
                        height="23.5"
                        rx="3.75"
                        stroke={metal.stroke}
                        strokeOpacity="0.52"
                        strokeWidth="0.5"
                        className="mix-blend-multiply"
                    />
                )}
            </g>
            <g clipPath={`url(#${id}-groove)`} className={metal.grooveHighlightClassName}>
                <path
                    d={CHIP_GROOVE}
                    transform="translate(0 0.25)"
                    stroke={metal.grooveHighlight}
                    strokeOpacity="0.75"
                    strokeWidth="0.75"
                    strokeLinecap="round"
                />
            </g>
            <ChipGroove
                id={`${id}-groove`}
                inset={0.5}
                stroke={metal.stroke}
                strokeOpacity={0.65}
                filter={`url(#${id}-groove-shadow)`}
                className="mix-blend-multiply"
            />
            <defs>
                <LinearGradient id={`${id}-fill`} from={[9.591, 0.605]} to={[22.409, 23.395]} stops={metal.fill} />
                <Filter id={`${id}-background`}>
                    <InnerShadow dx={0.5} dy={0.75} blur={0.75} color="white" opacity={metal.highlightOpacity} mode="screen" in2="SourceGraphic" />
                    <InnerShadow dx={-0.5} dy={-0.75} blur={1} color={metal.shade} opacity={metal.shadeOpacity} mode="multiply" />
                </Filter>
                <Filter id={`${id}-groove-shadow`}>
                    <InnerShadow dy={0.5} blur={0.5} color="black" opacity={0.3} in2="SourceGraphic" />
                </Filter>
            </defs>
        </svg>
    );
};

const ChipGlass = ({ type, className }: { type: "glass" | "liquid-glass"; className?: string }) => {
    const id = useId();
    const isLiquid = type === "liquid-glass";

    return (
        <span className={cx("relative block h-6 w-8", className)}>
            <span className={cx("absolute inset-0 rounded-[4px]", isLiquid ? "backdrop-blur-[1px]" : "backdrop-blur-[2px]")} />
            <svg viewBox="0 0 32 24" fill="none" className="absolute inset-0 size-full overflow-visible">
                <g filter={`url(#${id}-background)`}>
                    <rect width="32" height="24" rx="4" fill={`url(#${id}-fill)`} fillOpacity={isLiquid ? 0.2 : undefined} />
                    {isLiquid ? (
                        <rect x="0.375" y="0.375" width="31.25" height="23.25" rx="3.625" stroke={`url(#${id}-rim)`} strokeWidth="0.75" />
                    ) : (
                        <rect x="0.25" y="0.25" width="31.5" height="23.5" rx="3.75" stroke="white" strokeOpacity="0.3" strokeWidth="0.5" />
                    )}
                </g>
                <ChipGroove id={`${id}-groove`} inset={isLiquid ? 0 : 0.5} stroke="white" strokeOpacity={0.3} />
                <defs>
                    <LinearGradient id={`${id}-fill`} from={[9.591, 0.605]} to={[22.409, 23.395]} stops={glassFills.chip} />
                    <LinearGradient id={`${id}-rim`} from={[0, 0]} to={[0, 24]} stops={liquidRimChip} />
                    <Filter id={`${id}-background`}>
                        <DropShadow dy={0.5} blur={1} opacity={0.12} />
                        {!isLiquid && <InnerShadow dy={0.5} blur={0.5} color="white" opacity={0.35} />}
                    </Filter>
                </defs>
            </svg>
        </span>
    );
};

export const CreditCardChip = ({
    type = "gold",
    hideBorder,
    className,
}: {
    type?: CreditCardChipType;
    /** Whether to hide the border of the gold and silver chips, as the cards with a dark surface do. */
    hideBorder?: boolean;
    className?: string;
}) => {
    if (type === "gold" || type === "silver") return <ChipMetal type={type} hideBorder={hideBorder} className={className} />;
    if (type === "glass" || type === "liquid-glass") return <ChipGlass type={type} className={className} />;

    return <ChipFlat type={type} className={className} />;
};

/** PayPass icon */
const PaypassFlat = ({ color, className }: { color: "neutral" | "white"; className?: string }) => (
    <svg viewBox="0 0 20 24" fill="none" className={cx("h-6 w-5", color === "neutral" && "text-neutral-900", className)}>
        <path
            d={PAYPASS_ARCS}
            transform="translate(1.429 1.286)"
            strokeWidth="2.5714"
            strokeLinecap="round"
            {...(color === "neutral" ? { stroke: "currentColor" } : { stroke: "white", strokeOpacity: 0.6 })}
        />
    </svg>
);

const PaypassMetal = ({ color, className }: { color: "gold" | "silver"; className?: string }) => {
    const id = useId();
    const metal = metals[color];

    return (
        <svg viewBox="0 0 20 24" fill="none" className={cx("h-6 w-5 overflow-visible", className)}>
            <g transform="translate(0.143 0)" filter={`url(#${id}-effects)`}>
                <path d={PAYPASS_SHAPE} fill={`url(#${id}-fill)`} />
                <path d={PAYPASS_SHAPE} clipPath={`url(#${id}-shape)`} stroke={metal.stroke} strokeOpacity="0.4" strokeWidth="0.5" />
            </g>
            <defs>
                <clipPath id={`${id}-shape`}>
                    <path d={PAYPASS_SHAPE} />
                </clipPath>
                <LinearGradient id={`${id}-fill`} from={[4.269, 2.566]} to={[14.888, 21.434]} stops={metal.paypass} />
                <Filter id={`${id}-effects`}>
                    <DropShadow dx={0.25} dy={0.5} blur={0.5} opacity={0.12} />
                    <InnerShadow dy={0.75} blur={0.5} color="white" opacity={0.6} />
                    <InnerShadow dy={-0.5} blur={0.5} color={metal.shade} opacity={0.35} />
                </Filter>
            </defs>
        </svg>
    );
};

const PaypassGlass = ({ color, className }: { color: "glass" | "liquid-glass"; className?: string }) => {
    const id = useId();
    const isLiquid = color === "liquid-glass";

    return (
        <span className={cx("relative block h-6 w-5", className)}>
            <span
                style={{ clipPath: `path("${PAYPASS_SHAPE}")` }}
                className={cx("absolute top-0 left-[0.143px] h-6 w-[19.157px]", isLiquid ? "backdrop-blur-[0.75px]" : "backdrop-blur-[2px]")}
            />
            <svg viewBox="0 0 20 24" fill="none" className="absolute inset-0 size-full overflow-visible">
                <g transform="translate(0.143 0)" filter={`url(#${id}-effects)`}>
                    <path d={PAYPASS_SHAPE} fill={`url(#${id}-fill)`} fillOpacity="0.2" />
                    {isLiquid ? (
                        <path d={PAYPASS_SHAPE} clipPath={`url(#${id}-shape)`} stroke={`url(#${id}-rim)`} strokeWidth="1.5" />
                    ) : (
                        <path d={PAYPASS_SHAPE} clipPath={`url(#${id}-shape)`} stroke="white" strokeOpacity="0.25" strokeWidth="1" />
                    )}
                </g>
                <defs>
                    <clipPath id={`${id}-shape`}>
                        <path d={PAYPASS_SHAPE} />
                    </clipPath>
                    <LinearGradient id={`${id}-fill`} from={[4.269, 2.566]} to={[14.888, 21.434]} stops={glassFills.paypass} />
                    <LinearGradient id={`${id}-rim`} from={[2.149, -1.21]} to={[17.011, 25.21]} stops={liquidRim} />
                    <Filter id={`${id}-effects`}>
                        <DropShadow dy={0.5} blur={1} opacity={0.12} />
                        {!isLiquid && <InnerShadow dy={0.5} blur={0.5} color="white" opacity={0.35} />}
                    </Filter>
                </defs>
            </svg>
        </span>
    );
};

export const PaypassIcon = ({ color = "neutral", className }: { color?: PaypassIconColor; className?: string }) => {
    if (color === "gold" || color === "silver") return <PaypassMetal color={color} className={className} />;
    if (color === "glass" || color === "liquid-glass") return <PaypassGlass color={color} className={className} />;

    return <PaypassFlat color={color} className={className} />;
};

/** Visa */
const VisaFlat = ({ color, className }: { color: "brand" | "white"; className?: string }) => (
    <svg viewBox="0 0 56 40" fill="none" className={cx("h-10 w-14", className)}>
        <path d={VISA} transform="translate(0.5 11.25)" {...(color === "brand" ? { fill: "#1434CB" } : { fill: "white", fillOpacity: 0.6 })} />
    </svg>
);

const VisaMetal = ({ color, className }: { color: "gold" | "silver"; className?: string }) => {
    const id = useId();
    const metal = metals[color];

    return (
        <svg viewBox="0 0 56 40" fill="none" className={cx("h-10 w-14 overflow-visible", className)}>
            <g transform="translate(0.5 11.25)" filter={`url(#${id}-effects)`}>
                <path d={VISA} fill={`url(#${id}-fill)`} />
                <path d={VISA} clipPath={`url(#${id}-shape)`} stroke={metal.stroke} strokeOpacity="0.4" strokeWidth="0.5" />
            </g>
            <defs>
                <clipPath id={`${id}-shape`}>
                    <path d={VISA} />
                </clipPath>
                <LinearGradient id={`${id}-fill`} from={[19.837, -4.288]} to={[34.494, 21.788]} stops={metal.visa} />
                <Filter id={`${id}-effects`}>
                    <DropShadow dx={0.25} dy={0.5} blur={0.5} opacity={0.12} />
                    <InnerShadow dy={0.75} blur={0.5} color="white" opacity={0.6} />
                </Filter>
            </defs>
        </svg>
    );
};

const VisaGlass = ({ color, className }: { color: "glass" | "liquid-glass"; className?: string }) => {
    const id = useId();
    const isLiquid = color === "liquid-glass";

    return (
        <span className={cx("relative block h-10 w-14", className)}>
            <span
                style={{ clipPath: `path("${VISA}")` }}
                className={cx("absolute top-[11.25px] left-[0.5px] h-[17.5px] w-[54.331px]", isLiquid ? "backdrop-blur-[0.75px]" : "backdrop-blur-[2px]")}
            />
            <svg viewBox="0 0 56 40" fill="none" className="absolute inset-0 size-full overflow-visible">
                <g transform="translate(0.5 11.25)" filter={`url(#${id}-effects)`}>
                    <path d={VISA} fill={`url(#${id}-fill)`} fillOpacity="0.2" />
                    {isLiquid ? (
                        <path d={VISA} clipPath={`url(#${id}-shape)`} stroke={`url(#${id}-rim)`} strokeWidth="1.5" />
                    ) : (
                        <path d={VISA} clipPath={`url(#${id}-shape)`} stroke="white" strokeOpacity="0.3" strokeWidth="0.8" />
                    )}
                </g>
                <defs>
                    <clipPath id={`${id}-shape`}>
                        <path d={VISA} />
                    </clipPath>
                    <LinearGradient id={`${id}-fill`} from={[19.837, -4.288]} to={[34.494, 21.788]} stops={glassFills.visa} />
                    <LinearGradient id={`${id}-rim`} from={[16.896, -9.507]} to={[37.436, 27.007]} stops={liquidRim} />
                    <Filter id={`${id}-effects`}>
                        <DropShadow dy={0.5} blur={1} opacity={0.12} />
                        {!isLiquid && <InnerShadow dy={0.5} blur={0.5} color="white" opacity={0.35} />}
                    </Filter>
                </defs>
            </svg>
        </span>
    );
};

/** Mastercard */
const MastercardFlat = ({ color, className }: { color: "brand" | "white"; className?: string }) => (
    <svg viewBox="0 0 56 40" fill="none" className={cx("h-10 w-14", className)}>
        {color === "brand" ? (
            <g transform="translate(14 7.5)">
                <rect x="14.76" y="2.675" width="10.932" height="19.644" fill="#FF5F00" />
                <path d={MASTERCARD_BRAND.right} transform="translate(20.243 0)" fill="#F79E1B" />
                <path d={MASTERCARD_BRAND.left} fill="#EB001B" />
            </g>
        ) : (
            <g transform="translate(14 7.5)" fill="white">
                <path d={MASTERCARD_WHITE.left} fillOpacity="0.6" />
                <path d={MASTERCARD_WHITE.right} transform="translate(20.224 0)" fillOpacity="0.6" />
                <path d={MASTERCARD_WHITE.overlap} transform="translate(15.451 2.676)" fillOpacity="0.41" />
            </g>
        )}
    </svg>
);

const MastercardMetal = ({ color, className }: { color: "gold" | "silver"; className?: string }) => {
    const id = useId();
    const metal = metals[color];
    const [lx, ly, lr] = MASTERCARD_LEFT;
    const [rx, ry, rr] = MASTERCARD_RIGHT;

    return (
        <svg viewBox="0 0 56 40" fill="none" className={cx("h-10 w-14 overflow-visible", className)}>
            <g filter={`url(#${id}-shadow)`} stroke={metal.stroke} strokeWidth="0.25">
                <circle cx={lx} cy={ly} r={lr} fill={`url(#${id}-left)`} stroke="none" filter={`url(#${id}-highlight)`} />
                <circle cx={lx} cy={ly} r={lr - 0.125} strokeOpacity="0.4" />
                <circle cx={rx} cy={ry} r={rr} fill={`url(#${id}-right)`} stroke="none" filter={`url(#${id}-highlight)`} />
                <circle cx={rx} cy={ry} r={rr - 0.125} strokeOpacity="0.5" />
                <circle cx={lx} cy={ly} r={lr - 0.125} strokeOpacity="0.2" />
            </g>
            <defs>
                <LinearGradient id={`${id}-left`} from={[20.539, 9.402]} to={[32.461, 30.598]} stops={metal.mastercardLeft} />
                <LinearGradient id={`${id}-right`} from={[35.987, 9.402]} to={[47.906, 30.589]} stops={metal.mastercardRight} />
                <Filter id={`${id}-shadow`}>
                    <DropShadow dx={0.25} dy={0.5} blur={0.5} opacity={0.12} />
                </Filter>
                <Filter id={`${id}-highlight`}>
                    <InnerShadow dy={0.75} blur={0.5} color="white" opacity={0.6} in2="SourceGraphic" />
                </Filter>
            </defs>
        </svg>
    );
};

const MastercardGlass = ({ color, className }: { color: "glass" | "liquid-glass"; className?: string }) => {
    const id = useId();
    const isLiquid = color === "liquid-glass";
    const [lx, ly, lr] = MASTERCARD_LEFT;
    const [rx, ry, rr] = MASTERCARD_RIGHT;
    const blur = isLiquid ? "backdrop-blur-[1px]" : "backdrop-blur-[2px]";
    const svgProps = { viewBox: "0 0 56 40", fill: "none", className: "absolute inset-0 size-full overflow-visible" };

    return (
        <span className={cx("relative block h-10 w-14", className)}>
            {/* The shadow of both circles together, drawn first so that neither circle shows the other's shadow through it. */}
            <svg {...svgProps}>
                <g filter={`url(#${id}-shadow)`}>
                    <circle cx={lx} cy={ly} r={lr} fill="black" />
                    <circle cx={rx} cy={ry} r={rr} fill="black" />
                </g>
                <defs>
                    <Filter id={`${id}-shadow`}>
                        <DropShadow dy={0.5} blur={1} opacity={0.12} hideSource />
                    </Filter>
                </defs>
            </svg>

            <span className={cx("absolute top-[7.5px] left-3.5 size-[25px] rounded-full", blur)} />
            <svg {...svgProps}>
                <g filter={isLiquid ? undefined : `url(#${id}-highlight)`}>
                    <circle cx={lx} cy={ly} r={lr} fill={`url(#${id}-left)`} fillOpacity="0.2" />
                    {isLiquid ? (
                        <circle cx={lx} cy={ly} r={lr - 0.375} stroke={`url(#${id}-rim-left)`} strokeWidth="0.75" />
                    ) : (
                        <circle cx={lx} cy={ly} r={lr - 0.25} stroke="white" strokeOpacity="0.27" strokeWidth="0.5" />
                    )}
                </g>
                <defs>
                    <LinearGradient id={`${id}-left`} from={[20.539, 9.402]} to={[32.461, 30.598]} stops={glassFills.mastercardLeft} />
                    <LinearGradient id={`${id}-rim-left`} from={[20.371, 9.105]} to={[32.629, 30.895]} stops={liquidRim} />
                    <Filter id={`${id}-highlight`}>
                        <InnerShadow dy={0.5} blur={0.5} color="white" opacity={0.35} in2="SourceGraphic" />
                    </Filter>
                </defs>
            </svg>

            {/* The right circle blurs the left one where they overlap. */}
            <span className={cx("absolute top-[7.5px] left-[29.451px] size-[24.991px] rounded-full", blur)} />
            <svg {...svgProps}>
                <g filter={isLiquid ? undefined : `url(#${id}-highlight)`}>
                    <circle cx={rx} cy={ry} r={rr} fill={`url(#${id}-right)`} fillOpacity="0.2" />
                    {isLiquid ? (
                        <circle cx={rx} cy={ry} r={rr - 0.375} stroke={`url(#${id}-rim-right)`} strokeWidth="0.75" />
                    ) : (
                        <circle cx={rx} cy={ry} r={rr - 0.25} stroke="white" strokeOpacity="0.3" strokeWidth="0.5" />
                    )}
                </g>
                <circle cx={lx} cy={ly} r={lr - 0.25} stroke="white" strokeOpacity="0.24" strokeWidth="0.5" />
                <defs>
                    <LinearGradient id={`${id}-right`} from={[35.987, 9.402]} to={[47.906, 30.589]} stops={glassFills.mastercardRight} />
                    <LinearGradient id={`${id}-rim-right`} from={[35.82, 9.105]} to={[48.073, 30.887]} stops={liquidRim} />
                </defs>
            </svg>
        </span>
    );
};

export const CreditCardLogo = ({
    type = "mastercard",
    color = "brand",
    className,
}: {
    type?: CreditCardLogoType;
    color?: CreditCardLogoColor;
    className?: string;
}) => {
    const isVisa = type === "visa";

    if (color === "gold" || color === "silver")
        return isVisa ? <VisaMetal color={color} className={className} /> : <MastercardMetal color={color} className={className} />;
    if (color === "glass" || color === "liquid-glass")
        return isVisa ? <VisaGlass color={color} className={className} /> : <MastercardGlass color={color} className={className} />;

    return isVisa ? <VisaFlat color={color} className={className} /> : <MastercardFlat color={color} className={className} />;
};
