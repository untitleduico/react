"use client";

import { useId } from "react";
import { cx } from "@/utils/cx";
import { metals, glassFills, liquidRimChip } from "./finishes";
import { LinearGradient, Filter, DropShadow, InnerShadow } from "./svg-effects";

export type CreditCardChipType = "gold" | "silver" | "neutral" | "white" | "glass" | "liquid-glass";

const CHIP_GROOVE =
    "M19 9L13 9L13 15L19 15L19 9ZM13 9L11.172 7.172C10.421 6.421 9.404 6 8.343 6L0 6M13 15L9.877 17.499C8.69 18.448 8 19.884 8 21.403L8 24M0 12L10 12M22 12L32 12M0 18L5 18M27 6L32 6M16 0L16 6.5M16 17L16 24M19 15L20.828 16.828C21.579 17.579 22.596 18 23.657 18L32 18M19 9L22.123 6.501C23.31 5.552 24 4.116 24 2.597L24 0";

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
