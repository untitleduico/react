"use client";

import { useId } from "react";
import { cx } from "@/utils/cx";
import { metals, glassFills, liquidRim } from "./finishes";
import { LinearGradient, Filter, DropShadow, InnerShadow } from "./svg-effects";

export type CreditCardLogoType = "mastercard" | "visa";
export type CreditCardLogoColor = "brand" | "white" | "silver" | "gold" | "engraved" | "glass" | "liquid-glass";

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

/** Two rings with a faint face. The metal theme of the card lights them with its engraving filter. */
const MastercardEngraved = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 56 40" fill="none" className={cx("h-10 w-14", className)}>
        {[MASTERCARD_LEFT, MASTERCARD_RIGHT].map(([x, y, radius]) => (
            <circle key={x} cx={x} cy={y} r={radius - 0.5} fill="white" fillOpacity="0.22" stroke="white" strokeWidth="1" />
        ))}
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

    if (color === "engraved") return isVisa ? <VisaFlat color="white" className={className} /> : <MastercardEngraved className={className} />;

    return isVisa ? <VisaFlat color={color} className={className} /> : <MastercardFlat color={color} className={className} />;
};
