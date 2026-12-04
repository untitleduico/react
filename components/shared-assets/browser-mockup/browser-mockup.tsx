import type { FC, HTMLAttributes, ReactNode } from "react";
import { ArrowLeft, ArrowRight, Link03, Plus, RefreshCw01, Share01 } from "@untitledui/icons";
import { Avatar } from "@/components/base/avatar/avatar";
import { cx } from "@/utils/cx";

export type BrowserMockupType = "default" | "slim";

const DEFAULT_URL = "untitledui.com";
const DEFAULT_AVATAR_URL = "https://www.untitledui.com/images/avatars/olivia-rhye";

/** The close, minimize and zoom dots of a window, in that order. The colors are the ones macOS uses. */
const windowControls = ["bg-[#ff736a]", "bg-[#febc2e]", "bg-[#19c332]"];

const WindowControls = ({ type }: { type: BrowserMockupType }) => (
    <div className="flex shrink-0 gap-2">
        {windowControls.map((color) => (
            <span
                key={color}
                className={cx(
                    "size-3 rounded-full ring-[0.5px] ring-inset",
                    type === "default" ? [color, "ring-black/10"] : "bg-utility-neutral-200 ring-utility-neutral-300 dark:ring-utility-neutral-400",
                )}
            />
        ))}
    </div>
);

/** A button of the menu bar. It is part of the picture, so it isn't a real button. */
const MenuBarButton = ({ icon: Icon, isDisabled }: { icon: FC<{ className?: string }>; isDisabled?: boolean }) => (
    <span className={cx("flex size-7 shrink-0 items-center justify-center rounded-md text-fg-quaternary", isDisabled && "opacity-50")}>
        <Icon className="size-4 stroke-[2.25px]" />
    </span>
);

export interface BrowserMenuBarProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    /**
     * The style of the menu bar. `default` has colored window controls, navigation buttons, an address field and an avatar.
     * `slim` is lower, with gray window controls and the address as plain text.
     * @default "default"
     */
    type?: BrowserMockupType;
    /**
     * The address shown in the menu bar.
     * @default "untitledui.com"
     */
    url?: string;
    /** The image of the avatar in the `default` menu bar. */
    avatarUrl?: string;
}

/**
 * The menu bar of a browser window. It is a picture of a menu bar: nothing in it can be clicked, and assistive technology skips it.
 * The navigation, share and new tab buttons of the `default` type show once the bar is at least 576px wide.
 */
export const BrowserMenuBar = ({ type = "default", url = DEFAULT_URL, avatarUrl = DEFAULT_AVATAR_URL, className, ...props }: BrowserMenuBarProps) => {
    // The line under the bar is drawn inside its height, so it doesn't push the content off center.
    const bar = "@container flex shrink-0 items-center gap-3 shadow-[inset_0_-1px_0_0_var(--color-border-secondary)] dark:bg-tertiary";
    const column = "flex min-w-0 flex-1 items-center gap-3";

    if (type === "slim") {
        return (
            <div {...props} aria-hidden="true" className={cx(bar, "h-8 bg-secondary pr-2 pl-3", className)}>
                <div className={column}>
                    <WindowControls type={type} />
                </div>

                <span className="max-w-70 min-w-0 flex-1 truncate text-center text-xs leading-4 font-medium tracking-[-0.01em] text-tertiary">{url}</span>

                <div className={cx(column, "justify-end")}>
                    <div className="flex gap-0.5">
                        <MenuBarButton icon={Share01} />
                        <MenuBarButton icon={Plus} />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div {...props} aria-hidden="true" className={cx(bar, "h-9 bg-primary px-3", className)}>
            <div className={column}>
                <WindowControls type={type} />

                <div className="hidden gap-0.5 @xl:flex">
                    <MenuBarButton icon={ArrowLeft} />
                    <MenuBarButton icon={ArrowRight} isDisabled />
                    <MenuBarButton icon={RefreshCw01} />
                </div>
            </div>

            <div className="flex h-6 max-w-70 min-w-50 flex-1 items-center justify-center gap-1.5 rounded-md bg-primary px-2 ring-1 ring-secondary ring-inset dark:bg-tertiary dark:ring-primary">
                <Link03 className="size-3 shrink-0 stroke-[2.66px] text-fg-quaternary" />
                <span className="truncate text-xs leading-4 font-medium tracking-[-0.01em] text-primary dark:text-secondary">{url}</span>
            </div>

            <div className={cx(column, "justify-end")}>
                <div className="hidden gap-0.5 @xl:flex">
                    <MenuBarButton icon={Share01} />
                    <MenuBarButton icon={Plus} />
                </div>

                <Avatar size="xs" rounded={false} src={avatarUrl} alt="" className="size-5" />
            </div>
        </div>
    );
};

export interface BrowserMockupProps extends HTMLAttributes<HTMLDivElement>, Pick<BrowserMenuBarProps, "type" | "url" | "avatarUrl"> {
    /** The page shown in the browser window: an image, a screenshot or live content. The window takes its size from it. */
    children?: ReactNode;
}

/**
 * A browser window to present a page or a screenshot in. It takes the width of its container, and its height from the content.
 */
export const BrowserMockup = ({ type, url, avatarUrl, children, className, ...props }: BrowserMockupProps) => (
    <div
        {...props}
        className={cx(
            "relative flex flex-col overflow-hidden rounded-xl bg-primary_alt",
            // The hairline around the window. The shadows are cast from its outer edge, so they spread by its width.
            "shadow-[0_14px_30px_0.5px_rgb(0_0_0/0.08),0_56px_56px_0.5px_rgb(0_0_0/0.07),0_120px_72px_0.5px_rgb(0_0_0/0.04),0_220px_88px_0.5px_rgb(0_0_0/0.01)] ring-[0.5px] ring-black/25",
            "dark:shadow-[0_14px_30px_rgb(0_0_0/0.08),0_56px_56px_rgb(0_0_0/0.07),0_120px_72px_rgb(0_0_0/0.04),0_220px_88px_rgb(0_0_0/0.01)] dark:ring-0",
            // The light on the edge of the window. It lies over the content.
            "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_1px_0.5px_rgb(255_255_255/0.6)]",
            "dark:after:shadow-[inset_0_0_0_0.5px_rgb(0_0_0),inset_0_0_0_1.5px_rgb(255_255_255/0.16),inset_0_1px_0.5px_rgb(255_255_255/0.3)]",
            className,
        )}
    >
        <BrowserMenuBar type={type} url={url} avatarUrl={avatarUrl} />
        {children}
    </div>
);
