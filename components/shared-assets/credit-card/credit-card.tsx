"use client";

import { useContext, useId, useMemo } from "react";
import { cx, sortCx } from "@/utils/cx";
import type { CreditCardChipType } from "./credit-card-chip";
import { CreditCardChip } from "./credit-card-chip";
import { HolographicFoil, HolographicSheen, WatermarkPattern, inkGlow } from "./credit-card-effects";
import type { CreditCardLogoColor, CreditCardLogoType } from "./credit-card-logo";
import { CreditCardLogo } from "./credit-card-logo";
import { MetalSurface, MetalTuningContext, titaniumTuning, useCardLight } from "./credit-card-metal";
import type { PaypassIconColor } from "./paypass-icon";
import { PaypassIcon } from "./paypass-icon";

type CreditCardType = "credit-card" | "balance-card";
type CreditCardTheme =
    | "default"
    | "gray-light"
    | "gray-dark"
    | "brand"
    | "gold"
    | "silver"
    | "metal"
    | "titanium"
    | "watermark"
    | "holographic"
    | "hologram"
    | "glow"
    | "glass"
    | "liquid-glass";

// The card's hairline: a 0.5px inside stroke with a gradient.
const hairline = "bg-linear-[122.07deg] from-alpha-black from-[1.16%] to-alpha-black/50 p-[0.5px] opacity-30";
// The glass fills: 10% black below a white gradient at 90% opacity.
const glass = "bg-black/10 bg-linear-[150.64deg] from-white/[14.4%] via-white/[7.2%] to-white/[4.5%]";
const glassStroke = "bg-linear-[150.64deg] from-white/45 via-white/12 to-white/25 p-px";
const whiteHairline = "bg-linear-[122.07deg] from-white from-[1.16%] to-white/50 p-[0.5px] opacity-30";
// Metal lettering: the filters of `MetalSurface` light it as part of the metal.
const metalLettering = {
    text: "text-white [filter:var(--card-engrave)]",
    details: "text-white [filter:var(--card-engrave-fine)]",
    heading: "text-white [filter:var(--card-engrave-fine)]",
    amount: "text-white [filter:var(--card-engrave)]",
    paypassIcon: "[filter:var(--card-engrave)]",
};
// Luminous ink: in dark mode the lettering takes the color of the ink and the glow of `--card-glow`. In light mode it is plain print.
const glow = "dark:text-[color:color-mix(in_srgb,var(--card-ink,#3ef6b6),white_18%)] dark:[filter:var(--card-glow)]";
// The dark gray card, which other themes build on.
const grayDark = {
    root: "bg-neutral-900",
    surface: "",
    stroke: whiteHairline,
    text: "text-white",
    details: "text-white opacity-80",
    heading: "text-white opacity-50",
    amount: "text-white",
    paypassIcon: "",
};

const styles = sortCx({
    default: {
        root: "bg-primary_alt",
        surface: "",
        stroke: hairline,
        text: "text-primary",
        details: "text-secondary",
        heading: "text-quaternary",
        amount: "text-primary",
        paypassIcon: "text-fg-secondary",
    },
    "gray-light": {
        root: "bg-tertiary",
        surface: "",
        stroke: hairline,
        text: "text-primary",
        details: "text-secondary",
        heading: "text-quaternary",
        amount: "text-primary",
        paypassIcon: "text-fg-secondary",
    },
    "gray-dark": grayDark,
    brand: {
        root: "bg-brand-700",
        surface: "",
        stroke: hairline,
        text: "text-white",
        details: "text-white opacity-80",
        heading: "text-white opacity-50",
        amount: "text-white",
        paypassIcon: "",
    },
    gold: {
        root: "bg-[linear-gradient(150.64deg,#DDC891_14.29%,#F6E8AA_46.43%,#D9C38B_85.71%)]",
        surface: "",
        stroke: hairline,
        text: "text-neutral-900",
        details: "text-neutral-900 opacity-80",
        heading: "text-neutral-900 opacity-50",
        amount: "text-neutral-900 opacity-80",
        paypassIcon: "opacity-80",
    },
    silver: {
        root: "bg-[linear-gradient(150.64deg,#D4D4D4_14.29%,#F0F0F0_46.43%,#CFCFCF_85.71%)]",
        surface: "",
        stroke: hairline,
        text: "text-neutral-900",
        details: "text-neutral-900 opacity-80",
        heading: "text-neutral-900 opacity-50",
        amount: "text-neutral-900 opacity-80",
        paypassIcon: "opacity-80",
    },
    metal: {
        // Steel. The grooves and the reflections on them are drawn by `MetalSurface`.
        root: "bg-[#a9abb0] shadow-[0_1px_1.5px_rgb(0_0_0/0.35),0_12px_22px_-10px_rgb(0_0_0/0.4)]",
        surface: "",
        // `MetalSurface` draws the chamfer of the edge
        stroke: "",
        ...metalLettering,
    },
    titanium: {
        // White coated titanium. `MetalSurface` draws its faint brushing and the soft light on it.
        root: "bg-[#f1f1ef] shadow-[0_1px_1.5px_rgb(0_0_0/0.2),0_12px_22px_-10px_rgb(0_0_0/0.3)]",
        surface: "",
        // The chamfer of the edge: bright towards the light, in shade away from it
        stroke: "bg-linear-[125deg] from-white from-[8%] via-black/5 to-black/15 p-px",
        ...metalLettering,
    },
    // The dark gray card. `WatermarkPattern` prints the watermark on it in holographic foil.
    watermark: grayDark,
    holographic: {
        // Black, with everything on it in white: `HolographicFoil` turns the white into foil.
        root: "bg-neutral-950",
        surface: "",
        stroke: whiteHairline,
        text: "text-white",
        details: "text-white",
        heading: "text-white",
        amount: "text-white",
        paypassIcon: "",
    },
    // The dark gray card with a holographic sticker for a logo.
    hologram: grayDark,
    // The dark gray card, printed in ink that glows in the dark: it looks the same in light mode, and glows in dark mode.
    glow: {
        ...grayDark,
        text: cx(grayDark.text, glow),
        details: cx(grayDark.details, glow),
        heading: cx(grayDark.heading, glow),
        amount: cx(grayDark.amount, glow),
        // The same white at 60% as the white PayPass icon, until it glows
        paypassIcon: cx("text-white/60", glow),
    },
    glass: {
        root: "",
        surface: cx(glass, "inset-shadow-[0_1px_1px_rgb(255_255_255/0.25)] backdrop-blur-[6px]"),
        stroke: glassStroke,
        text: "text-white",
        details: "text-white",
        heading: "text-white opacity-70",
        amount: "text-white",
        paypassIcon: "",
    },
    "liquid-glass": {
        root: "",
        // CSS can't bend the background like real glass. This keeps the frost and the highlights on the top and bottom edges.
        surface: cx(glass, "inset-shadow-[0_1px_rgb(255_255_255/0.35),0_-1px_rgb(255_255_255/0.25)] backdrop-blur-[4px]"),
        stroke: glassStroke,
        text: "text-white",
        details: "text-white",
        heading: "text-white opacity-70",
        amount: "text-white",
        paypassIcon: "opacity-80",
    },
});

/** The chip, logo and PayPass icon finish that each theme uses. */
const finishes: Record<CreditCardTheme, { chip: CreditCardChipType; hideChipBorder?: boolean; logo: CreditCardLogoColor; paypassIcon: PaypassIconColor }> = {
    default: { chip: "gold", logo: "brand", paypassIcon: "neutral" },
    "gray-light": { chip: "silver", logo: "silver", paypassIcon: "neutral" },
    "gray-dark": { chip: "gold", hideChipBorder: true, logo: "glass", paypassIcon: "white" },
    brand: { chip: "gold", hideChipBorder: true, logo: "white", paypassIcon: "white" },
    gold: { chip: "gold", logo: "gold", paypassIcon: "gold" },
    silver: { chip: "silver", logo: "silver", paypassIcon: "silver" },
    metal: { chip: "silver", logo: "engraved", paypassIcon: "white" },
    titanium: { chip: "silver", logo: "engraved", paypassIcon: "white" },
    watermark: { chip: "gold", hideChipBorder: true, logo: "glass", paypassIcon: "white" },
    holographic: { chip: "silver", hideChipBorder: true, logo: "engraved", paypassIcon: "white" },
    hologram: { chip: "gold", hideChipBorder: true, logo: "hologram", paypassIcon: "white" },
    glow: { chip: "gold", hideChipBorder: true, logo: "glass", paypassIcon: "neutral" },
    glass: { chip: "glass", logo: "glass", paypassIcon: "glass" },
    "liquid-glass": { chip: "liquid-glass", logo: "liquid-glass", paypassIcon: "liquid-glass" },
};

/**
 * Turns the noise of the gold and silver themes into black with a random alpha: alpha = K × noise + (0.5 − K / 2).
 * K sets the contrast of the grain, and the offset keeps the average alpha at 50%.
 */
const NOISE_ALPHA = "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.85 0 0 0 -0.425";

interface CreditCardProps {
    /**
     * The layout of the card. A credit card shows the company, cardholder, expiry date and card number. A balance card shows the cardholder, a heading and an amount.
     * @default "credit-card"
     */
    type?: CreditCardType;
    /**
     * The visual style of the card, which sets its surface, text colors and the finish of the chip, logo and PayPass icon.
     * @default "default"
     */
    theme?: CreditCardTheme;
    /**
     * The issuer name printed in the top left corner of a credit card.
     * @default "Untitled UI"
     */
    company?: string;
    /**
     * The card number printed along the bottom of a credit card.
     * @default "8106 5064 2240 8248"
     */
    cardNumber?: string;
    /**
     * The cardholder name. A credit card prints it in uppercase above the card number, and a balance card prints it as written in the top left corner.
     * @default "Olivia Rhye"
     */
    cardHolder?: string;
    /**
     * The expiry date printed to the right of the cardholder name on a credit card.
     * @default "06/28"
     */
    cardExpiration?: string;
    /**
     * The label printed above the amount on a balance card.
     * @default "Balance"
     */
    heading?: string;
    /**
     * The amount printed along the bottom of a balance card.
     * @default "$40,206.20"
     */
    amount?: string;
    /**
     * The card network logo in the bottom right corner.
     * @default "mastercard"
     */
    logo?: CreditCardLogoType;
    /**
     * Whether to show the chip.
     * @default true
     */
    chip?: boolean;
    /**
     * Whether to show the PayPass icon on a credit card.
     * @default true
     */
    paypassIcon?: boolean;
    /**
     * Whether to show the noise texture of the gold and silver themes.
     * @default true
     */
    noise?: boolean;
    /**
     * The text engraved into the frame line of the `metal` theme.
     * @default "Premium member"
     */
    engraving?: string;
    /** The text repeated diagonally across the `watermark` theme. Defaults to the `company`. */
    watermark?: string;
    /** The class name applied to the outer wrapper of the card. */
    className?: string;
    /** The rendered width of the card in pixels. The card is scaled proportionally from its intrinsic 316×190 size. */
    width?: number;
}

const calculateScale = (desiredWidth: number, originalWidth: number, originalHeight: number) => {
    // Calculate the scale factor
    const scale = desiredWidth / originalWidth;

    // Calculate the new dimensions
    const scaledWidth = originalWidth * scale;
    const scaledHeight = originalHeight * scale;

    return {
        scale: scale.toFixed(4), // Scale rounded to 4 decimal places
        scaledWidth: scaledWidth.toFixed(2), // Width rounded to 2 decimal places
        scaledHeight: scaledHeight.toFixed(2), // Height rounded to 2 decimal places
    };
};

export const CreditCard = ({
    type = "credit-card",
    theme = "default",
    company = "Untitled UI",
    cardNumber = "8106 5064 2240 8248",
    cardHolder = "Olivia Rhye",
    cardExpiration = "06/28",
    heading = "Balance",
    amount = "$40,206.20",
    logo = "mastercard",
    chip = true,
    paypassIcon = true,
    noise = true,
    engraving = "Premium member",
    watermark,
    className,
    width,
}: CreditCardProps) => {
    const originalWidth = 316;
    const originalHeight = 190;

    const { scale, scaledWidth, scaledHeight } = useMemo(() => {
        if (!width)
            return {
                scale: 1,
                scaledWidth: originalWidth,
                scaledHeight: originalHeight,
            };

        return calculateScale(width, originalWidth, originalHeight);
    }, [width]);

    const finish = finishes[theme];
    const noiseId = useId();
    const metalId = useId();
    const isMetal = theme === "metal" || theme === "titanium";
    // The look of the metal: a parent can tune the `metal` theme, `titanium` has its own.
    const outerTuning = useContext(MetalTuningContext);
    const metalTuning = theme === "titanium" ? titaniumTuning : outerTuning;
    // The chip of a metal theme goes with the color of the metal.
    const chipType = isMetal ? metalTuning.color.chip : finish.chip;
    // On these themes the light follows the pointer.
    const hasLight = isMetal || theme === "watermark" || theme === "holographic" || theme === "hologram";
    const reflection = useCardLight(hasLight, metalTuning);
    // Lettering, logo and icons that need a filter of the theme
    const markFilter = isMetal ? "[filter:var(--card-engrave)]" : "";

    return (
        <div
            {...reflection}
            style={{
                width: `${scaledWidth}px`,
                height: `${scaledHeight}px`,
                ...(isMetal && {
                    "--card-engrave": `url(#${metalId}-engrave)`,
                    "--card-engrave-fine": `url(#${metalId}-engrave-fine)`,
                }),
            }}
            className={cx("relative flex", className)}
        >
            <div
                style={{
                    transform: `scale(${scale})`,
                    width: `${originalWidth}px`,
                    height: `${originalHeight}px`,
                    ...(theme === "glow" && { "--card-glow": inkGlow }),
                }}
                className={cx("absolute top-0 left-0 origin-top-left overflow-hidden rounded-2xl", styles[theme].root)}
            >
                {/* The glass surface is a layer of its own, because a backdrop filter on the card itself would stop the chip, logo and
                    PayPass icon from blurring what is behind the card. */}
                {styles[theme].surface && (
                    <div aria-hidden="true" className={cx("pointer-events-none absolute inset-0 rounded-[inherit]", styles[theme].surface)} />
                )}

                {/* Noise */}
                {noise && (theme === "gold" || theme === "silver") && (
                    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full opacity-30 mix-blend-overlay">
                        {/* Fine grain: black with a random alpha per pixel, generated by the filter. */}
                        <filter id={noiseId} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
                            <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="1" stitchTiles="stitch" />
                            <feColorMatrix type="matrix" values={NOISE_ALPHA} />
                        </filter>
                        <rect width="100%" height="100%" filter={`url(#${noiseId})`} />
                    </svg>
                )}

                {isMetal && (
                    <MetalTuningContext.Provider value={metalTuning}>
                        <MetalSurface id={metalId} scale={Number(scale)} frame={theme === "metal"} rim={theme === "metal"} engraving={engraving} />
                    </MetalTuningContext.Provider>
                )}
                {theme === "watermark" && <WatermarkPattern id={metalId} text={watermark ?? company} />}
                {theme === "holographic" && <HolographicSheen />}

                <CreditCardLogo
                    type={logo}
                    color={finish.logo}
                    className={cx("absolute right-4.5 bottom-2.5", markFilter, theme === "glow" && "dark:hidden")}
                />
                {/* In dark mode the logo of the glow theme is drawn in the ink. */}
                {theme === "glow" && <CreditCardLogo type={logo} color="outline" className={cx("absolute right-4.5 bottom-2.5 not-dark:hidden", glow)} />}

                {type === "balance-card" ? (
                    <>
                        <div className="absolute bottom-4 left-5 flex flex-col">
                            <p className={cx("text-xs font-semibold", styles[theme].heading)}>{heading}</p>
                            <p className={cx("text-display-xs font-semibold", styles[theme].amount)}>{amount}</p>
                        </div>

                        <p className={cx("absolute top-4 left-5 text-sm font-semibold", styles[theme].text)}>{cardHolder}</p>

                        {chip && (
                            <CreditCardChip type={chipType} hideBorder={finish.hideChipBorder} className="absolute top-1/2 right-5 z-1 -translate-y-1/2" />
                        )}
                    </>
                ) : (
                    <>
                        <div className="absolute bottom-4.5 left-5 flex flex-col gap-2">
                            {/* The cardholder and expiry row takes the width of the card number. */}
                            <div className="flex w-0 min-w-full items-center gap-2">
                                <p
                                    style={{
                                        wordBreak: "break-word",
                                    }}
                                    className={cx("flex-1 text-xs leading-[15px] font-semibold tracking-[0.6px] uppercase", styles[theme].details)}
                                >
                                    {cardHolder}
                                </p>
                                <p className={cx("text-right text-xs leading-[15px] font-semibold tracking-[0.6px]", styles[theme].details)}>
                                    {cardExpiration}
                                </p>
                            </div>
                            <div
                                className={cx(
                                    "[font-family:'Roboto_Mono',var(--font-mono)] text-md leading-[21px] font-bold tracking-[0.8px] whitespace-nowrap",
                                    styles[theme].details,
                                )}
                            >
                                {cardNumber}

                                {/* This is just a placeholder to always keep the space for card number even if there's no card number yet. */}
                                <span className="pointer-events-none invisible inline-block w-0 max-w-0 opacity-0">1</span>
                            </div>
                        </div>

                        <p className={cx("absolute top-4 left-5 text-md font-semibold", styles[theme].text)}>{company}</p>

                        {chip && <CreditCardChip type={chipType} hideBorder={finish.hideChipBorder} className="absolute bottom-20.5 left-5 z-1" />}
                        {paypassIcon && <PaypassIcon color={finish.paypassIcon} className={cx("absolute right-5 bottom-20.5", styles[theme].paypassIcon)} />}
                    </>
                )}

                {/* The foil lies over the lettering, the logo and the icon, and under the chip. */}
                {theme === "holographic" && <HolographicFoil />}

                {/* Stroke */}
                {styles[theme].stroke && (
                    <div
                        aria-hidden="true"
                        className={cx(
                            "pointer-events-none absolute inset-0 rounded-[inherit] [mask:linear-gradient(black,black)_content-box_exclude,linear-gradient(black,black)]",
                            styles[theme].stroke,
                        )}
                    />
                )}
            </div>
        </div>
    );
};
