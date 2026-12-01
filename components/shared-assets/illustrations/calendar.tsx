"use client";

import type { HTMLAttributes } from "react";
import { Calendar } from "@untitledui/icons";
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

export const CalendarIllustration = ({ size = "md", ...otherProps }: IllustrationProps) => {
    const Pattern = sizes[size];

    return <Pattern {...otherProps} />;
};

export const sm = ({
    className,
    svgClassName,
    childrenClassName,
    children = <Calendar className="size-5" />,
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
                <g filter="url(#calendar-shadow-01-sm)">
                    <path
                        d="M28 12C28 8.6863 30.6863 6 34 6H118C121.314 6 124 8.6863 124 12V80C124 83.3137 121.314 86 118 86H34C30.6863 86 28 83.3137 28 80V12Z"
                        fill="url(#calendar-gradient-01-sm)"
                    />
                    <mask id="calendar-mask-01-sm" maskUnits="userSpaceOnUse" x="27" y="5" width="98" height="82" fill="black">
                        <rect fill="white" x="27" y="5" width="98" height="82" />
                        <path d="M28 12C28 8.6863 30.6863 6 34 6H118C121.314 6 124 8.6863 124 12V80C124 83.3137 121.314 86 118 86H34C30.6863 86 28 83.3137 28 80V12Z" />
                    </mask>
                    <path
                        d="M34 86H118C121.314 86 124 83.3137 124 80V12C124 8.6863 121.314 6 118 6H34C30.6863 6 28 8.6863 28 12V80C28 83.3137 30.6863 86 34 86Z"
                        mask="url(#calendar-mask-01-sm)"
                        className="stroke-border-secondary"
                    />
                    <rect x="38" y="16" width="36" height="4" rx="2" className="fill-utility-neutral-300" />
                    <path
                        d="M38 30C38 28.8954 38.8954 28 40 28H48C49.1046 28 50 28.8954 50 30V38C50 39.1046 49.1046 40 48 40H40C38.8954 40 38 39.1046 38 38V30Z"
                        className="fill-utility-neutral-200"
                    />
                    <path
                        d="M54 30C54 28.8954 54.8954 28 56 28H64C65.1046 28 66 28.8954 66 30V38C66 39.1046 65.1046 40 64 40H56C54.8954 40 54 39.1046 54 38V30Z"
                        className="fill-utility-neutral-200"
                    />
                    <path
                        d="M70 30C70 28.8954 70.8954 28 72 28H80C81.1046 28 82 28.8954 82 30V38C82 39.1046 81.1046 40 80 40H72C70.8954 40 70 39.1046 70 38V30Z"
                        className="fill-utility-neutral-200"
                    />
                    <path
                        d="M86 30C86 28.8954 86.8954 28 88 28H96C97.1046 28 98 28.8954 98 30V38C98 39.1046 97.1046 40 96 40H88C86.8954 40 86 39.1046 86 38V30Z"
                        className="fill-utility-neutral-200"
                    />
                    <path
                        d="M102 30C102 28.8954 102.895 28 104 28H112C113.105 28 114 28.8954 114 30V38C114 39.1046 113.105 40 112 40H104C102.895 40 102 39.1046 102 38V30Z"
                        className="fill-utility-neutral-200"
                    />
                    <path
                        d="M38 46C38 44.8954 38.8954 44 40 44H48C49.1046 44 50 44.8954 50 46V54C50 55.1046 49.1046 56 48 56H40C38.8954 56 38 55.1046 38 54V46Z"
                        className="fill-utility-neutral-200"
                    />
                    <path
                        d="M54 46C54 44.8954 54.8954 44 56 44H64C65.1046 44 66 44.8954 66 46V54C66 55.1046 65.1046 56 64 56H56C54.8954 56 54 55.1046 54 54V46Z"
                        className="fill-utility-neutral-200"
                    />
                    <rect x="70" y="44" width="12" height="12" rx="2" className="fill-utility-neutral-300" />
                    <path
                        d="M86 46C86 44.8954 86.8954 44 88 44H96C97.1046 44 98 44.8954 98 46V54C98 55.1046 97.1046 56 96 56H88C86.8954 56 86 55.1046 86 54V46Z"
                        className="fill-utility-neutral-200"
                    />
                    <path
                        d="M102 46C102 44.8954 102.895 44 104 44H112C113.105 44 114 44.8954 114 46V54C114 55.1046 113.105 56 112 56H104C102.895 56 102 55.1046 102 54V46Z"
                        className="fill-utility-neutral-200"
                    />
                    <path
                        d="M38 62C38 60.8954 38.8954 60 40 60H48C49.1046 60 50 60.8954 50 62V70C50 71.1046 49.1046 72 48 72H40C38.8954 72 38 71.1046 38 70V62Z"
                        className="fill-utility-neutral-200"
                    />
                    <path
                        d="M54 62C54 60.8954 54.8954 60 56 60H64C65.1046 60 66 60.8954 66 62V70C66 71.1046 65.1046 72 64 72H56C54.8954 72 54 71.1046 54 70V62Z"
                        className="fill-utility-neutral-200"
                    />
                    <path
                        d="M70 62C70 60.8954 70.8954 60 72 60H80C81.1046 60 82 60.8954 82 62V70C82 71.1046 81.1046 72 80 72H72C70.8954 72 70 71.1046 70 70V62Z"
                        className="fill-utility-neutral-200"
                    />
                    <path
                        d="M86 62C86 60.8954 86.8954 60 88 60H96C97.1046 60 98 60.8954 98 62V70C98 71.1046 97.1046 72 96 72H88C86.8954 72 86 71.1046 86 70V62Z"
                        className="fill-utility-neutral-200"
                    />
                    <path
                        d="M102 62C102 60.8954 102.895 60 104 60H112C113.105 60 114 60.8954 114 62V70C114 71.1046 113.105 72 112 72H104C102.895 72 102 71.1046 102 70V62Z"
                        className="fill-utility-neutral-200"
                    />
                </g>

                <defs>
                    <filter
                        id="calendar-shadow-01-sm"
                        x="10.8333"
                        y="5.5"
                        width="130.333"
                        height="114.333"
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
                    <linearGradient id="calendar-gradient-01-sm" x1="31.3432" y1="85.053" x2="28.2526" y2="11.8907" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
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
    children = <Calendar className="size-6" />,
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
                <g filter="url(#calendar-shadow-01-md)">
                    <path
                        d="M30 12C30 8.6863 32.6863 6 36 6H136C139.314 6 142 8.6863 142 12V96C142 99.3137 139.314 102 136 102H36C32.6863 102 30 99.3137 30 96V12Z"
                        fill="url(#calendar-gradient-01-md)"
                    />
                    <mask id="calendar-mask-01-md" maskUnits="userSpaceOnUse" x="29" y="5" width="114" height="98" fill="black">
                        <rect fill="white" x="29" y="5" width="114" height="98" />
                        <path d="M30 12C30 8.6863 32.6863 6 36 6H136C139.314 6 142 8.6863 142 12V96C142 99.3137 139.314 102 136 102H36C32.6863 102 30 99.3137 30 96V12Z" />
                    </mask>
                    <path
                        d="M36 102H136C139.314 102 142 99.3137 142 96V12C142 8.6863 139.314 6 136 6H36C32.6863 6 30 8.6863 30 12V96C30 99.3137 32.6863 102 36 102Z"
                        mask="url(#calendar-mask-01-md)"
                        className="stroke-border-secondary"
                    />
                    <rect x="42" y="18" width="44" height="6" rx="3" className="fill-utility-neutral-300" />
                    <rect x="42" y="34" width="14" height="14" rx="4" className="fill-utility-neutral-300" />
                    <rect x="60" y="34" width="14" height="14" rx="4" className="fill-utility-neutral-200" />
                    <rect x="78" y="34" width="14" height="14" rx="4" className="fill-utility-neutral-200" />
                    <rect x="96" y="34" width="14" height="14" rx="4" className="fill-utility-neutral-200" />
                    <rect x="114" y="34" width="14" height="14" rx="4" className="fill-utility-neutral-200" />
                    <rect x="42" y="52" width="14" height="14" rx="4" className="fill-utility-neutral-200" />
                    <rect x="60" y="52" width="14" height="14" rx="4" className="fill-utility-neutral-200" />
                    <rect x="78" y="52" width="14" height="14" rx="4" className="fill-utility-neutral-200" />
                    <rect x="96" y="52" width="14" height="14" rx="4" className="fill-utility-neutral-200" />
                    <rect x="114" y="52" width="14" height="14" rx="4" className="fill-utility-neutral-200" />
                    <rect x="42" y="70" width="14" height="14" rx="4" className="fill-utility-neutral-200" />
                    <rect x="60" y="70" width="14" height="14" rx="4" className="fill-utility-neutral-200" />
                    <rect x="78" y="70" width="14" height="14" rx="4" className="fill-utility-neutral-200" />
                    <rect x="96" y="70" width="14" height="14" rx="4" className="fill-utility-neutral-200" />
                    <rect x="114" y="70" width="14" height="14" rx="4" className="fill-utility-neutral-200" />
                </g>

                <defs>
                    <filter id="calendar-shadow-01-md" x="9.5" y="5.5" width="153" height="137" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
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
                    <linearGradient id="calendar-gradient-01-md" x1="33.9004" y1="100.864" x2="30.0861" y2="13.078" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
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
