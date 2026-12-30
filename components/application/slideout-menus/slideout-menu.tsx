"use client";

import type { ComponentPropsWithRef, KeyboardEvent } from "react";
import type {
    HeadingProps as AriaHeadingProps,
    SheetContentProps as AriaSheetContentProps,
    SheetOverlayProps as AriaSheetOverlayProps,
    SheetRenderProps as AriaSheetRenderProps,
} from "react-aria-components";
import {
    Heading as AriaHeading,
    Sheet as AriaSheet,
    SheetBackdrop as AriaSheetBackdrop,
    SheetContent as AriaSheetContent,
    SheetOverlay as AriaSheetOverlay,
    SheetTrigger as AriaSheetTrigger,
} from "react-aria-components";
import { CloseButton } from "@/components/base/buttons/close-button";
import { cx } from "@/utils/cx";
import { IN_HOST_LAYER, useFocusedHostLayer, useForeignOverlaysOnTop, withHostLayerOffset } from "@/utils/overlay-host";

/** The fade of the backdrop, which React Aria plays in step with the menu as it slides in, out and is swiped. */
const BACKDROP_ANIMATION = "slideout-menu-backdrop";
const backdropKeyframes = (
    <style href={BACKDROP_ANIMATION} precedence="default">{`@keyframes ${BACKDROP_ANIMATION} { from { opacity: 0; } to { opacity: 1; } }`}</style>
);

interface SlideoutMenuProps
    extends
        Omit<AriaSheetOverlayProps, "children" | "className" | "style" | "position" | "swipeDirection" | "snapPoints" | "preventDismissal">,
        Pick<AriaSheetContentProps, "aria-label" | "aria-labelledby"> {
    /** The content of the menu. Can be a render prop that receives a `close` function. */
    children: AriaSheetContentProps["children"];
    /** Whether the menu closes when the user swipes it away or presses outside of it. Escape closes the menu either way. */
    isDismissable?: boolean;
    /** The class name applied to the sliding panel. */
    className?: string;
    /** The class name applied to the inner dialog, which holds the parts of the menu. */
    dialogClassName?: string;
}

/**
 * A panel that slides in from the end of the screen, built on React Aria's `Sheet`. On touch screens it is swiped back out to
 * close, with the browser's own scrolling.
 */
const Menu = ({
    children,
    className,
    dialogClassName,
    isDismissable,
    render,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    ...props
}: SlideoutMenuProps) => {
    // Inside another library's modal layer (e.g. a shadcn/ui Sheet), render into it.
    const host = useFocusedHostLayer();
    // Keeps menus and popovers of other libraries opened from inside the slideout usable.
    useForeignOverlaysOnTop();

    // `preventDismissal` turns off Escape along with swiping and presses outside, so a menu that isn't dismissable handles it here.
    const onKeyDown = (event: KeyboardEvent<HTMLElement>, state: AriaSheetRenderProps["state"]) => {
        if (isDismissable || event.key !== "Escape" || event.nativeEvent.isComposing) return;
        // React also passes on the keys pressed in overlays opened from the menu, which close themselves.
        if (!event.currentTarget.contains(event.target as Element)) return;

        event.stopPropagation();
        event.preventDefault();
        state.close();
    };

    return (
        <AriaSheetOverlay
            {...props}
            render={(domProps, renderProps) => {
                const overlayProps = { ...domProps, onKeyDown: (event: KeyboardEvent<HTMLElement>) => onKeyDown(event, renderProps.state) };

                return render ? render(overlayProps, renderProps) : <div {...overlayProps} />;
            }}
            position="end"
            preventDismissal={!isDismissable}
            {...(host && !props.UNSTABLE_portalContainer
                ? { UNSTABLE_portalContainer: host, style: withHostLayerOffset(host, undefined), [IN_HOST_LAYER]: "" }
                : {})}
            className="z-50 outline-hidden"
        >
            {backdropKeyframes}
            <AriaSheetBackdrop swipeAnimation={BACKDROP_ANIMATION} className="bg-primary-solid/70 backdrop-blur-sm" />
            <AriaSheet
                overscrollPadding
                className={cx(
                    // Content-box sizing keeps the width clear of the padding that continues the menu past the edge of the screen.
                    "box-content h-full w-[calc(100%-1.5rem)] max-w-100 bg-primary shadow-xl ring-1 ring-secondary outline-hidden md:w-[calc(100%-2.5rem)]",
                    className,
                )}
            >
                <AriaSheetContent
                    aria-label={ariaLabel}
                    aria-labelledby={ariaLabelledBy}
                    className={cx("relative flex size-full flex-col items-start overflow-y-auto outline-hidden", dialogClassName)}
                >
                    {children}
                </AriaSheetContent>
            </AriaSheet>
        </AriaSheetOverlay>
    );
};
Menu.displayName = "SlideoutMenu";

const Content = ({ role = "main", ...props }: ComponentPropsWithRef<"div">) => {
    return <div role={role} {...props} className={cx("flex size-full flex-col gap-6 overflow-y-auto overscroll-auto px-4 pb-6 md:px-6", props.className)} />;
};
Content.displayName = "SlideoutContent";

interface SlideoutHeaderProps extends ComponentPropsWithRef<"header"> {
    /** Handler called when the close button in the top right corner is pressed. */
    onClose?: () => void;
    /**
     * The size of the close button in the top right corner.
     * @default "sm"
     */
    closeButtonSize?: "sm" | "md";
}

const Header = ({ className, children, onClose, closeButtonSize = "sm", ...props }: SlideoutHeaderProps) => {
    return (
        <header {...props} className={cx("relative z-1 w-full px-4 pt-5 pb-6 md:px-6 md:pt-6", className)}>
            {children}
            <CloseButton size={closeButtonSize} className="absolute top-3 right-3 shrink-0" onClick={onClose} />
        </header>
    );
};
Header.displayName = "SlideoutHeader";

/** The title of the menu, which also names the dialog for assistive technology. */
const Title = ({ level = 1, ...props }: AriaHeadingProps) => {
    return <AriaHeading slot="title" level={level} {...props} className={cx("text-md font-semibold text-primary md:text-lg", props.className)} />;
};
Title.displayName = "SlideoutTitle";

const Footer = (props: ComponentPropsWithRef<"footer">) => {
    // The top border sits outside the footer, so it is drawn over the content that scrolls under it.
    return (
        <footer {...props} className={cx("relative z-1 w-full bg-primary p-4 shadow-[0px_-1px_0px_0px] shadow-border-secondary md:px-6", props.className)} />
    );
};
Footer.displayName = "SlideoutFooter";

const SlideoutMenu = Menu as typeof Menu & {
    Trigger: typeof AriaSheetTrigger;
    Content: typeof Content;
    Header: typeof Header;
    Title: typeof Title;
    Footer: typeof Footer;
};
SlideoutMenu.displayName = "SlideoutMenu";

SlideoutMenu.Trigger = AriaSheetTrigger;
SlideoutMenu.Content = Content;
SlideoutMenu.Header = Header;
SlideoutMenu.Title = Title;
SlideoutMenu.Footer = Footer;

export { SlideoutMenu };
