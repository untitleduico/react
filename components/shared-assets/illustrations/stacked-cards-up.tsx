import { Plus } from "@untitledui/icons";
import type { IllustrationProps } from "./illustration-frame";
import { IllustrationFrame, IllustrationShadow, shadows } from "./illustration-frame";

const artwork = {
    sm: {
        className: "h-26 w-38",
        viewBox: "0 0 152 104",
        badgeClassName: "bottom-1",
        draw: (id: string) => (
            <>
                <circle cx="76" cy="52" r="52" className="fill-utility-neutral-100" />
                <circle cx="21" cy="5" r="5" className="fill-utility-neutral-100" />
                <circle cx="18" cy="97" r="7" className="fill-utility-neutral-100" />
                <circle cx="145" cy="35" r="7" className="fill-utility-neutral-100" />
                <circle cx="134" cy="8" r="4" className="fill-utility-neutral-100" />
                <g opacity="0.6" filter={`url(#${id}-shadow-01)`}>
                    <path
                        d="M32 20C32 16.6863 34.6863 14 38 14H114C117.314 14 120 16.6863 120 20V48C120 51.3137 117.314 54 114 54H38C34.6863 54 32 51.3137 32 48V20Z"
                        fill={`url(#${id}-gradient-01)`}
                    />
                    <mask id={`${id}-mask-01`} maskUnits="userSpaceOnUse" x="31" y="13" width="90" height="42" fill="black">
                        <rect fill="white" x="31" y="13" width="90" height="42" />
                        <path d="M32 20C32 16.6863 34.6863 14 38 14H114C117.314 14 120 16.6863 120 20V48C120 51.3137 117.314 54 114 54H38C34.6863 54 32 51.3137 32 48V20Z" />
                    </mask>
                    <path
                        d="M38 54H114C117.314 54 120 51.3137 120 48V20C120 16.6863 117.314 14 114 14H38C34.6863 14 32 16.6863 32 20V48C32 51.3137 34.6863 54 38 54Z"
                        mask={`url(#${id}-mask-01)`}
                        className="stroke-border-secondary"
                    />
                </g>
                <g opacity="0.8" filter={`url(#${id}-shadow-02)`}>
                    <path
                        d="M26 28C26 24.6863 28.6863 22 32 22H120C123.314 22 126 24.6863 126 28V56C126 59.3137 123.314 62 120 62H32C28.6863 62 26 59.3137 26 56V28Z"
                        fill={`url(#${id}-gradient-02)`}
                    />
                    <mask id={`${id}-mask-02`} maskUnits="userSpaceOnUse" x="25" y="21" width="102" height="42" fill="black">
                        <rect fill="white" x="25" y="21" width="102" height="42" />
                        <path d="M26 28C26 24.6863 28.6863 22 32 22H120C123.314 22 126 24.6863 126 28V56C126 59.3137 123.314 62 120 62H32C28.6863 62 26 59.3137 26 56V28Z" />
                    </mask>
                    <path
                        d="M32 62H120C123.314 62 126 59.3137 126 56V28C126 24.6863 123.314 22 120 22H32C28.6863 22 26 24.6863 26 28V56C26 59.3137 28.6863 62 32 62Z"
                        mask={`url(#${id}-mask-02)`}
                        className="stroke-border-secondary"
                    />
                </g>
                <g filter={`url(#${id}-shadow-03)`}>
                    <path
                        d="M22 36C22 32.6863 24.6863 30 28 30H124C127.314 30 130 32.6863 130 36V64C130 67.3137 127.314 70 124 70H28C24.6863 70 22 67.3137 22 64V36Z"
                        fill={`url(#${id}-gradient-03)`}
                    />
                    <mask id={`${id}-mask-03`} maskUnits="userSpaceOnUse" x="21" y="29" width="110" height="42" fill="black">
                        <rect fill="white" x="21" y="29" width="110" height="42" />
                        <path d="M22 36C22 32.6863 24.6863 30 28 30H124C127.314 30 130 32.6863 130 36V64C130 67.3137 127.314 70 124 70H28C24.6863 70 22 67.3137 22 64V36Z" />
                    </mask>
                    <path
                        d="M28 70H124C127.314 70 130 67.3137 130 64V36C130 32.6863 127.314 30 124 30H28C24.6863 30 22 32.6863 22 36V64C22 67.3137 24.6863 70 28 70Z"
                        mask={`url(#${id}-mask-03)`}
                        className="stroke-border-secondary"
                    />
                    <rect x="32" y="40" width="20" height="20" rx="4" className="fill-utility-neutral-200" />
                    <rect x="60" y="44" width="54" height="4" rx="2" className="fill-utility-neutral-200" />
                    <rect x="60" y="52" width="34" height="4" rx="2" className="fill-utility-neutral-200" />
                </g>

                <defs>
                    <IllustrationShadow id={`${id}-shadow-01`} x={14.8333} y={13.5} width={122.333} height={74.3333} layers={shadows.sm} />
                    <IllustrationShadow id={`${id}-shadow-02`} x={8.8333} y={21.5} width={134.333} height={74.3333} layers={shadows.sm} />
                    <IllustrationShadow id={`${id}-shadow-03`} x={4.8333} y={29.5} width={142.333} height={74.3333} layers={shadows.sm} />
                    <linearGradient id={`${id}-gradient-01`} x1="35.0646" y1="53.5265" x2="34.2206" y2="16.8995" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id={`${id}-gradient-02`} x1="29.4825" y1="61.5265" x2="28.7397" y2="24.8952" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id={`${id}-gradient-03`} x1="25.7611" y1="69.5265" x2="25.0733" y2="32.893" gradientUnits="userSpaceOnUse">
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
        badgeClassName: "bottom-1.5",
        draw: (id: string) => (
            <>
                <circle cx="86" cy="64" r="64" className="fill-utility-neutral-100" />
                <circle cx="20" cy="6" r="6" className="fill-utility-neutral-100" />
                <circle cx="17" cy="112" r="8" className="fill-utility-neutral-100" />
                <circle cx="160" cy="36" r="8" className="fill-utility-neutral-100" />
                <circle cx="149" cy="9" r="5" className="fill-utility-neutral-100" />
                <g opacity="0.6" filter={`url(#${id}-shadow-01)`}>
                    <path
                        d="M34 24C34 20.6863 36.6863 18 40 18H132C135.314 18 138 20.6863 138 24V60C138 63.3137 135.314 66 132 66H40C36.6863 66 34 63.3137 34 60V24Z"
                        fill={`url(#${id}-gradient-01)`}
                    />
                    <mask id={`${id}-mask-01`} maskUnits="userSpaceOnUse" x="33" y="17" width="106" height="50" fill="black">
                        <rect fill="white" x="33" y="17" width="106" height="50" />
                        <path d="M34 24C34 20.6863 36.6863 18 40 18H132C135.314 18 138 20.6863 138 24V60C138 63.3137 135.314 66 132 66H40C36.6863 66 34 63.3137 34 60V24Z" />
                    </mask>
                    <path
                        d="M40 66H132C135.314 66 138 63.3137 138 60V24C138 20.6863 135.314 18 132 18H40C36.6863 18 34 20.6863 34 24V60C34 63.3137 36.6863 66 40 66Z"
                        mask={`url(#${id}-mask-01)`}
                        className="stroke-border-secondary"
                    />
                </g>
                <g opacity="0.8" filter={`url(#${id}-shadow-02)`}>
                    <path
                        d="M28 34C28 30.6863 30.6863 28 34 28H138C141.314 28 144 30.6863 144 34V70C144 73.3137 141.314 76 138 76H34C30.6863 76 28 73.3137 28 70V34Z"
                        fill={`url(#${id}-gradient-02)`}
                    />
                    <mask id={`${id}-mask-02`} maskUnits="userSpaceOnUse" x="27" y="27" width="118" height="50" fill="black">
                        <rect fill="white" x="27" y="27" width="118" height="50" />
                        <path d="M28 34C28 30.6863 30.6863 28 34 28H138C141.314 28 144 30.6863 144 34V70C144 73.3137 141.314 76 138 76H34C30.6863 76 28 73.3137 28 70V34Z" />
                    </mask>
                    <path
                        d="M34 76H138C141.314 76 144 73.3137 144 70V34C144 30.6863 141.314 28 138 28H34C30.6863 28 28 30.6863 28 34V70C28 73.3137 30.6863 76 34 76Z"
                        mask={`url(#${id}-mask-02)`}
                        className="stroke-border-secondary"
                    />
                </g>
                <g filter={`url(#${id}-shadow-03)`}>
                    <path
                        d="M22 44C22 40.6863 24.6863 38 28 38H144C147.314 38 150 40.6863 150 44V80C150 83.3137 147.314 86 144 86H28C24.6863 86 22 83.3137 22 80V44Z"
                        fill={`url(#${id}-gradient-03)`}
                    />
                    <mask id={`${id}-mask-03`} maskUnits="userSpaceOnUse" x="21" y="37" width="130" height="50" fill="black">
                        <rect fill="white" x="21" y="37" width="130" height="50" />
                        <path d="M22 44C22 40.6863 24.6863 38 28 38H144C147.314 38 150 40.6863 150 44V80C150 83.3137 147.314 86 144 86H28C24.6863 86 22 83.3137 22 80V44Z" />
                    </mask>
                    <path
                        d="M28 86H144C147.314 86 150 83.3137 150 80V44C150 40.6863 147.314 38 144 38H28C24.6863 38 22 40.6863 22 44V80C22 83.3137 24.6863 86 28 86Z"
                        mask={`url(#${id}-mask-03)`}
                        className="stroke-border-secondary"
                    />
                    <rect x="34" y="50" width="24" height="24" rx="4" className="fill-utility-neutral-200" />
                    <rect x="66" y="53" width="64" height="6" rx="3" className="fill-utility-neutral-200" />
                    <rect x="66" y="65" width="40" height="6" rx="3" className="fill-utility-neutral-200" />
                </g>

                <defs>
                    <IllustrationShadow id={`${id}-shadow-01`} x={13.5} y={17.5} width={145} height={89} layers={shadows.xl} />
                    <IllustrationShadow id={`${id}-shadow-02`} x={7.5} y={27.5} width={157} height={89} layers={shadows.xl} />
                    <IllustrationShadow id={`${id}-shadow-03`} x={1.5} y={37.5} width={169} height={89} layers={shadows.xl} />
                    <linearGradient id={`${id}-gradient-01`} x1="37.6218" y1="65.4318" x2="36.5935" y2="21.4802" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id={`${id}-gradient-02`} x1="32.0397" y1="75.4318" x2="31.1177" y2="31.4755" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id={`${id}-gradient-03`} x1="26.4576" y1="85.4318" x2="25.6219" y2="41.472" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                </defs>
            </>
        ),
    },
};

export const StackedCardsUpIllustration = (props: IllustrationProps) => <IllustrationFrame {...props} icon={Plus} artwork={artwork} />;
