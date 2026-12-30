"use client";

import type { ComponentProps, ComponentPropsWithRef, ReactNode } from "react";
import { createContext, useContext } from "react";
import { FileIcon } from "@untitledui/file-icons";
import { SearchLg } from "@untitledui/icons";
import { FeaturedIcon as FeaturedIconbase } from "@/components/foundations/featured-icon/featured-icon";
import type { BackgroundPatternProps } from "@/components/shared-assets/background-patterns";
import { BackgroundPattern } from "@/components/shared-assets/background-patterns";
import { Illustration as Illustrations } from "@/components/shared-assets/illustrations";
import { cx } from "@/utils/cx";

interface RootContextProps {
    /**
     * Scales the empty state: the heading type, the illustration, the avatar decorations and the spacing between the sections. Read by the sub-components through context.
     * @default "md"
     */
    size?: "sm" | "md";
}

const RootContext = createContext<RootContextProps>({ size: "md" });

interface RootProps extends ComponentPropsWithRef<"div">, RootContextProps {}

const Root = ({ size = "md", ...props }: RootProps) => {
    return (
        <RootContext.Provider value={{ size }}>
            <div {...props} className={cx("mx-auto flex w-full max-w-lg flex-col items-center justify-center", props.className)} />
        </RootContext.Provider>
    );
};

const FeaturedIcon = ({ color = "gray", theme = "modern", icon = SearchLg, size = "md", ...props }: ComponentPropsWithRef<typeof FeaturedIconbase>) => {
    return <FeaturedIconbase {...props} {...{ color, theme, icon, size }} />;
};

const Illustration = ({ type = "cloud", size, ...props }: ComponentPropsWithRef<typeof Illustrations>) => {
    const { size: rootSize } = useContext(RootContext);

    return <Illustrations role="img" {...props} type={type} size={size ?? rootSize} className={cx("z-10", props.className)} />;
};

interface FileTypeIconProps extends ComponentPropsWithRef<"div"> {
    /** Which file type the icon depicts, forwarded to `FileIcon` from `@untitledui/file-icons`. */
    type?: ComponentProps<typeof FileIcon>["type"];
    /** Drawing style of the file icon, forwarded to `FileIcon` as its `variant`. */
    theme?: ComponentProps<typeof FileIcon>["variant"];
}

const FileTypeIcon = ({ type = "folder", theme = "solid", ...props }: FileTypeIconProps) => {
    return (
        <div {...props} className={cx("relative z-10 flex rounded-full bg-linear-to-b from-neutral-50 to-neutral-200 p-8", props.className)}>
            {/* The two layers of `shadow-sm` as drop shadows, so they follow the icon's shape. A drop shadow's blur is a standard deviation: half of the box shadow's blur. */}
            <FileIcon type={type} variant={theme} className="size-10 [filter:drop-shadow(0_1px_1.5px_rgb(0_0_0/0.1))_drop-shadow(0_1px_1px_rgb(0_0_0/0.1))]" />
        </div>
    );
};

interface HeaderProps extends ComponentPropsWithRef<"div"> {
    /** Decorative background pattern drawn behind the header's icon or illustration and centered on it. Pass `"none"` to render the header without a pattern. */
    pattern?: "none" | BackgroundPatternProps["pattern"];
    /** How far the decorative background pattern extends behind the header content. */
    patternSize?: "sm" | "md" | "lg";
}

const Header = ({ pattern = "circle", patternSize = "md", ...props }: HeaderProps) => {
    const { size } = useContext(RootContext);

    return (
        <header {...props} className={cx("relative mb-4", size === "md" && "mb-5", props.className)}>
            {pattern !== "none" && (
                <BackgroundPattern size={patternSize} pattern={pattern} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            )}
            {props.children}
        </header>
    );
};

const Content = (props: ComponentPropsWithRef<"div">) => {
    const { size } = useContext(RootContext);

    return (
        <main
            {...props}
            className={cx(
                "z-10 mb-5 flex w-full max-w-88 flex-col items-center justify-center gap-0.5 last:mb-0",
                size === "md" && "mb-6 gap-1",
                props.className,
            )}
        />
    );
};

const Footer = (props: ComponentPropsWithRef<"div">) => {
    return <footer {...props} className={cx("z-10 flex gap-3", props.className)} />;
};

const Title = (props: ComponentPropsWithRef<"h1">) => {
    const { size } = useContext(RootContext);

    return <h1 {...props} className={cx("text-sm font-semibold text-primary", size === "md" && "text-md", props.className)} />;
};

const Description = (props: ComponentPropsWithRef<"p">) => {
    return <p {...props} className={cx("text-center text-sm text-tertiary", props.className)} />;
};

interface AvatarRadiusProps extends ComponentPropsWithRef<"div"> {
    /** Avatars scattered across the concentric rings behind the empty state. Each one takes the next predefined position, so at most nine are drawn and any extras are ignored. */
    avatars?: Array<{ src: string; alt?: string }>;
}

/**
 * Predefined avatar slots along the concentric rings.
 * Each slot defines the avatar's center as an offset in pixels from the center of the rings, and its size class.
 */
const avatarSlots = [
    { x: -39, y: -68, size: "size-8" },
    { x: 64, y: -44, size: "size-8" },
    { x: 141, y: -20, size: "size-7" },
    { x: -125, y: -68, size: "size-7" },
    { x: -124, y: 68, size: "size-7" },
    { x: 158, y: -76, size: "size-6" },
    { x: -175, y: 0, size: "size-6" },
    { x: 133, y: 53, size: "size-7" },
    { x: -72, y: 27, size: "size-8" },
] as const;

const RING_RADII = [48, 80, 112, 144, 176];

const AvatarRadius = ({ avatars = [], ...props }: AvatarRadiusProps) => {
    return (
        <div
            aria-hidden="true"
            {...props}
            className={cx("pointer-events-none absolute top-1/2 left-1/2 size-120 -translate-x-1/2 -translate-y-1/2", props.className)}
            style={{
                maskImage: "radial-gradient(circle 280px, black, transparent)",
                WebkitMaskImage: "radial-gradient(circle 280px, black, transparent)",
                ...props.style,
            }}
        >
            {RING_RADII.map((radius) => (
                <div
                    key={radius}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-secondary"
                    style={{ width: radius * 2, height: radius * 2 }}
                />
            ))}

            {avatars.slice(0, avatarSlots.length).map((avatar, i) => {
                const slot = avatarSlots.at(i);
                if (!slot) return null;

                return (
                    <div
                        key={i}
                        className={cx("absolute top-1/2 left-1/2 rounded-full bg-primary p-px shadow-xs ring-[0.5px] ring-secondary", slot.size)}
                        style={{ transform: `translate(calc(-50% + ${slot.x}px), calc(-50% + ${slot.y}px))` }}
                    >
                        <div className="relative size-full overflow-hidden rounded-full outline-[0.5px] -outline-offset-[0.5px] outline-black/16 before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-white/32 before:mask-[linear-gradient(to_bottom,black_0%,transparent_25%,transparent_75%,black_100%)]">
                            <img src={avatar.src} alt="" className="size-full object-cover" />
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

interface AvatarRowProps extends ComponentPropsWithRef<"div"> {
    /** Avatars fanned out either side of the children, growing towards the center. The first four fill the left group and the next four the right, and any extras are ignored. */
    avatars?: Array<{ src: string; alt?: string }>;
    /** Content placed between the two avatar groups, typically the empty state's featured icon or illustration. */
    children?: ReactNode;
}

/** Avatar sizes per root size — ordered smallest to largest (left edge → center). */
const rowStyles = {
    sm: ["size-6 rounded-lg", "size-7 rounded-[6.13px]", "size-8 rounded-lg", "size-9 rounded-[8.1px]"],
    md: ["size-7 rounded-[6.13px]", "size-8 rounded-lg", "size-9 rounded-[8.1px]", "size-10 rounded-[10px]"],
} as const;

const AvatarRow = ({ avatars = [], children, ...props }: AvatarRowProps) => {
    const { size: rootSize } = useContext(RootContext);
    const sizeKey = rootSize || "md";
    const sizes = rowStyles[sizeKey];
    const count = sizes.length;
    const leftAvatars = avatars.slice(0, count);
    const rightAvatars = avatars.slice(count, count * 2);

    const renderAvatar = (avatar: { src: string; alt?: string }, sizeClass: string | undefined, key: number) => (
        <div
            key={key}
            className={cx(
                "relative shrink-0 overflow-hidden outline-[0.5px] -outline-offset-[0.5px] outline-black/16 before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-white/32 before:mask-[linear-gradient(to_bottom,black_0%,transparent_25%,transparent_75%,black_100%)]",
                sizeClass,
            )}
        >
            <img src={avatar.src} alt={avatar.alt || ""} className="size-full object-cover" />
        </div>
    );

    return (
        <div
            aria-hidden="true"
            {...props}
            className={cx("-m-1 flex items-center justify-center gap-3 p-1", props.className)}
            style={{
                maskImage: "radial-gradient(circle 240px, black, transparent)",
                WebkitMaskImage: "radial-gradient(circle 240px, black, transparent)",
                ...props.style,
            }}
        >
            <div className="flex items-center gap-3">{leftAvatars.map((avatar, i) => renderAvatar(avatar, sizes[i], i))}</div>

            {children}

            <div className="flex items-center gap-3">{rightAvatars.map((avatar, i) => renderAvatar(avatar, sizes[count - 1 - i], i + count))}</div>
        </div>
    );
};

interface AvatarGridProps extends ComponentPropsWithRef<"div"> {
    /** Avatars split into two marquee rows that scroll in opposite directions behind the empty state. The first half of the list fills the top row and the rest the bottom row, each repeated to loop seamlessly. */
    avatars?: Array<{ src: string; alt?: string }>;
}

const gridStyles = {
    sm: { avatar: "size-8 ring-[0.5px]", gap: "gap-2 pl-2", rowGap: "gap-2" },
    md: { avatar: "size-10 ring-[0.75px]", gap: "gap-3 pl-3", rowGap: "gap-3" },
} as const;

const AvatarGrid = ({ avatars = [], ...props }: AvatarGridProps) => {
    const { size: rootSize } = useContext(RootContext);
    const sizeKey = rootSize || "md";
    const config = gridStyles[sizeKey];
    const mid = Math.floor(avatars.length / 2);
    const row1Base = avatars.slice(0, mid);
    const row2Base = avatars.slice(mid);

    const row1 = [...row1Base, ...row1Base, ...row1Base];
    const row2 = [...row2Base, ...row2Base, ...row2Base];

    const renderGridAvatar = (avatar: { src: string; alt?: string }, key: number) => (
        <div key={key} className={cx("shrink-0 rounded-lg bg-primary p-px shadow-xs ring-secondary", config.avatar)}>
            <div className="relative size-full overflow-hidden rounded-[7px] outline-[0.5px] -outline-offset-[0.5px] outline-black/16 before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-white/32 before:mask-[linear-gradient(to_bottom,black_0%,transparent_25%,transparent_75%,black_100%)]">
                <img src={avatar.src} alt={avatar.alt || ""} className="size-full object-cover" />
            </div>
        </div>
    );

    return (
        <div
            aria-hidden="true"
            {...props}
            className={cx("-m-1 flex max-w-lg flex-col items-center overflow-x-clip p-1", config.rowGap, props.className)}
            style={{
                maskImage: "radial-gradient(circle 240px, black, transparent)",
                WebkitMaskImage: "radial-gradient(circle 240px, black, transparent)",
                ...props.style,
            }}
        >
            <div className="flex">
                <div className={cx("flex w-auto max-w-none shrink-0 animate-marquee [animation-duration:240s] motion-reduce:animate-none", config.gap)}>
                    {row1.map((avatar, i) => renderGridAvatar(avatar, i))}
                </div>
                <div className={cx("flex w-auto max-w-none shrink-0 animate-marquee [animation-duration:240s] motion-reduce:animate-none", config.gap)}>
                    {row1.map((avatar, i) => renderGridAvatar(avatar, i))}
                </div>
            </div>
            <div className="flex">
                <div
                    className={cx(
                        "flex w-auto max-w-none shrink-0 animate-marquee [animation-delay:-120s] [animation-duration:240s] direction-reverse motion-reduce:-translate-x-1/2 motion-reduce:animate-none",
                        config.gap,
                    )}
                >
                    {row2.map((avatar, i) => renderGridAvatar(avatar, i + mid))}
                </div>
                <div
                    className={cx(
                        "flex w-auto max-w-none shrink-0 animate-marquee [animation-delay:-120s] [animation-duration:240s] direction-reverse motion-reduce:-translate-x-1/2 motion-reduce:animate-none",
                        config.gap,
                    )}
                >
                    {row2.map((avatar, i) => renderGridAvatar(avatar, i + mid))}
                </div>
            </div>
        </div>
    );
};

const EmptyState = Root as typeof Root & {
    Title: typeof Title;
    Header: typeof Header;
    Footer: typeof Footer;
    Content: typeof Content;
    Description: typeof Description;
    Illustration: typeof Illustration;
    FeaturedIcon: typeof FeaturedIcon;
    FileTypeIcon: typeof FileTypeIcon;
    AvatarRadius: typeof AvatarRadius;
    AvatarRow: typeof AvatarRow;
    AvatarGrid: typeof AvatarGrid;
};

EmptyState.Title = Title;
EmptyState.Header = Header;
EmptyState.Footer = Footer;
EmptyState.Content = Content;
EmptyState.Description = Description;
EmptyState.Illustration = Illustration;
EmptyState.FeaturedIcon = FeaturedIcon;
EmptyState.FileTypeIcon = FileTypeIcon;
EmptyState.AvatarRadius = AvatarRadius;
EmptyState.AvatarRow = AvatarRow;
EmptyState.AvatarGrid = AvatarGrid;

export { EmptyState };
