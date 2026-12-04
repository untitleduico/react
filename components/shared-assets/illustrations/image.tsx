import { ImagePlus } from "@untitledui/icons";
import type { IllustrationProps } from "./illustration-frame";
import { IllustrationFrame, IllustrationShadow, shadows } from "./illustration-frame";

const artwork = {
    sm: {
        className: "h-27 w-38",
        viewBox: "0 0 152 108",
        badgeClassName: "bottom-0",
        draw: (id: string) => (
            <>
                <circle cx="76" cy="52" r="52" className="fill-utility-neutral-100" />
                <circle cx="21" cy="5" r="5" className="fill-utility-neutral-100" />
                <circle cx="18" cy="101" r="7" className="fill-utility-neutral-100" />
                <circle cx="145" cy="35" r="7" className="fill-utility-neutral-100" />
                <circle cx="134" cy="8" r="4" className="fill-utility-neutral-100" />
                <g filter={`url(#${id}-shadow-01)`}>
                    <path
                        d="M28 12C28 8.6863 30.6863 6 34 6H118C121.314 6 124 8.6863 124 12V78C124 81.3137 121.314 84 118 84H34C30.6863 84 28 81.3137 28 78V12Z"
                        fill={`url(#${id}-gradient-01)`}
                    />
                    <mask id={`${id}-mask-01`} maskUnits="userSpaceOnUse" x="27" y="5" width="98" height="80" fill="black">
                        <rect fill="white" x="27" y="5" width="98" height="80" />
                        <path d="M28 12C28 8.6863 30.6863 6 34 6H118C121.314 6 124 8.6863 124 12V78C124 81.3137 121.314 84 118 84H34C30.6863 84 28 81.3137 28 78V12Z" />
                    </mask>
                    <path
                        d="M34 84H118C121.314 84 124 81.3137 124 78V12C124 8.6863 121.314 6 118 6H34C30.6863 6 28 8.6863 28 12V78C28 81.3137 30.6863 84 34 84Z"
                        mask={`url(#${id}-mask-01)`}
                        className="stroke-border-secondary"
                    />
                    <g clipPath={`url(#${id}-clip-01)`}>
                        <rect x="36" y="14" width="80" height="50" className="fill-utility-neutral-200" />
                        <rect x="94" y="20" width="12" height="12" rx="6" className="fill-utility-neutral-300" />
                        <rect x="44.4" y="52.8799" width="34" height="34" rx="4" transform="rotate(-45 44.4 52.8799)" className="fill-utility-neutral-300" />
                        <rect x="70.44" y="58.21" width="28" height="28" rx="4" transform="rotate(-45 70.44 58.21)" className="fill-utility-neutral-300" />
                    </g>
                    <rect x="36" y="70" width="44" height="4" rx="2" className="fill-utility-neutral-200" />
                </g>

                <defs>
                    <IllustrationShadow id={`${id}-shadow-01`} x={10.8333} y={5.5} width={130.333} height={112.333} layers={shadows.sm} />
                    <linearGradient id={`${id}-gradient-01`} x1="31.3432" y1="83.0767" x2="28.4049" y2="11.7372" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <clipPath id={`${id}-clip-01`}>
                        <rect x="36" y="14" width="80" height="50" rx="4" fill="white" />
                    </clipPath>
                </defs>
            </>
        ),
    },
    md: {
        className: "h-32 w-43",
        viewBox: "0 0 172 128",
        badgeClassName: "bottom-1",
        draw: (id: string) => (
            <>
                <circle cx="86" cy="64" r="64" className="fill-utility-neutral-100" />
                <circle cx="20" cy="6" r="6" className="fill-utility-neutral-100" />
                <circle cx="17" cy="112" r="8" className="fill-utility-neutral-100" />
                <circle cx="160" cy="36" r="8" className="fill-utility-neutral-100" />
                <circle cx="149" cy="9" r="5" className="fill-utility-neutral-100" />
                <g filter={`url(#${id}-shadow-01)`}>
                    <path
                        d="M30 12C30 8.6863 32.6863 6 36 6H136C139.314 6 142 8.6863 142 12V92C142 95.3137 139.314 98 136 98H36C32.6863 98 30 95.3137 30 92V12Z"
                        fill={`url(#${id}-gradient-01)`}
                    />
                    <mask id={`${id}-mask-01`} maskUnits="userSpaceOnUse" x="29" y="5" width="114" height="94" fill="black">
                        <rect fill="white" x="29" y="5" width="114" height="94" />
                        <path d="M30 12C30 8.6863 32.6863 6 36 6H136C139.314 6 142 8.6863 142 12V92C142 95.3137 139.314 98 136 98H36C32.6863 98 30 95.3137 30 92V12Z" />
                    </mask>
                    <path
                        d="M36 98H136C139.314 98 142 95.3137 142 92V12C142 8.6863 139.314 6 136 6H36C32.6863 6 30 8.6863 30 12V92C30 95.3137 32.6863 98 36 98Z"
                        mask={`url(#${id}-mask-01)`}
                        className="stroke-border-secondary"
                    />
                    <g clipPath={`url(#${id}-clip-01)`}>
                        <rect x="38" y="14" width="96" height="60" className="fill-utility-neutral-200" />
                        <rect x="108" y="22" width="14" height="14" rx="7" className="fill-utility-neutral-300" />
                        <rect x="48" y="60.2842" width="40" height="40" rx="4" transform="rotate(-45 48 60.2842)" className="fill-utility-neutral-300" />
                        <rect x="79" y="66.6274" width="32" height="32" rx="4" transform="rotate(-45 79 66.6274)" className="fill-utility-neutral-300" />
                    </g>
                    <rect x="38" y="82" width="52" height="6" rx="3" className="fill-utility-neutral-200" />
                </g>

                <defs>
                    <IllustrationShadow id={`${id}-shadow-01`} x={9.5} y={5.5} width={153} height={133} layers={shadows.xl} />
                    <linearGradient id={`${id}-gradient-01`} x1="33.9004" y1="96.911" x2="30.3968" y2="12.7701" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <clipPath id={`${id}-clip-01`}>
                        <rect x="38" y="14" width="96" height="60" rx="4" fill="white" />
                    </clipPath>
                </defs>
            </>
        ),
    },
};

export const ImageIllustration = (props: IllustrationProps) => <IllustrationFrame {...props} icon={ImagePlus} artwork={artwork} />;
