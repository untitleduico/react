import { AlertCircle } from "@untitledui/icons";
import type { IllustrationProps } from "./illustration-frame";
import { IllustrationFrame, IllustrationShadow, shadows } from "./illustration-frame";

const artwork = {
    sm: {
        className: "h-27.5 w-38",
        viewBox: "0 0 152 110",
        badgeClassName: "bottom-0",
        draw: (id: string) => (
            <>
                <circle cx="76" cy="52" r="52" className="fill-utility-neutral-100" />
                <g filter={`url(#${id}-shadow-01)`}>
                    <path
                        d="M18 18C18 14.6863 20.6863 12 24 12H128C131.314 12 134 14.6863 134 18V78C134 81.3137 131.314 84 128 84H24C20.6863 84 18 81.3137 18 78V18Z"
                        fill={`url(#${id}-gradient-01)`}
                    />
                    <mask id={`${id}-mask-01`} maskUnits="userSpaceOnUse" x="17" y="11" width="118" height="74" fill="black">
                        <rect fill="white" x="17" y="11" width="118" height="74" />
                        <path d="M18 18C18 14.6863 20.6863 12 24 12H128C131.314 12 134 14.6863 134 18V78C134 81.3137 131.314 84 128 84H24C20.6863 84 18 81.3137 18 78V18Z" />
                    </mask>
                    <path
                        d="M24 84H128C131.314 84 134 81.3137 134 78V18C134 14.6863 131.314 12 128 12H24C20.6863 12 18 14.6863 18 18V78C18 81.3137 20.6863 84 24 84Z"
                        mask={`url(#${id}-mask-01)`}
                        className="stroke-border-secondary"
                    />
                    <path
                        d="M28 28C28 26.8954 28.8954 26 30 26H46C47.1046 26 48 26.8954 48 28V39C48 40.1046 47.1046 41 46 41H30C28.8954 41 28 40.1046 28 39V28Z"
                        className="fill-utility-neutral-200"
                    />
                    <rect x="107.333" y="24" width="16.67" height="16.67" rx="8.335" className="fill-utility-neutral-300" />
                    <rect x="97.3335" y="24" width="16.67" height="16.67" rx="8.335" className="fill-utility-neutral-200" />
                    <path
                        d="M28 73.6667C28 72.7462 28.7462 72 29.6667 72H46.3333C47.2538 72 48 72.7462 48 73.6667C48 74.5871 47.2538 75.3333 46.3333 75.3333H29.6667C28.7462 75.3333 28 74.5871 28 73.6667Z"
                        className="fill-utility-neutral-300"
                    />
                    <path
                        d="M53 73.6667C53 72.7462 53.7462 72 54.6667 72H71.3333C72.2538 72 73 72.7462 73 73.6667C73 74.5871 72.2538 75.3333 71.3333 75.3333H54.6667C53.7462 75.3333 53 74.5871 53 73.6667Z"
                        className="fill-utility-neutral-300"
                    />
                    <path
                        d="M79 73.6667C79 72.7462 79.7462 72 80.6667 72H97.3333C98.2538 72 99 72.7462 99 73.6667C99 74.5871 98.2538 75.3333 97.3333 75.3333H80.6667C79.7462 75.3333 79 74.5871 79 73.6667Z"
                        className="fill-utility-neutral-300"
                    />
                    <path
                        d="M104 73.6667C104 72.7462 104.746 72 105.667 72H122.333C123.254 72 124 72.7462 124 73.6667C124 74.5871 123.254 75.3333 122.333 75.3333H105.667C104.746 75.3333 104 74.5871 104 73.6667Z"
                        className="fill-utility-neutral-300"
                    />
                </g>
                <circle cx="21" cy="5" r="5" className="fill-utility-neutral-100" />
                <circle cx="18" cy="103" r="7" className="fill-utility-neutral-100" />
                <circle cx="145" cy="35" r="7" className="fill-utility-neutral-100" />
                <circle cx="134" cy="8" r="4" className="fill-utility-neutral-100" />

                <defs>
                    <IllustrationShadow id={`${id}-shadow-01`} x={0.8333} y={11.5} width={150.333} height={106.333} layers={shadows.sm} />
                    <linearGradient id={`${id}-gradient-01`} x1="22.0397" y1="83.1477" x2="19.9663" y2="17.2494" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                </defs>
            </>
        ),
    },
    md: {
        className: "h-33 w-43",
        viewBox: "0 0 172 132",
        badgeClassName: "bottom-0",
        draw: (id: string) => (
            <>
                <circle cx="86" cy="64" r="64" className="fill-utility-neutral-100" />
                <circle cx="20" cy="6" r="6" className="fill-utility-neutral-100" />
                <circle cx="17" cy="112" r="8" className="fill-utility-neutral-100" />
                <circle cx="160" cy="36" r="8" className="fill-utility-neutral-100" />
                <circle cx="149" cy="9" r="5" className="fill-utility-neutral-100" />
                <g filter={`url(#${id}-shadow-01)`}>
                    <use href={`#${id}-shape-01`} fill={`url(#${id}-gradient-01)`} />
                    <mask id={`${id}-mask-01`} maskUnits="userSpaceOnUse" x="16" y="15" width="140" height="88" fill="black">
                        <rect fill="white" x="16" y="15" width="140" height="88" />
                        <use href={`#${id}-shape-01`} />
                    </mask>
                    <path
                        d="M23 102H149C152.314 102 155 99.3137 155 96V22C155 18.6863 152.314 16 149 16H23C19.6863 16 17 18.6863 17 22V96C17 99.3137 19.6863 102 23 102Z"
                        mask={`url(#${id}-mask-01)`}
                        className="stroke-border-secondary"
                    />
                    <path
                        d="M29 38C29 36.8954 29.8954 36 31 36H51C52.1046 36 53 36.8954 53 38V52C53 53.1046 52.1046 54 51 54H31C29.8954 54 29 53.1046 29 52V38Z"
                        className="fill-utility-neutral-200"
                    />
                    <rect x="123" y="32" width="20" height="20" rx="10" className="fill-utility-neutral-300" />
                    <rect x="111" y="32" width="20" height="20" rx="10" className="fill-utility-neutral-200" />
                    <path
                        d="M29 89C29 87.8954 29.8954 87 31 87H51C52.1046 87 53 87.8954 53 89C53 90.1046 52.1046 91 51 91H31C29.8954 91 29 90.1046 29 89Z"
                        className="fill-utility-neutral-300"
                    />
                    <path
                        d="M59 89C59 87.8954 59.8954 87 61 87H81C82.1046 87 83 87.8954 83 89C83 90.1046 82.1046 91 81 91H61C59.8954 91 59 90.1046 59 89Z"
                        className="fill-utility-neutral-300"
                    />
                    <path
                        d="M89 89C89 87.8954 89.8954 87 91 87H111C112.105 87 113 87.8954 113 89C113 90.1046 112.105 91 111 91H91C89.8954 91 89 90.1046 89 89Z"
                        className="fill-utility-neutral-300"
                    />
                    <path
                        d="M119 89C119 87.8954 119.895 87 121 87H141C142.105 87 143 87.8954 143 89C143 90.1046 142.105 91 141 91H121C119.895 91 119 90.1046 119 89Z"
                        className="fill-utility-neutral-300"
                    />
                </g>

                <defs>
                    <IllustrationShadow id={`${id}-shadow-01`} x={-3.5} y={15.5} width={179} height={127} layers={shadows.xl} />
                    <linearGradient id={`${id}-gradient-01`} x1="21.8058" y1="100.982" x2="19.3193" y2="22.2707" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-50" />
                    </linearGradient>
                    <path
                        id={`${id}-shape-01`}
                        d="M17 22C17 18.6863 19.6863 16 23 16H149C152.314 16 155 18.6863 155 22V96C155 99.3137 152.314 102 149 102H23C19.6863 102 17 99.3137 17 96V22Z"
                    />
                </defs>
            </>
        ),
    },
};

export const CreditCardIllustration = (props: IllustrationProps) => <IllustrationFrame {...props} icon={AlertCircle} artwork={artwork} />;
