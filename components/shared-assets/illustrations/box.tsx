import { UploadCloud02 } from "@untitledui/icons";
import type { IllustrationProps } from "./illustration-frame";
import { IllustrationFrame, IllustrationShadow, scaleShadow, shadows } from "./illustration-frame";

const artwork = {
    sm: {
        className: "h-27.75 w-38",
        viewBox: "0 0 152 111",
        badgeClassName: "bottom-2",
        draw: (id: string) => (
            <>
                <circle cx="76" cy="59" r="52" className="fill-utility-neutral-100" />
                <circle cx="21" cy="26" r="5" className="fill-utility-neutral-100" />
                <circle cx="18" cy="104" r="7" className="fill-utility-neutral-100" />
                <circle cx="145" cy="42" r="7" className="fill-utility-neutral-100" />
                <circle cx="134" cy="15" r="4" className="fill-utility-neutral-100" />
                <g filter={`url(#${id}-shadow-01)`}>
                    <path d="M76 91.1898L118 72.5312V19.375L76.3298 1L34 19.375V72.5312L76 91.1898Z" className="fill-utility-neutral-50" />
                    <mask id={`${id}-mask-01`} maskUnits="userSpaceOnUse" x="33" y="-1" width="86" height="94" fill="black">
                        <rect fill="white" x="33" y="-1" width="86" height="94" />
                        <path d="M76 91.1898L118 72.5312V19.375L76.3298 1L34 19.375V72.5312L76 91.1898Z" />
                    </mask>
                    <path
                        d="M118 72.5312L76 91.1898L34 72.5312V19.375L76.3298 1L118 19.375V72.5312Z"
                        strokeWidth="2"
                        mask={`url(#${id}-mask-01)`}
                        className="stroke-border-secondary"
                    />
                    <path d="M76 37.0629V91.2344L34 72.5312V19.375L76 37.0629Z" className="fill-utility-neutral-200" />
                    <path d="M76 37.0937V91.2344L118 72.5312V19.375L76 37.0937Z" fill={`url(#${id}-gradient-01)`} />
                    <path d="M76 37.0937L118 19.375L76.3298 1L34 19.375L76 37.0937Z" className="fill-utility-neutral-50" />
                    <path
                        d="M50.0781 12.3943L91.6722 30.4986L92.0523 43.7698L103.759 38.9395L103.405 25.5846L60.4847 7.8819L50.0781 12.3943Z"
                        className="fill-utility-neutral-200"
                    />
                </g>

                <defs>
                    <IllustrationShadow
                        id={`${id}-shadow-01`}
                        x={19.875}
                        y={-0.0915}
                        width={112.25}
                        height={118.625}
                        layers={scaleShadow(shadows.xl, 0.65625)}
                    />
                    <linearGradient id={`${id}-gradient-01`} x1="97" y1="19.375" x2="128.011" y2="73.9366" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-200" />
                    </linearGradient>
                </defs>
            </>
        ),
    },
    md: {
        className: "h-34.5 w-43",
        viewBox: "0 0 172 138",
        badgeClassName: "bottom-2",
        draw: (id: string) => (
            <>
                <circle cx="86" cy="74" r="64" className="fill-utility-neutral-100" />
                <circle cx="20" cy="29" r="6" className="fill-utility-neutral-100" />
                <circle cx="17" cy="121" r="8" className="fill-utility-neutral-100" />
                <circle cx="160" cy="45" r="8" className="fill-utility-neutral-100" />
                <circle cx="149" cy="18" r="5" className="fill-utility-neutral-100" />
                <g filter={`url(#${id}-shadow-01)`}>
                    <path d="M86 112.6635L138 89.5625V23.75L86.4084 1L34 23.75V89.5625L86 112.6635Z" className="fill-utility-neutral-50" />
                    <mask id={`${id}-mask-01`} maskUnits="userSpaceOnUse" x="33" y="-1" width="106" height="115" fill="black">
                        <rect fill="white" x="33" y="-1" width="106" height="115" />
                        <path d="M86 112.6635L138 89.5625V23.75L86.4084 1L34 23.75V89.5625L86 112.6635Z" />
                    </mask>
                    <path
                        d="M138 89.5625L86 112.6635L34 89.5625V23.75L86.4084 1L138 23.75V89.5625Z"
                        strokeWidth="2"
                        mask={`url(#${id}-mask-01)`}
                        className="stroke-border-secondary"
                    />
                    <path d="M86 45.6493V112.7185L34 89.5625V23.75L86 45.6493Z" className="fill-utility-neutral-200" />
                    <path d="M86.001 45.6875V112.7185L138 89.5625V23.75L86.001 45.6875Z" fill={`url(#${id}-gradient-01)`} />
                    <path d="M86 45.6875L138 23.75L86.4084 1L34 23.75L86 45.6875Z" className="fill-utility-neutral-50" />
                    <path
                        d="M53.9062 15.1072L105.404 37.5221L105.874 53.953L120.368 47.9727L119.93 31.438L66.7906 9.5205L53.9062 15.1072Z"
                        className="fill-utility-neutral-200"
                    />
                </g>

                <defs>
                    <IllustrationShadow id={`${id}-shadow-01`} x={16.75} y={-0.0915} width={138.5} height={146.349} layers={scaleShadow(shadows.xl, 0.8125)} />
                    <linearGradient id={`${id}-gradient-01`} x1="112" y1="23.75" x2="150.395" y2="91.3024" gradientUnits="userSpaceOnUse">
                        <stop stopColor="currentColor" className="text-utility-neutral-100" />
                        <stop offset="1" stopColor="currentColor" className="text-utility-neutral-200" />
                    </linearGradient>
                </defs>
            </>
        ),
    },
};

export const BoxIllustration = (props: IllustrationProps) => <IllustrationFrame {...props} icon={UploadCloud02} artwork={artwork} />;
