import { MessageChatCircle } from "@untitledui/icons";
import type { IllustrationProps } from "./illustration-frame";
import { IllustrationFrame, IllustrationShadow, shadows } from "./illustration-frame";

const artwork = {
    sm: {
        className: "h-26.5 w-38",
        viewBox: "0 0 152 106",
        badgeClassName: "bottom-0",
        draw: (id: string) => (
            <>
                <circle cx="76" cy="52" r="52" className="fill-utility-neutral-100" />
                <circle cx="21" cy="5" r="5" className="fill-utility-neutral-100" />
                <circle cx="18" cy="99" r="7" className="fill-utility-neutral-100" />
                <circle cx="145" cy="35" r="7" className="fill-utility-neutral-100" />
                <circle cx="134" cy="8" r="4" className="fill-utility-neutral-100" />
                <g filter={`url(#${id}-shadow-01)`}>
                    <use href={`#${id}-shape-01`} fill={`url(#${id}-gradient-01)`} />
                    <mask id={`${id}-mask-01`} maskUnits="userSpaceOnUse" x="13" y="7" width="80" height="44" fill="black">
                        <rect fill="white" x="13" y="7" width="80" height="44" />
                        <use href={`#${id}-shape-01`} />
                    </mask>
                    <path
                        d="M20 50H86C89.3137 50 92 47.3137 92 44V14C92 10.6863 89.3137 8 86 8H20C16.6863 8 14 10.6863 14 14V44C14 47.3137 16.6863 50 20 50Z"
                        mask={`url(#${id}-mask-01)`}
                        className="stroke-border-secondary"
                    />
                    <rect x="24" y="20" width="50" height="4" rx="2" className="fill-utility-neutral-200" />
                    <rect x="24" y="30" width="30" height="4" rx="2" className="fill-utility-neutral-200" />
                </g>
                <g filter={`url(#${id}-shadow-02)`}>
                    <use href={`#${id}-shape-02`} fill={`url(#${id}-gradient-02)`} />
                    <mask id={`${id}-mask-02`} maskUnits="userSpaceOnUse" x="59" y="31" width="80" height="44" fill="black">
                        <rect fill="white" x="59" y="31" width="80" height="44" />
                        <use href={`#${id}-shape-02`} />
                    </mask>
                    <path
                        d="M66 74H132C135.3133 74 138 71.3137 138 68V38C138 34.6863 135.3133 32 132 32H66C62.6863 32 60 34.6863 60 38V68C60 71.3137 62.6863 74 66 74Z"
                        mask={`url(#${id}-mask-02)`}
                        className="stroke-border-secondary"
                    />
                    <rect x="70" y="44" width="50" height="4" rx="2" className="fill-utility-neutral-300" />
                    <rect x="70" y="54" width="30" height="4" rx="2" className="fill-utility-neutral-300" />
                </g>

                <defs>
                    <IllustrationShadow id={`${id}-shadow-01`} x={-3.1667} y={7.5} width={112.333} height={76.3333} layers={shadows.sm} />
                    <IllustrationShadow id={`${id}-shadow-02`} x={42.8333} y={31.5} width={112.333} height={76.3333} layers={shadows.sm} />
                    <linearGradient id={`${id}-gradient-01`} x1="16.7163" y1="49.5028" x2="15.6668" y2="11.0527" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id={`${id}-gradient-02`} x1="62.7163" y1="73.5028" x2="61.6668" y2="35.0527" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <path
                        id={`${id}-shape-01`}
                        d="M14 14C14 10.6863 16.6863 8 20 8H86C89.3137 8 92 10.6863 92 14V44C92 47.3137 89.3137 50 86 50H20C16.6863 50 14 47.3137 14 44V14Z"
                    />
                    <path
                        id={`${id}-shape-02`}
                        d="M60 38C60 34.6863 62.6863 32 66 32H132C135.3133 32 138 34.6863 138 38V68C138 71.3137 135.3133 74 132 74H66C62.6863 74 60 71.3137 60 68V38Z"
                    />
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
                <g filter={`url(#${id}-shadow-01)`}>
                    <use href={`#${id}-shape-01`} fill={`url(#${id}-gradient-01)`} />
                    <mask id={`${id}-mask-01`} maskUnits="userSpaceOnUse" x="13" y="9" width="94" height="52" fill="black">
                        <rect fill="white" x="13" y="9" width="94" height="52" />
                        <use href={`#${id}-shape-01`} />
                    </mask>
                    <path
                        d="M20 60H100C103.314 60 106 57.3137 106 54V16C106 12.6863 103.314 10 100 10H20C16.6863 10 14 12.6863 14 16V54C14 57.3137 16.6863 60 20 60Z"
                        mask={`url(#${id}-mask-01)`}
                        className="stroke-border-secondary"
                    />
                    <rect x="26" y="24" width="60" height="6" rx="3" className="fill-utility-neutral-200" />
                    <rect x="26" y="36" width="36" height="6" rx="3" className="fill-utility-neutral-200" />
                </g>
                <g filter={`url(#${id}-shadow-02)`}>
                    <use href={`#${id}-shape-02`} fill={`url(#${id}-gradient-02)`} />
                    <mask id={`${id}-mask-02`} maskUnits="userSpaceOnUse" x="65" y="37" width="94" height="52" fill="black">
                        <rect fill="white" x="65" y="37" width="94" height="52" />
                        <use href={`#${id}-shape-02`} />
                    </mask>
                    <path
                        d="M72 88H152C155.314 88 158 85.3137 158 82V44C158 40.6863 155.314 38 152 38H72C68.6863 38 66 40.6863 66 44V82C66 85.3137 68.6863 88 72 88Z"
                        mask={`url(#${id}-mask-02)`}
                        className="stroke-border-secondary"
                    />
                    <rect x="78" y="52" width="60" height="6" rx="3" className="fill-utility-neutral-300" />
                    <rect x="78" y="64" width="36" height="6" rx="3" className="fill-utility-neutral-300" />
                </g>

                <defs>
                    <IllustrationShadow id={`${id}-shadow-01`} x={-6.5} y={9.5} width={133} height={91} layers={shadows.xl} />
                    <IllustrationShadow id={`${id}-shadow-02`} x={45.5} y={37.5} width={133} height={91} layers={shadows.xl} />
                    <linearGradient id={`${id}-gradient-01`} x1="17.2039" y1="59.4081" x2="15.9428" y2="13.6349" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <linearGradient id={`${id}-gradient-02`} x1="69.2039" y1="87.4081" x2="67.9428" y2="41.6349" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <path
                        id={`${id}-shape-01`}
                        d="M14 16C14 12.6863 16.6863 10 20 10H100C103.314 10 106 12.6863 106 16V54C106 57.3137 103.314 60 100 60H20C16.6863 60 14 57.3137 14 54V16Z"
                    />
                    <path
                        id={`${id}-shape-02`}
                        d="M66 44C66 40.6863 68.6863 38 72 38H152C155.314 38 158 40.6863 158 44V82C158 85.3137 155.314 88 152 88H72C68.6863 88 66 85.3137 66 82V44Z"
                    />
                </defs>
            </>
        ),
    },
};

export const MessagesIllustration = (props: IllustrationProps) => <IllustrationFrame {...props} icon={MessageChatCircle} artwork={artwork} />;
