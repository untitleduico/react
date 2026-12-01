"use client";

import type { HTMLAttributes } from "react";
import { Plus } from "@untitledui/icons";
import { cx } from "@/utils/cx";

export interface IllustrationProps extends HTMLAttributes<HTMLDivElement> {
    /**
     * The size of the illustration.
     * @default "md"
     */
    size?: "sm" | "md";
    /** Classes applied to the inline `svg` itself, for overriding its stroke or fill. */
    svgClassName?: string;
    /** Classes applied to the badge that holds `children`, the icon floating over the illustration. */
    childrenClassName?: string;
}

export const StackedCardsDownIllustration = ({ size = "md", ...otherProps }: IllustrationProps) => {
    const Pattern = sizes[size];

    return <Pattern {...otherProps} />;
};

export const sm = ({ className, svgClassName, childrenClassName, children = <Plus className="size-5" />, ...otherProps }: Omit<IllustrationProps, "size">) => {
    return (
        <div {...otherProps} className={cx("relative h-26 w-38", className)}>
            <svg viewBox="0 0 152 104" fill="none" className={cx("size-full overflow-visible stroke-inherit text-inherit", svgClassName)}>
                <circle cx="76" cy="52" r="52" className="fill-utility-neutral-100" />
                <circle cx="21" cy="5" r="5" className="fill-utility-neutral-100" />
                <circle cx="18" cy="97" r="7" className="fill-utility-neutral-100" />
                <circle cx="145" cy="35" r="7" className="fill-utility-neutral-100" />
                <circle cx="134" cy="8" r="4" className="fill-utility-neutral-100" />
                <g opacity="0.6" filter="url(#stacked-cards-down-shadow-01-sm)">
                    <path
                        d="M32 38C32 34.6863 34.6863 32 38 32H114C117.314 32 120 34.6863 120 38V66C120 69.3137 117.314 72 114 72H38C34.6863 72 32 69.3137 32 66V38Z"
                        fill="url(#stacked-cards-down-gradient-01-sm)"
                    />
                    <mask id="stacked-cards-down-mask-01-sm" maskUnits="userSpaceOnUse" x="31" y="31" width="90" height="42" fill="black">
                        <rect fill="white" x="31" y="31" width="90" height="42" />
                        <path d="M32 38C32 34.6863 34.6863 32 38 32H114C117.314 32 120 34.6863 120 38V66C120 69.3137 117.314 72 114 72H38C34.6863 72 32 69.3137 32 66V38Z" />
                    </mask>
                    <path
                        d="M38 72H114C117.314 72 120 69.3137 120 66V38C120 34.6863 117.314 32 114 32H38C34.6863 32 32 34.6863 32 38V66C32 69.3137 34.6863 72 38 72Z"
                        mask="url(#stacked-cards-down-mask-01-sm)"
                        className="stroke-border-secondary"
                    />
                </g>
                <g opacity="0.8" filter="url(#stacked-cards-down-shadow-02-sm)">
                    <path
                        d="M26 30C26 26.6863 28.6863 24 32 24H120C123.314 24 126 26.6863 126 30V58C126 61.3137 123.314 64 120 64H32C28.6863 64 26 61.3137 26 58V30Z"
                        fill="url(#stacked-cards-down-gradient-02-sm)"
                    />
                    <mask id="stacked-cards-down-mask-02-sm" maskUnits="userSpaceOnUse" x="25" y="23" width="102" height="42" fill="black">
                        <rect fill="white" x="25" y="23" width="102" height="42" />
                        <path d="M26 30C26 26.6863 28.6863 24 32 24H120C123.314 24 126 26.6863 126 30V58C126 61.3137 123.314 64 120 64H32C28.6863 64 26 61.3137 26 58V30Z" />
                    </mask>
                    <path
                        d="M32 64H120C123.314 64 126 61.3137 126 58V30C126 26.6863 123.314 24 120 24H32C28.6863 24 26 26.6863 26 30V58C26 61.3137 28.6863 64 32 64Z"
                        mask="url(#stacked-cards-down-mask-02-sm)"
                        className="stroke-border-secondary"
                    />
                </g>
                <g filter="url(#stacked-cards-down-shadow-03-sm)">
                    <path
                        d="M22 22C22 18.6863 24.6863 16 28 16H124C127.314 16 130 18.6863 130 22V50C130 53.3137 127.314 56 124 56H28C24.6863 56 22 53.3137 22 50V22Z"
                        fill="url(#stacked-cards-down-gradient-03-sm)"
                    />
                    <mask id="stacked-cards-down-mask-03-sm" maskUnits="userSpaceOnUse" x="21" y="15" width="110" height="42" fill="black">
                        <rect fill="white" x="21" y="15" width="110" height="42" />
                        <path d="M22 22C22 18.6863 24.6863 16 28 16H124C127.314 16 130 18.6863 130 22V50C130 53.3137 127.314 56 124 56H28C24.6863 56 22 53.3137 22 50V22Z" />
                    </mask>
                    <path
                        d="M28 56H124C127.314 56 130 53.3137 130 50V22C130 18.6863 127.314 16 124 16H28C24.6863 16 22 18.6863 22 22V50C22 53.3137 24.6863 56 28 56Z"
                        mask="url(#stacked-cards-down-mask-03-sm)"
                        className="stroke-border-secondary"
                    />
                    <rect x="32" y="26" width="20" height="20" rx="4" className="fill-utility-neutral-200" />
                    <rect x="60" y="30" width="54" height="4" rx="2" className="fill-utility-neutral-200" />
                    <rect x="60" y="38" width="34" height="4" rx="2" className="fill-utility-neutral-200" />
                </g>

                <defs>
                    <filter
                        id="stacked-cards-down-shadow-01-sm"
                        x="14.8333"
                        y="31.5"
                        width="122.333"
                        height="74.3333"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                    >
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feMorphology radius="3.33333" operator="erode" in="SourceAlpha" result="effect1" />
                        <feOffset dy="6.66667" />
                        <feGaussianBlur stdDeviation="3.33333" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.04 0" />
                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feMorphology radius="3.33333" operator="erode" in="SourceAlpha" result="effect2" />
                        <feOffset dy="16.6667" />
                        <feGaussianBlur stdDeviation="10" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.1 0" />
                        <feBlend mode="normal" in2="effect1" result="effect2" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect2" result="shape" />
                    </filter>
                    <filter
                        id="stacked-cards-down-shadow-02-sm"
                        x="8.8333"
                        y="23.5"
                        width="134.333"
                        height="74.3333"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                    >
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feMorphology radius="3.33333" operator="erode" in="SourceAlpha" result="effect1" />
                        <feOffset dy="6.66667" />
                        <feGaussianBlur stdDeviation="3.33333" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.04 0" />
                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feMorphology radius="3.33333" operator="erode" in="SourceAlpha" result="effect2" />
                        <feOffset dy="16.6667" />
                        <feGaussianBlur stdDeviation="10" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.1 0" />
                        <feBlend mode="normal" in2="effect1" result="effect2" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect2" result="shape" />
                    </filter>
                    <filter
                        id="stacked-cards-down-shadow-03-sm"
                        x="4.8333"
                        y="15.5"
                        width="142.333"
                        height="74.3333"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                    >
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feMorphology radius="3.33333" operator="erode" in="SourceAlpha" result="effect1" />
                        <feOffset dy="6.66667" />
                        <feGaussianBlur stdDeviation="3.33333" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.04 0" />
                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feMorphology radius="3.33333" operator="erode" in="SourceAlpha" result="effect2" />
                        <feOffset dy="16.6667" />
                        <feGaussianBlur stdDeviation="10" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.1 0" />
                        <feBlend mode="normal" in2="effect1" result="effect2" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect2" result="shape" />
                    </filter>
                    <linearGradient id="stacked-cards-down-gradient-01-sm" x1="35.0646" y1="71.5265" x2="34.2206" y2="34.8995" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id="stacked-cards-down-gradient-02-sm" x1="29.4825" y1="63.5265" x2="28.7397" y2="26.8952" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id="stacked-cards-down-gradient-03-sm" x1="25.7611" y1="55.5265" x2="25.0733" y2="18.893" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                </defs>
            </svg>

            {children && (
                <span
                    className={cx(
                        "absolute bottom-1 left-1/2 z-10 flex size-10 -translate-x-1/2 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
                        childrenClassName,
                    )}
                >
                    {children}
                </span>
            )}
        </div>
    );
};

export const md = ({ className, svgClassName, childrenClassName, children = <Plus className="size-6" />, ...otherProps }: Omit<IllustrationProps, "size">) => {
    return (
        <div {...otherProps} className={cx("relative h-32 w-43", className)}>
            <svg viewBox="0 0 172 128" fill="none" className={cx("size-full overflow-visible stroke-inherit text-inherit", svgClassName)}>
                <circle cx="86" cy="64" r="64" className="fill-utility-neutral-100" />
                <circle cx="20" cy="6" r="6" className="fill-utility-neutral-100" />
                <circle cx="17" cy="112" r="8" className="fill-utility-neutral-100" />
                <circle cx="160" cy="36" r="8" className="fill-utility-neutral-100" />
                <circle cx="149" cy="9" r="5" className="fill-utility-neutral-100" />
                <g opacity="0.6" filter="url(#stacked-cards-down-shadow-01-md)">
                    <path
                        d="M34 46C34 42.6863 36.6863 40 40 40H132C135.314 40 138 42.6863 138 46V82C138 85.3137 135.314 88 132 88H40C36.6863 88 34 85.3137 34 82V46Z"
                        fill="url(#stacked-cards-down-gradient-01-md)"
                    />
                    <mask id="stacked-cards-down-mask-01-md" maskUnits="userSpaceOnUse" x="33" y="39" width="106" height="50" fill="black">
                        <rect fill="white" x="33" y="39" width="106" height="50" />
                        <path d="M34 46C34 42.6863 36.6863 40 40 40H132C135.314 40 138 42.6863 138 46V82C138 85.3137 135.314 88 132 88H40C36.6863 88 34 85.3137 34 82V46Z" />
                    </mask>
                    <path
                        d="M40 88H132C135.314 88 138 85.3137 138 82V46C138 42.6863 135.314 40 132 40H40C36.6863 40 34 42.6863 34 46V82C34 85.3137 36.6863 88 40 88Z"
                        mask="url(#stacked-cards-down-mask-01-md)"
                        className="stroke-border-secondary"
                    />
                </g>
                <g opacity="0.8" filter="url(#stacked-cards-down-shadow-02-md)">
                    <path
                        d="M28 36C28 32.6863 30.6863 30 34 30H138C141.314 30 144 32.6863 144 36V72C144 75.3137 141.314 78 138 78H34C30.6863 78 28 75.3137 28 72V36Z"
                        fill="url(#stacked-cards-down-gradient-02-md)"
                    />
                    <mask id="stacked-cards-down-mask-02-md" maskUnits="userSpaceOnUse" x="27" y="29" width="118" height="50" fill="black">
                        <rect fill="white" x="27" y="29" width="118" height="50" />
                        <path d="M28 36C28 32.6863 30.6863 30 34 30H138C141.314 30 144 32.6863 144 36V72C144 75.3137 141.314 78 138 78H34C30.6863 78 28 75.3137 28 72V36Z" />
                    </mask>
                    <path
                        d="M34 78H138C141.314 78 144 75.3137 144 72V36C144 32.6863 141.314 30 138 30H34C30.6863 30 28 32.6863 28 36V72C28 75.3137 30.6863 78 34 78Z"
                        mask="url(#stacked-cards-down-mask-02-md)"
                        className="stroke-border-secondary"
                    />
                </g>
                <g filter="url(#stacked-cards-down-shadow-03-md)">
                    <path
                        d="M22 26C22 22.6863 24.6863 20 28 20H144C147.314 20 150 22.6863 150 26V62C150 65.3137 147.314 68 144 68H28C24.6863 68 22 65.3137 22 62V26Z"
                        fill="url(#stacked-cards-down-gradient-03-md)"
                    />
                    <mask id="stacked-cards-down-mask-03-md" maskUnits="userSpaceOnUse" x="21" y="19" width="130" height="50" fill="black">
                        <rect fill="white" x="21" y="19" width="130" height="50" />
                        <path d="M22 26C22 22.6863 24.6863 20 28 20H144C147.314 20 150 22.6863 150 26V62C150 65.3137 147.314 68 144 68H28C24.6863 68 22 65.3137 22 62V26Z" />
                    </mask>
                    <path
                        d="M28 68H144C147.314 68 150 65.3137 150 62V26C150 22.6863 147.314 20 144 20H28C24.6863 20 22 22.6863 22 26V62C22 65.3137 24.6863 68 28 68Z"
                        mask="url(#stacked-cards-down-mask-03-md)"
                        className="stroke-border-secondary"
                    />
                    <rect x="34" y="32" width="24" height="24" rx="4" className="fill-utility-neutral-200" />
                    <rect x="66" y="35" width="64" height="6" rx="3" className="fill-utility-neutral-200" />
                    <rect x="66" y="47" width="40" height="6" rx="3" className="fill-utility-neutral-200" />
                </g>

                <defs>
                    <filter
                        id="stacked-cards-down-shadow-01-md"
                        x="13.5"
                        y="39.5"
                        width="145"
                        height="89"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                    >
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feMorphology radius="1.5" operator="erode" in="SourceAlpha" result="effect1" />
                        <feOffset dy="3" />
                        <feGaussianBlur stdDeviation="1.5" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.04 0" />
                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feMorphology radius="4" operator="erode" in="SourceAlpha" result="effect2" />
                        <feOffset dy="8" />
                        <feGaussianBlur stdDeviation="4" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.03 0" />
                        <feBlend mode="normal" in2="effect1" result="effect2" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feMorphology radius="4" operator="erode" in="SourceAlpha" result="effect3" />
                        <feOffset dy="20" />
                        <feGaussianBlur stdDeviation="12" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0" />
                        <feBlend mode="normal" in2="effect2" result="effect3" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect3" result="shape" />
                    </filter>
                    <filter
                        id="stacked-cards-down-shadow-02-md"
                        x="7.5"
                        y="29.5"
                        width="157"
                        height="89"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                    >
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feMorphology radius="1.5" operator="erode" in="SourceAlpha" result="effect1" />
                        <feOffset dy="3" />
                        <feGaussianBlur stdDeviation="1.5" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.04 0" />
                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feMorphology radius="4" operator="erode" in="SourceAlpha" result="effect2" />
                        <feOffset dy="8" />
                        <feGaussianBlur stdDeviation="4" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.03 0" />
                        <feBlend mode="normal" in2="effect1" result="effect2" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feMorphology radius="4" operator="erode" in="SourceAlpha" result="effect3" />
                        <feOffset dy="20" />
                        <feGaussianBlur stdDeviation="12" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0" />
                        <feBlend mode="normal" in2="effect2" result="effect3" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect3" result="shape" />
                    </filter>
                    <filter
                        id="stacked-cards-down-shadow-03-md"
                        x="1.5"
                        y="19.5"
                        width="169"
                        height="89"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                    >
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feMorphology radius="1.5" operator="erode" in="SourceAlpha" result="effect1" />
                        <feOffset dy="3" />
                        <feGaussianBlur stdDeviation="1.5" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.04 0" />
                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feMorphology radius="4" operator="erode" in="SourceAlpha" result="effect2" />
                        <feOffset dy="8" />
                        <feGaussianBlur stdDeviation="4" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.03 0" />
                        <feBlend mode="normal" in2="effect1" result="effect2" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feMorphology radius="4" operator="erode" in="SourceAlpha" result="effect3" />
                        <feOffset dy="20" />
                        <feGaussianBlur stdDeviation="12" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0" />
                        <feBlend mode="normal" in2="effect2" result="effect3" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect3" result="shape" />
                    </filter>
                    <linearGradient id="stacked-cards-down-gradient-01-md" x1="37.6218" y1="87.4318" x2="36.5935" y2="43.4802" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id="stacked-cards-down-gradient-02-md" x1="32.0397" y1="77.4318" x2="31.1177" y2="33.4755" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id="stacked-cards-down-gradient-03-md" x1="26.4576" y1="67.4318" x2="25.6219" y2="23.472" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                </defs>
            </svg>

            {children && (
                <span
                    className={cx(
                        "absolute bottom-1.5 left-1/2 z-10 flex size-12 -translate-x-1/2 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
                        childrenClassName,
                    )}
                >
                    {children}
                </span>
            )}
        </div>
    );
};

const sizes = {
    sm,
    md,
};
