import { TrendUp01 } from "@untitledui/icons";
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
                        d="M22 12C22 8.6863 24.6863 6 28 6H124C127.314 6 130 8.6863 130 12V78C130 81.3137 127.314 84 124 84H28C24.6863 84 22 81.3137 22 78V12Z"
                        fill={`url(#${id}-gradient-01)`}
                    />
                    <mask id={`${id}-mask-01`} maskUnits="userSpaceOnUse" x="21" y="5" width="110" height="80" fill="black">
                        <rect fill="white" x="21" y="5" width="110" height="80" />
                        <path d="M22 12C22 8.6863 24.6863 6 28 6H124C127.314 6 130 8.6863 130 12V78C130 81.3137 127.314 84 124 84H28C24.6863 84 22 81.3137 22 78V12Z" />
                    </mask>
                    <path
                        d="M28 84H124C127.314 84 130 81.3137 130 78V12C130 8.6863 127.314 6 124 6H28C24.6863 6 22 8.6863 22 12V78C22 81.3137 24.6863 84 28 84Z"
                        mask={`url(#${id}-mask-01)`}
                        className="stroke-border-secondary"
                    />
                    <rect x="30" y="16" width="34" height="4" rx="2" className="fill-utility-neutral-300" />
                    <path
                        d="M30 58C30 56.8954 30.8954 56 32 56H40C41.1046 56 42 56.8954 42 58V72C42 73.1046 41.1046 74 40 74H32C30.8954 74 30 73.1046 30 72V58Z"
                        className="fill-utility-neutral-200"
                    />
                    <path
                        d="M46 48C46 46.8954 46.8954 46 48 46H56C57.1046 46 58 46.8954 58 48V72C58 73.1046 57.1046 74 56 74H48C46.8954 74 46 73.1046 46 72V48Z"
                        className="fill-utility-neutral-200"
                    />
                    <path
                        d="M62 52C62 50.8954 62.8954 50 64 50H72C73.1046 50 74 50.8954 74 52V72C74 73.1046 73.1046 74 72 74H64C62.8954 74 62 73.1046 62 72V52Z"
                        className="fill-utility-neutral-200"
                    />
                    <path
                        d="M78 38C78 36.8954 78.8954 36 80 36H88C89.1046 36 90 36.8954 90 38V72C90 73.1046 89.1046 74 88 74H80C78.8954 74 78 73.1046 78 72V38Z"
                        className="fill-utility-neutral-200"
                    />
                    <path
                        d="M94 44C94 42.8954 94.8954 42 96 42H104C105.105 42 106 42.8954 106 44V72C106 73.1046 105.105 74 104 74H96C94.8954 74 94 73.1046 94 72V44Z"
                        className="fill-utility-neutral-200"
                    />
                    <rect x="110" y="28" width="12" height="46" rx="2" className="fill-utility-neutral-300" />
                </g>

                <defs>
                    <IllustrationShadow id={`${id}-shadow-01`} x={4.8333} y={5.5} width={142.333} height={112.333} layers={shadows.sm} />
                    <linearGradient id={`${id}-gradient-01`} x1="25.7611" y1="83.0767" x2="23.1484" y2="11.7118" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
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
                        d="M22 12C22 8.6863 24.6863 6 28 6H144C147.314 6 150 8.6863 150 12V92C150 95.3137 147.314 98 144 98H28C24.6863 98 22 95.3137 22 92V12Z"
                        fill={`url(#${id}-gradient-01)`}
                    />
                    <mask id={`${id}-mask-01`} maskUnits="userSpaceOnUse" x="21" y="5" width="130" height="94" fill="black">
                        <rect fill="white" x="21" y="5" width="130" height="94" />
                        <path d="M22 12C22 8.6863 24.6863 6 28 6H144C147.314 6 150 8.6863 150 12V92C150 95.3137 147.314 98 144 98H28C24.6863 98 22 95.3137 22 92V12Z" />
                    </mask>
                    <path
                        d="M28 98H144C147.314 98 150 95.3137 150 92V12C150 8.6863 147.314 6 144 6H28C24.6863 6 22 8.6863 22 12V92C22 95.3137 24.6863 98 28 98Z"
                        mask={`url(#${id}-mask-01)`}
                        className="stroke-border-secondary"
                    />
                    <rect x="34" y="18" width="40" height="6" rx="3" className="fill-utility-neutral-300" />
                    <rect x="34" y="64" width="14" height="22" rx="4" className="fill-utility-neutral-200" />
                    <rect x="52" y="52" width="14" height="34" rx="4" className="fill-utility-neutral-200" />
                    <rect x="70" y="58" width="14" height="28" rx="4" className="fill-utility-neutral-200" />
                    <rect x="88" y="40" width="14" height="46" rx="4" className="fill-utility-neutral-200" />
                    <rect x="106" y="48" width="14" height="38" rx="4" className="fill-utility-neutral-200" />
                    <rect x="124" y="30" width="14" height="56" rx="4" className="fill-utility-neutral-300" />
                </g>

                <defs>
                    <IllustrationShadow id={`${id}-shadow-01`} x={1.5} y={5.5} width={169} height={133} layers={shadows.xl} />
                    <linearGradient id={`${id}-gradient-01`} x1="26.4576" y1="96.911" x2="23.3907" y2="12.736" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                </defs>
            </>
        ),
    },
};

export const ChartIllustration = (props: IllustrationProps) => <IllustrationFrame {...props} icon={TrendUp01} artwork={artwork} />;
