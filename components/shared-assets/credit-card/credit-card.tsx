"use client";

import { useMemo } from "react";
import { cx, sortCx } from "@/utils/cx";
import type { CreditCardChipType, CreditCardLogoColor, CreditCardLogoType, PaypassIconColor } from "./icons";
import { CreditCardChip, CreditCardLogo, PaypassIcon } from "./icons";

type CreditCardType = "credit-card" | "balance-card";
type CreditCardTheme = "default" | "gray-light" | "gray-dark" | "brand" | "gold" | "silver" | "glass" | "liquid-glass";

// The card's hairline: a 0.5px inside stroke with a gradient.
const hairline = "bg-linear-[122.07deg] from-alpha-black from-[1.16%] to-alpha-black/50 p-[0.5px] opacity-30";
// The glass fills: 10% black below a white gradient at 90% opacity.
const glass = "bg-black/10 bg-linear-[150.64deg] from-white/[14.4%] via-white/[7.2%] to-white/[4.5%]";
const glassStroke = "bg-linear-[150.64deg] from-white/45 via-white/12 to-white/25 p-px";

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
    "gray-dark": {
        root: "bg-neutral-900",
        surface: "",
        stroke: "bg-linear-[122.07deg] from-white from-[1.16%] to-white/50 p-[0.5px] opacity-30",
        text: "text-white",
        details: "text-white opacity-80",
        heading: "text-white opacity-50",
        amount: "text-white",
        paypassIcon: "",
    },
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
        // Figma's glass effect can't be built with CSS. This keeps its frost and the highlights on the top and bottom edges.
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
    glass: { chip: "glass", logo: "glass", paypassIcon: "glass" },
    "liquid-glass": { chip: "liquid-glass", logo: "liquid-glass", paypassIcon: "liquid-glass" },
};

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

    return (
        <div
            style={{
                width: `${scaledWidth}px`,
                height: `${scaledHeight}px`,
            }}
            className={cx("relative flex", className)}
        >
            <div
                style={{
                    transform: `scale(${scale})`,
                    width: `${originalWidth}px`,
                    height: `${originalHeight}px`,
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
                    <div
                        aria-hidden="true"
                        style={{ backgroundImage: `url(${NOISE_TEXTURE})` }}
                        className="pointer-events-none absolute inset-0 bg-size-[51.2px] opacity-30 mix-blend-overlay"
                    />
                )}

                <CreditCardLogo type={logo} color={finish.logo} className="absolute right-4.5 bottom-2.5" />

                {type === "balance-card" ? (
                    <>
                        <div className="absolute bottom-4 left-5 flex flex-col">
                            <p className={cx("text-xs font-semibold", styles[theme].heading)}>{heading}</p>
                            <p className={cx("text-display-xs font-semibold", styles[theme].amount)}>{amount}</p>
                        </div>

                        <p className={cx("absolute top-4 left-5 text-sm font-semibold", styles[theme].text)}>{cardHolder}</p>

                        {chip && <CreditCardChip type={finish.chip} hideBorder={finish.hideChipBorder} className="absolute top-1/2 right-5 -translate-y-1/2" />}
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

                        {chip && <CreditCardChip type={finish.chip} hideBorder={finish.hideChipBorder} className="absolute bottom-20.5 left-5" />}
                        {paypassIcon && <PaypassIcon color={finish.paypassIcon} className={cx("absolute right-5 bottom-20.5", styles[theme].paypassIcon)} />}
                    </>
                )}

                {/* Stroke */}
                <div
                    aria-hidden="true"
                    className={cx(
                        "pointer-events-none absolute inset-0 rounded-[inherit] [mask:linear-gradient(black,black)_content-box_exclude,linear-gradient(black,black)]",
                        styles[theme].stroke,
                    )}
                />
            </div>
        </div>
    );
};

// The noise texture of the gold and silver themes: a 128px tile, embedded so that the component doesn't depend on a hosted file.
const NOISE_TEXTURE =
    "data:image/png;base64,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";
