"use client";

import type { HTMLAttributes } from "react";
import { SearchLg } from "@untitledui/icons";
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

export const CloudIllustration = ({ size = "md", ...otherProps }: IllustrationProps) => {
    const Pattern = sizes[size];

    return <Pattern {...otherProps} />;
};

export const sm = ({
    className,
    svgClassName,
    childrenClassName,
    children = <SearchLg className="size-5" />,
    ...otherProps
}: Omit<IllustrationProps, "size">) => {
    return (
        <div {...otherProps} className={cx("relative h-26 w-38", className)}>
            <svg viewBox="0 0 152 104" fill="none" className={cx("size-full overflow-visible stroke-inherit text-inherit", svgClassName)}>
                <circle cx="76" cy="52" r="52" className="fill-utility-neutral-100" />
                <g filter="url(#cloud-shadow-01-sm)">
                    <use href="#cloud-shape-01-sm" className="fill-bg-secondary" />
                    <mask id="cloud-mask-01-sm" maskUnits="userSpaceOnUse" x="19" y="15" width="114" height="66" fill="black">
                        <rect fill="white" x="19" y="15" width="114" height="66" />
                        <use href="#cloud-shape-01-sm" />
                    </mask>
                    <path
                        d="M51.4987 29.4829C57.2978 21.3233 66.8273 16 77.6 16C90.7797 16 102.098 23.9677 107.002 35.349C107.854 35.2506 108.721 35.2 109.6 35.2C121.971 35.2 132 45.2288 132 57.6C132 69.9712 121.971 80 109.6 80L45.6 80C31.4615 80 20 68.5385 20 54.4C20 40.2615 31.4615 28.8 45.6 28.8C47.6301 28.8 49.605 29.0363 51.4987 29.4829Z"
                        strokeWidth="2"
                        mask="url(#cloud-mask-01-sm)"
                        className="stroke-border-secondary"
                    />
                    <ellipse cx="45.6" cy="54.4" rx="25.6" ry="25.6" fill="url(#cloud-gradient-01-sm)" />
                    <circle cx="77.6" cy="48" r="32" fill="url(#cloud-gradient-02-sm)" />
                    <ellipse cx="109.6" cy="57.6" rx="22.4" ry="22.4" fill="url(#cloud-gradient-03-sm)" />
                </g>
                <circle cx="21" cy="19" r="5" className="fill-utility-neutral-100" />
                <circle cx="18" cy="97" r="7" className="fill-utility-neutral-100" />
                <circle cx="145" cy="35" r="7" className="fill-utility-neutral-100" />
                <circle cx="134" cy="8" r="4" className="fill-utility-neutral-100" />

                <defs>
                    <filter id="cloud-shadow-01-sm" x="-1" y="15" width="154" height="106" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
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
                    <linearGradient id="cloud-gradient-01-sm" x1="25.9429" y1="37.4857" x2="71.2" y2="80" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-200" />
                        <stop offset="0.350715" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id="cloud-gradient-02-sm" x1="53.0286" y1="26.8571" x2="109.6" y2="80" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-200" />
                        <stop offset="0.350715" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id="cloud-gradient-03-sm" x1="92.4" y1="42.8" x2="132" y2="80" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-200" />
                        <stop offset="0.350715" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <path
                        id="cloud-shape-01-sm"
                        d="M77.6 16C66.8273 16 57.2978 21.3233 51.4987 29.4829C49.605 29.0363 47.6301 28.8 45.6 28.8C31.4615 28.8 20 40.2615 20 54.4C20 68.5385 31.4615 80 45.6 80L109.6 80C121.971 80 132 69.9712 132 57.6C132 45.2288 121.971 35.2 109.6 35.2C108.721 35.2 107.854 35.2506 107.002 35.349C102.098 23.9677 90.7797 16 77.6 16Z"
                    />
                </defs>
            </svg>

            {children && (
                <span
                    className={cx(
                        "absolute bottom-2 left-1/2 z-10 flex size-10 -translate-x-1/2 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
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
    children = <SearchLg className="size-6" />,
    ...otherProps
}: Omit<IllustrationProps, "size">) => {
    return (
        <div {...otherProps} className={cx("relative h-32 w-43", className)}>
            <svg viewBox="0 0 172 128" fill="none" className={cx("size-full overflow-visible stroke-inherit text-inherit", svgClassName)}>
                <circle cx="86" cy="64" r="64" className="fill-utility-neutral-100" />
                <circle cx="20" cy="20" r="6" className="fill-utility-neutral-100" />
                <circle cx="17" cy="112" r="8" className="fill-utility-neutral-100" />
                <circle cx="160" cy="36" r="8" className="fill-utility-neutral-100" />
                <circle cx="149" cy="9" r="5" className="fill-utility-neutral-100" />
                <g filter="url(#cloud-shadow-01-md)">
                    <use href="#cloud-shape-01-md" className="fill-bg-secondary" />
                    <mask id="cloud-mask-01-md" maskUnits="userSpaceOnUse" x="15" y="15" width="142" height="82" fill="black">
                        <rect fill="white" x="15" y="15" width="142" height="82" />
                        <use href="#cloud-shape-01-md" />
                    </mask>
                    <path
                        d="M55.3733 32.8536C62.6222 22.6541 74.534 16 88 16C104.475 16 118.623 25.9596 124.752 40.1863C125.818 40.0633 126.902 40 128 40C143.464 40 156 52.536 156 68C156 83.464 143.464 96 128 96H48C30.3269 96 16 81.6731 16 64C16 46.3269 30.3269 32 48 32C50.5376 32 53.0062 32.2954 55.3733 32.8536Z"
                        strokeWidth="2"
                        mask="url(#cloud-mask-01-md)"
                        className="stroke-border-secondary"
                    />
                    <circle cx="48" cy="64" r="32" fill="url(#cloud-gradient-01-md)" />
                    <circle cx="88" cy="56" r="40" fill="url(#cloud-gradient-02-md)" />
                    <circle cx="128" cy="68" r="28" fill="url(#cloud-gradient-03-md)" />
                </g>

                <defs>
                    <filter id="cloud-shadow-01-md" x="-5" y="15" width="182" height="122" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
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
                    <linearGradient id="cloud-gradient-01-md" x1="23.4286" y1="42.8571" x2="80" y2="96" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-200" />
                        <stop offset="0.350715" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id="cloud-gradient-02-md" x1="57.2857" y1="29.5714" x2="128" y2="96" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-200" />
                        <stop offset="0.350715" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id="cloud-gradient-03-md" x1="106.5" y1="49.5" x2="156" y2="96" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-200" />
                        <stop offset="0.350715" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <path
                        id="cloud-shape-01-md"
                        d="M88 16C74.534 16 62.6222 22.6541 55.3733 32.8536C53.0062 32.2954 50.5376 32 48 32C30.3269 32 16 46.3269 16 64C16 81.6731 30.3269 96 48 96H128C143.464 96 156 83.464 156 68C156 52.536 143.464 40 128 40C126.902 40 125.818 40.0633 124.752 40.1863C118.623 25.9596 104.475 16 88 16Z"
                    />
                </defs>
            </svg>

            {children && (
                <span
                    className={cx(
                        "absolute bottom-3 left-1/2 z-10 flex size-12 -translate-x-1/2 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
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
