"use client";

import type { HTMLAttributes } from "react";
import { UploadCloud02 } from "@untitledui/icons";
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

export const DocumentsIllustration = ({ size = "md", ...otherProps }: IllustrationProps) => {
    const Pattern = sizes[size];

    return <Pattern {...otherProps} />;
};

export const sm = ({
    className,
    svgClassName,
    childrenClassName,
    children = <UploadCloud02 className="size-5" />,
    ...otherProps
}: Omit<IllustrationProps, "size">) => {
    return (
        <div {...otherProps} className={cx("relative h-26 w-38", className)}>
            <svg viewBox="0 0 152 104" fill="none" className={cx("size-full overflow-visible stroke-inherit text-inherit", svgClassName)}>
                <circle cx="76" cy="52" r="52" className="fill-utility-neutral-100" />
                <g filter="url(#documents-shadow-01-sm)">
                    <use href="#documents-shape-01-sm" fill="url(#documents-gradient-01-sm)" />
                    <mask id="documents-mask-01-sm" maskUnits="userSpaceOnUse" x="12.1106" y="6.8358" width="66.9862" height="75.2089" fill="black">
                        <rect fill="white" x="12.1106" y="6.8358" width="66.9862" height="75.2089" />
                        <use href="#documents-shape-01-sm" />
                    </mask>
                    <path
                        d="M74.9652 63.6108L41.7267 79.1102C40.0578 79.8883 38.0742 79.1663 37.296 77.4975L14.8486 29.359C14.0704 27.6901 14.7924 25.7064 16.4612 24.9282L43.6564 12.2469L56.9485 17.0849L76.5778 59.1801C77.356 60.8489 76.634 62.8326 74.9652 63.6108Z"
                        mask="url(#documents-mask-01-sm)"
                        className="stroke-border-secondary"
                    />
                    <path d="M43.6569 12.2471L56.949 17.085L47.884 21.3121L43.6569 12.2471Z" className="fill-utility-neutral-200" />
                </g>
                <g filter="url(#documents-shadow-02-sm)">
                    <use href="#documents-shape-02-sm" fill="url(#documents-gradient-02-sm)" />
                    <mask id="documents-mask-02-sm" maskUnits="userSpaceOnUse" x="53.2821" y="7" width="45" height="62" fill="black">
                        <rect fill="white" x="53.2821" y="7" width="45" height="62" />
                        <use href="#documents-shape-02-sm" />
                    </mask>
                    <path
                        d="M94.2913 67.7831H57.6162C55.7748 67.7831 54.2821 66.2904 54.2821 64.4491V11.3341C54.2821 9.4927 55.7748 8 57.6162 8H87.6227L97.6253 18.0022V64.4491C97.6253 66.2904 96.1323 67.7831 94.2913 67.7831Z"
                        mask="url(#documents-mask-02-sm)"
                        className="stroke-border-secondary"
                    />
                    <path d="M87.6226 8L97.6243 18.0022H87.6226V8Z" className="fill-utility-neutral-200" />
                </g>
                <g filter="url(#documents-shadow-03-sm)">
                    <use href="#documents-shape-03-sm" fill="url(#documents-gradient-03-sm)" />
                    <mask id="documents-mask-03-sm" maskUnits="userSpaceOnUse" x="72.0323" y="6.6711" width="66.9862" height="75.2089" fill="black">
                        <rect fill="white" x="72.0323" y="6.6711" width="66.9862" height="75.2089" />
                        <use href="#documents-shape-03-sm" />
                    </mask>
                    <path
                        d="M109.7133 79.0903L76.4745 63.5909C74.8057 62.8128 74.0837 60.8291 74.8619 59.1602L97.3093 11.0217C98.0873 9.3529 100.0713 8.6309 101.7403 9.409L128.9353 22.0903L133.7733 35.3825L114.1433 77.4777C113.3653 79.1465 111.3823 79.8685 109.7133 79.0903Z"
                        mask="url(#documents-mask-03-sm)"
                        className="stroke-border-secondary"
                    />
                    <path d="M128.9353 22.0903L133.7733 35.3825L124.7083 31.1554L128.9353 22.0903Z" className="fill-utility-neutral-200" />
                </g>
                <circle cx="21" cy="11" r="5" className="fill-utility-neutral-100" />
                <circle cx="18" cy="97" r="7" className="fill-utility-neutral-100" />
                <circle cx="145" cy="35" r="7" className="fill-utility-neutral-100" />
                <circle cx="134" cy="8" r="4" className="fill-utility-neutral-100" />

                <defs>
                    <filter
                        id="documents-shadow-01-sm"
                        x="-6.5604"
                        y="8.0199"
                        width="104.547"
                        height="112.499"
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
                        id="documents-shadow-02-sm"
                        x="33.7821"
                        y="7.5"
                        width="84.3428"
                        height="100.783"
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
                        id="documents-shadow-03-sm"
                        x="53.4529"
                        y="8"
                        width="104.547"
                        height="112.499"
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
                    <linearGradient id="documents-gradient-01-sm" x1="39.7739" y1="79.2399" x2="13.2854" y2="31.4527" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id="documents-gradient-02-sm" x1="55.7915" y1="67.0755" x2="51.9806" y2="12.571" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id="documents-gradient-03-sm" x1="75.1199" y1="62.1785" x2="94.7003" y2="11.17" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <path
                        id="documents-shape-01-sm"
                        d="M41.7267 79.1102L74.9652 63.6108C76.634 62.8326 77.356 60.8489 76.5778 59.1801L56.9485 17.0849L43.6564 12.2469L16.4612 24.9282C14.7924 25.7064 14.0704 27.6901 14.8486 29.359L37.296 77.4975C38.0742 79.1663 40.0578 79.8883 41.7267 79.1102Z"
                    />
                    <path
                        id="documents-shape-02-sm"
                        d="M57.6162 67.7831H94.2913C96.1323 67.7831 97.6253 66.2904 97.6253 64.4491V18.0022L87.6227 8H57.6162C55.7748 8 54.2821 9.4927 54.2821 11.3341V64.4491C54.2821 66.2904 55.7748 67.7831 57.6162 67.7831Z"
                    />
                    <path
                        id="documents-shape-03-sm"
                        d="M76.4745 63.5909L109.7133 79.0903C111.3823 79.8685 113.3653 79.1465 114.1433 77.4777L133.7733 35.3825L128.9353 22.0903L101.7403 9.409C100.0713 8.6309 98.0873 9.3529 97.3093 11.0217L74.8619 59.1602C74.0837 60.8291 74.8057 62.8128 76.4745 63.5909Z"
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
    children = <UploadCloud02 className="size-6" />,
    ...otherProps
}: Omit<IllustrationProps, "size">) => {
    return (
        <div {...otherProps} className={cx("relative h-32 w-43", className)}>
            <svg viewBox="0 0 172 128" fill="none" className={cx("size-full overflow-visible stroke-inherit text-inherit", svgClassName)}>
                <circle cx="86" cy="64" r="64" className="fill-utility-neutral-100" />
                <circle cx="20" cy="12" r="6" className="fill-utility-neutral-100" />
                <circle cx="17" cy="112" r="8" className="fill-utility-neutral-100" />
                <circle cx="164" cy="96" r="8" className="fill-utility-neutral-100" />
                <circle cx="149" cy="9" r="5" className="fill-utility-neutral-100" />
                <g filter="url(#documents-shadow-01-md)">
                    <use href="#documents-shape-01-md" fill="url(#documents-gradient-01-md)" />
                    <mask id="documents-mask-01-md" maskUnits="userSpaceOnUse" x="9.671" y="8.6949" width="80.2144" height="89.8882" fill="black">
                        <rect fill="white" x="9.671" y="8.6949" width="80.2144" height="89.8882" />
                        <use href="#documents-shape-01-md" />
                    </mask>
                    <path
                        d="M84.8147 76.7185L44.9371 95.3137C42.935 96.2473 40.555 95.3811 39.6214 93.3789L12.6904 35.6252C11.7568 33.6231 12.623 31.2431 14.6252 30.3095L47.2523 15.0953L63.1994 20.8995L86.7494 71.4028C87.683 73.4049 86.8168 75.7848 84.8147 76.7185Z"
                        mask="url(#documents-mask-01-md)"
                        className="stroke-border-secondary"
                    />
                    <path d="M47.2523 15.0952L63.1994 20.8995L52.3237 25.9709L47.2523 15.0952Z" className="fill-utility-neutral-200" />
                </g>
                <g filter="url(#documents-shadow-02-md)">
                    <use href="#documents-shape-02-md" fill="url(#documents-gradient-02-md)" />
                    <mask id="documents-mask-02-md" maskUnits="userSpaceOnUse" x="59" y="9" width="54" height="74" fill="black">
                        <rect fill="white" x="59" y="9" width="54" height="74" />
                        <use href="#documents-shape-02-md" />
                    </mask>
                    <path
                        d="M108 81.7241H64C61.7908 81.7241 60 79.9333 60 77.7241V14C60 11.7909 61.7908 10 64 10H100L112 22V77.7241C112 79.9333 110.2096 81.7241 108 81.7241Z"
                        mask="url(#documents-mask-02-md)"
                        className="stroke-border-secondary"
                    />
                    <path d="M100 10L112 22H100V10Z" className="fill-utility-neutral-200" />
                </g>
                <g filter="url(#documents-shadow-03-md)">
                    <use href="#documents-shape-03-md" fill="url(#documents-gradient-03-md)" />
                    <mask id="documents-mask-03-md" maskUnits="userSpaceOnUse" x="81.5545" y="8.6711" width="80.2144" height="89.8882" fill="black">
                        <rect fill="white" x="81.5545" y="8.6711" width="80.2144" height="89.8882" />
                        <use href="#documents-shape-03-md" />
                    </mask>
                    <path
                        d="M126.5026 95.2898L86.6253 76.6946C84.6231 75.761 83.7569 73.3811 84.6905 71.3789L111.6216 13.6252C112.5556 11.6231 114.9346 10.7569 116.9376 11.6905L149.5646 26.9047L155.3686 42.8518L131.8186 93.3551C130.8846 95.3572 128.5046 96.2234 126.5026 95.2898Z"
                        mask="url(#documents-mask-03-md)"
                        className="stroke-border-secondary"
                    />
                    <path d="M149.5646 26.9048L155.3686 42.8519L144.4926 37.7805L149.5646 26.9048Z" className="fill-utility-neutral-200" />
                </g>

                <defs>
                    <filter
                        id="documents-shadow-01-md"
                        x="-9"
                        y="10.0238"
                        width="117.44"
                        height="126.98"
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
                        id="documents-shadow-02-md"
                        x="39.5"
                        y="9.5"
                        width="93"
                        height="112.724"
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
                        id="documents-shadow-03-md"
                        x="63"
                        y="10"
                        width="117.44"
                        height="126.98"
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
                    <linearGradient id="documents-gradient-01-md" x1="42.5943" y1="95.4694" x2="10.8151" y2="38.1371" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id="documents-gradient-02-md" x1="61.8109" y1="80.8751" x2="57.2387" y2="15.484" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id="documents-gradient-03-md" x1="85" y1="75" x2="108.4916" y2="13.8032" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <path
                        id="documents-shape-01-md"
                        d="M44.9371 95.3137L84.8147 76.7185C86.8168 75.7848 87.683 73.4049 86.7494 71.4028L63.1994 20.8995L47.2523 15.0953L14.6252 30.3095C12.623 31.2431 11.7568 33.6231 12.6904 35.6252L39.6214 93.3789C40.555 95.3811 42.935 96.2473 44.9371 95.3137Z"
                    />
                    <path
                        id="documents-shape-02-md"
                        d="M64 81.7241H108C110.2096 81.7241 112 79.9333 112 77.7241V22L100 10H64C61.7908 10 60 11.7909 60 14V77.7241C60 79.9333 61.7908 81.7241 64 81.7241Z"
                    />
                    <path
                        id="documents-shape-03-md"
                        d="M86.6253 76.6946L126.5026 95.2898C128.5046 96.2234 130.8846 95.3572 131.8186 93.3551L155.3686 42.8518L149.5646 26.9047L116.9376 11.6905C114.9346 10.7569 112.5556 11.6231 111.6216 13.6252L84.6905 71.3789C83.7569 73.3811 84.6231 75.761 86.6253 76.6946Z"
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
