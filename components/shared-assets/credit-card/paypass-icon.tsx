"use client";

import { useId } from "react";
import { cx } from "@/utils/cx";
import { metals, glassFills, liquidRim } from "./finishes";
import { LinearGradient, Filter, DropShadow, InnerShadow } from "./svg-effects";

export type PaypassIconColor = "neutral" | "white" | "silver" | "gold" | "glass" | "liquid-glass";

const PAYPASS_ARCS =
    "M0 6.857C0.764 8.014 1.17 9.351 1.17 10.714C1.17 12.078 0.764 13.414 0 14.571M13.714 0C15.595 3.258 16.585 6.953 16.585 10.714C16.585 14.476 15.595 18.171 13.714 21.429M9 2.357C10.467 4.898 11.239 7.78 11.239 10.714C11.239 13.648 10.467 16.531 9 19.071M4.5 4.521C5.561 6.378 6.119 8.485 6.119 10.629C6.119 12.773 5.561 14.879 4.5 16.736";

const PAYPASS_SHAPE =
    "M16.585 12C16.585 8.464 15.654 4.99 13.886 1.928C13.531 1.313 13.742 0.527 14.357 0.172C14.972 -0.183 15.759 0.028 16.114 0.643C18.107 4.096 19.157 8.013 19.157 12C19.157 15.987 18.107 19.904 16.114 23.357C15.759 23.972 14.972 24.183 14.357 23.828C13.742 23.473 13.532 22.687 13.886 22.072C15.654 19.01 16.585 15.535 16.585 12ZM11.239 12C11.239 9.291 10.526 6.631 9.172 4.286C8.817 3.671 9.028 2.885 9.643 2.53C10.258 2.175 11.044 2.385 11.399 3C12.979 5.736 13.811 8.84 13.811 12C13.811 15.159 12.979 18.263 11.399 21C11.044 21.615 10.258 21.825 9.643 21.47C9.028 21.115 8.817 20.329 9.172 19.714C10.527 17.369 11.239 14.708 11.239 12ZM6.119 11.915C6.119 9.994 5.619 8.107 4.669 6.445C4.317 5.828 4.531 5.043 5.148 4.691C5.764 4.339 6.55 4.553 6.902 5.17C8.074 7.221 8.691 9.548 8.691 11.915C8.691 14.282 8.074 16.607 6.902 18.659C6.55 19.275 5.764 19.49 5.148 19.138C4.531 18.786 4.317 18 4.669 17.383C5.619 15.722 6.119 13.835 6.119 11.915ZM1.169 12C1.169 10.893 0.841 9.802 0.213 8.852C-0.178 8.26 -0.016 7.461 0.577 7.07C1.169 6.678 1.966 6.842 2.358 7.434C3.259 8.798 3.741 10.38 3.741 12C3.741 13.62 3.259 15.203 2.358 16.566C1.966 17.158 1.169 17.322 0.577 16.93C-0.016 16.539 -0.178 15.741 0.213 15.148C0.841 14.198 1.169 13.107 1.169 12Z";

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
