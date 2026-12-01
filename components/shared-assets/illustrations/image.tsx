"use client";

import type { HTMLAttributes } from "react";
import { ImagePlus } from "@untitledui/icons";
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

export const ImageIllustration = ({ size = "md", ...otherProps }: IllustrationProps) => {
    const Pattern = sizes[size];

    return <Pattern {...otherProps} />;
};

export const sm = ({
    className,
    svgClassName,
    childrenClassName,
    children = <ImagePlus className="size-5" />,
    ...otherProps
}: Omit<IllustrationProps, "size">) => {
    return (
        <div {...otherProps} className={cx("relative h-27 w-38", className)}>
            <svg viewBox="0 0 152 108" fill="none" className={cx("size-full overflow-visible stroke-inherit text-inherit", svgClassName)}>
                <circle cx="76" cy="52" r="52" className="fill-utility-neutral-100" />
                <circle cx="21" cy="5" r="5" className="fill-utility-neutral-100" />
                <circle cx="18" cy="101" r="7" className="fill-utility-neutral-100" />
                <circle cx="145" cy="35" r="7" className="fill-utility-neutral-100" />
                <circle cx="134" cy="8" r="4" className="fill-utility-neutral-100" />
                <g filter="url(#image-shadow-01-sm)">
                    <path
                        d="M28 12C28 8.6863 30.6863 6 34 6H118C121.314 6 124 8.6863 124 12V78C124 81.3137 121.314 84 118 84H34C30.6863 84 28 81.3137 28 78V12Z"
                        fill="url(#image-gradient-01-sm)"
                    />
                    <mask id="image-mask-01-sm" maskUnits="userSpaceOnUse" x="27" y="5" width="98" height="80" fill="black">
                        <rect fill="white" x="27" y="5" width="98" height="80" />
                        <path d="M28 12C28 8.6863 30.6863 6 34 6H118C121.314 6 124 8.6863 124 12V78C124 81.3137 121.314 84 118 84H34C30.6863 84 28 81.3137 28 78V12Z" />
                    </mask>
                    <path
                        d="M34 84H118C121.314 84 124 81.3137 124 78V12C124 8.6863 121.314 6 118 6H34C30.6863 6 28 8.6863 28 12V78C28 81.3137 30.6863 84 34 84Z"
                        mask="url(#image-mask-01-sm)"
                        className="stroke-border-secondary"
                    />
                    <g clipPath="url(#image-clip-01-sm)">
                        <rect x="36" y="14" width="80" height="50" className="fill-utility-neutral-200" />
                        <rect x="94" y="20" width="12" height="12" rx="6" className="fill-utility-neutral-300" />
                        <rect x="44.4" y="52.8799" width="34" height="34" rx="4" transform="rotate(-45 44.4 52.8799)" className="fill-utility-neutral-300" />
                        <rect x="70.44" y="58.21" width="28" height="28" rx="4" transform="rotate(-45 70.44 58.21)" className="fill-utility-neutral-300" />
                    </g>
                    <rect x="36" y="70" width="44" height="4" rx="2" className="fill-utility-neutral-200" />
                </g>

                <defs>
                    <filter
                        id="image-shadow-01-sm"
                        x="10.8333"
                        y="5.5"
                        width="130.333"
                        height="112.333"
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
                    <linearGradient id="image-gradient-01-sm" x1="31.3432" y1="83.0767" x2="28.4049" y2="11.7372" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <clipPath id="image-clip-01-sm">
                        <rect x="36" y="14" width="80" height="50" rx="4" fill="white" />
                    </clipPath>
                </defs>
            </svg>

            {children && (
                <span
                    className={cx(
                        "absolute bottom-0 left-1/2 z-10 flex size-10 -translate-x-1/2 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
                        childrenClassName,
                    )}
                >
                    {children}
                </span>
            )}
        </div>
    );
};

export const md = ({
    className,
    svgClassName,
    childrenClassName,
    children = <ImagePlus className="size-6" />,
    ...otherProps
}: Omit<IllustrationProps, "size">) => {
    return (
        <div {...otherProps} className={cx("relative h-32 w-43", className)}>
            <svg viewBox="0 0 172 128" fill="none" className={cx("size-full overflow-visible stroke-inherit text-inherit", svgClassName)}>
                <circle cx="86" cy="64" r="64" className="fill-utility-neutral-100" />
                <circle cx="20" cy="6" r="6" className="fill-utility-neutral-100" />
                <circle cx="17" cy="112" r="8" className="fill-utility-neutral-100" />
                <circle cx="160" cy="36" r="8" className="fill-utility-neutral-100" />
                <circle cx="149" cy="9" r="5" className="fill-utility-neutral-100" />
                <g filter="url(#image-shadow-01-md)">
                    <path
                        d="M30 12C30 8.6863 32.6863 6 36 6H136C139.314 6 142 8.6863 142 12V92C142 95.3137 139.314 98 136 98H36C32.6863 98 30 95.3137 30 92V12Z"
                        fill="url(#image-gradient-01-md)"
                    />
                    <mask id="image-mask-01-md" maskUnits="userSpaceOnUse" x="29" y="5" width="114" height="94" fill="black">
                        <rect fill="white" x="29" y="5" width="114" height="94" />
                        <path d="M30 12C30 8.6863 32.6863 6 36 6H136C139.314 6 142 8.6863 142 12V92C142 95.3137 139.314 98 136 98H36C32.6863 98 30 95.3137 30 92V12Z" />
                    </mask>
                    <path
                        d="M36 98H136C139.314 98 142 95.3137 142 92V12C142 8.6863 139.314 6 136 6H36C32.6863 6 30 8.6863 30 12V92C30 95.3137 32.6863 98 36 98Z"
                        mask="url(#image-mask-01-md)"
                        className="stroke-border-secondary"
                    />
                    <g clipPath="url(#image-clip-01-md)">
                        <rect x="38" y="14" width="96" height="60" className="fill-utility-neutral-200" />
                        <rect x="108" y="22" width="14" height="14" rx="7" className="fill-utility-neutral-300" />
                        <rect x="48" y="60.2842" width="40" height="40" rx="4" transform="rotate(-45 48 60.2842)" className="fill-utility-neutral-300" />
                        <rect x="79" y="66.6274" width="32" height="32" rx="4" transform="rotate(-45 79 66.6274)" className="fill-utility-neutral-300" />
                    </g>
                    <rect x="38" y="82" width="52" height="6" rx="3" className="fill-utility-neutral-200" />
                </g>

                <defs>
                    <filter id="image-shadow-01-md" x="9.5" y="5.5" width="153" height="133" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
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
                    <linearGradient id="image-gradient-01-md" x1="33.9004" y1="96.911" x2="30.3968" y2="12.7701" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <clipPath id="image-clip-01-md">
                        <rect x="38" y="14" width="96" height="60" rx="4" fill="white" />
                    </clipPath>
                </defs>
            </svg>

            {children && (
                <span
                    className={cx(
                        "absolute bottom-1 left-1/2 z-10 flex size-12 -translate-x-1/2 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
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
