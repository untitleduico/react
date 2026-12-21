import type { ReactNode } from "react";
import type { GradientStop } from "./finishes";

/** SVG building blocks shared by the chip, the logo and the PayPass icon. */
export const HARD_ALPHA = "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0";

export const LinearGradient = ({ id, from, to, stops }: { id: string; from: [number, number]; to: [number, number]; stops: GradientStop[] }) => (
    <linearGradient id={id} x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} gradientUnits="userSpaceOnUse">
        {stops.map(([offset, color, opacity]) => (
            <stop key={offset} offset={offset} stopColor={color} stopOpacity={opacity} />
        ))}
    </linearGradient>
);

export const Filter = ({ id, children }: { id: string; children: ReactNode }) => (
    <filter id={id} x="-25%" y="-25%" width="150%" height="150%" colorInterpolationFilters="sRGB">
        {children}
    </filter>
);

/**
 * A drop shadow that isn't drawn behind the shape, which matters for the
 * translucent finishes. `blur` is the shadow's blur radius.
 */
export const DropShadow = ({ dx = 0, dy, blur, opacity, hideSource }: { dx?: number; dy: number; blur: number; opacity: number; hideSource?: boolean }) => (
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
export const InnerShadow = ({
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
