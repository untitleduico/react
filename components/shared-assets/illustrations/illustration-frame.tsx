import type { ComponentPropsWithRef, FC, ReactNode } from "react";
import { Fragment, useId } from "react";
import { cx } from "@/utils/cx";

export interface IllustrationProps extends ComponentPropsWithRef<"div"> {
    /**
     * The size of the illustration.
     * @default "md"
     */
    size?: "sm" | "md";
    /** Classes applied to the badge that holds `children`, the icon floating over the illustration. */
    childrenClassName?: string;
}

interface ShadowLayer {
    /** How far the shape is shrunk before it casts this layer, the inverse of the spread. */
    erode: number;
    offsetY: number;
    /** The standard deviation of the blur, half of the blur radius. */
    blur: number;
    opacity: number;
    /**
     * The red, green and blue of the shadow color, from 0 to 1.
     * @default [0, 0, 0]
     */
    color?: [number, number, number];
}

export const shadows = {
    /** The `shadow-xl` effect. */
    xl: [
        { erode: 1.5, offsetY: 3, blur: 1.5, opacity: 0.04 },
        { erode: 4, offsetY: 8, blur: 4, opacity: 0.03 },
        { erode: 4, offsetY: 20, blur: 12, opacity: 0.08 },
    ],
    /** The shadow of the sm calendar, chart, credit card, image, messages and stacked cards illustrations, in #101828. */
    sm: [
        { erode: 3.33333, offsetY: 6.66667, blur: 3.33333, opacity: 0.04, color: [0.0627451, 0.0941176, 0.156863] },
        { erode: 3.33333, offsetY: 16.6667, blur: 10, opacity: 0.1, color: [0.0627451, 0.0941176, 0.156863] },
    ],
} satisfies Record<string, ShadowLayer[]>;

/** Scales a shadow with the shape that casts it. */
export const scaleShadow = (layers: ShadowLayer[], scale: number): ShadowLayer[] =>
    layers.map((layer) => ({ ...layer, erode: layer.erode * scale, offsetY: layer.offsetY * scale, blur: layer.blur * scale }));

interface IllustrationShadowProps {
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
    layers: ShadowLayer[];
}

/** A drop shadow filter with a spread, which CSS `drop-shadow()` can't draw. */
export const IllustrationShadow = ({ id, x, y, width, height, layers }: IllustrationShadowProps) => (
    <filter id={id} x={x} y={y} width={width} height={height} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        {layers.map(({ erode, offsetY, blur, opacity, color: [red, green, blue] = [0, 0, 0] }, index) => (
            <Fragment key={index}>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feMorphology radius={erode} operator="erode" in="SourceAlpha" result={`effect${index + 1}`} />
                <feOffset dy={offsetY} />
                <feGaussianBlur stdDeviation={blur} />
                <feColorMatrix type="matrix" values={`0 0 0 0 ${red} 0 0 0 0 ${green} 0 0 0 0 ${blue} 0 0 0 ${opacity} 0`} />
                <feBlend mode="normal" in2={index === 0 ? "BackgroundImageFix" : `effect${index}`} result={`effect${index + 1}`} />
            </Fragment>
        ))}
        <feBlend mode="normal" in="SourceGraphic" in2={`effect${layers.length}`} result="shape" />
    </filter>
);

interface IllustrationArtwork {
    /** The width and height of the illustration. */
    className: string;
    viewBox: string;
    /** Places the icon badge above the bottom edge. */
    badgeClassName: string;
    /** Draws the artwork. Every SVG id in it starts with `id`, which is unique to the instance. */
    draw: (id: string) => ReactNode;
}

interface IllustrationFrameProps extends IllustrationProps {
    /** The icon shown in the badge when no `children` are passed. */
    icon: FC<{ className?: string }>;
    /** The drawing of each size. */
    artwork: Record<"sm" | "md", IllustrationArtwork>;
}

/** Draws an illustration with the icon badge that floats over it. */
export const IllustrationFrame = ({
    size = "md",
    icon: Icon,
    artwork,
    className,
    childrenClassName,
    children = <Icon className={size === "sm" ? "size-5" : "size-6"} />,
    ...props
}: IllustrationFrameProps) => {
    const id = useId();
    const { className: sizeClassName, viewBox, badgeClassName, draw } = artwork[size];

    return (
        <div {...props} className={cx("relative", sizeClassName, className)}>
            <svg viewBox={viewBox} fill="none" className="size-full overflow-visible">
                {draw(id)}
            </svg>

            {children && (
                <span
                    className={cx(
                        "absolute left-1/2 z-10 flex -translate-x-1/2 items-center justify-center rounded-full bg-alpha-black/20 text-fg-white backdrop-blur-xs",
                        size === "sm" ? "size-10" : "size-12",
                        badgeClassName,
                        childrenClassName,
                    )}
                >
                    {children}
                </span>
            )}
        </div>
    );
};
