"use client";

import type { ComponentPropsWithRef, FC, ReactNode } from "react";
import { isValidElement, useCallback } from "react";
import { Check, ChevronRight } from "@untitledui/icons";
import type {
    HeadingProps as AriaHeadingProps,
    MenuItemProps as AriaMenuItemProps,
    MenuItemRenderProps as AriaMenuItemRenderProps,
    MenuProps as AriaMenuProps,
    SeparatorProps as AriaSeparatorProps,
    SheetContentProps as AriaSheetContentProps,
    SheetOverlayProps as AriaSheetOverlayProps,
} from "react-aria-components";
import {
    Heading as AriaHeading,
    Menu as AriaMenu,
    MenuItem as AriaMenuItem,
    MenuSection as AriaMenuSection,
    Separator as AriaSeparator,
    Sheet as AriaSheet,
    SheetBackdrop as AriaSheetBackdrop,
    SheetContent as AriaSheetContent,
    SheetOverlay as AriaSheetOverlay,
    SheetTrigger as AriaSheetTrigger,
} from "react-aria-components";
import { Avatar } from "@/components/base/avatar/avatar";
import { CloseButton } from "@/components/base/buttons/close-button";
import { CheckboxBase } from "@/components/base/checkbox/checkbox";
import { RadioButtonBase } from "@/components/base/radio-buttons/radio-buttons";
import { ToggleBase } from "@/components/base/toggle/toggle";
import { cx } from "@/utils/cx";
import { isReactComponent } from "@/utils/is-react-component";
import { IN_HOST_LAYER, useFocusedHostLayer, useForeignOverlaysOnTop, withHostLayerOffset } from "@/utils/overlay-host";

/**
 * The fade of the backdrop. React Aria plays it in step with the sheet: while it slides in and out, and while it is swiped.
 * React hoists the style into the head of the document once, however many sheets use it.
 */
const BACKDROP_ANIMATION = "bottom-sheet-backdrop";
const backdropKeyframes = (
    <style href={BACKDROP_ANIMATION} precedence="default">{`@keyframes ${BACKDROP_ANIMATION} { from { opacity: 0; } to { opacity: 1; } }`}</style>
);

/** Marks the scroll container while a mouse drags the sheet and while the sheet glides to its snap point. */
const DRAGGED = "data-dragged";

const INTERACTIVE =
    "a, button, input, select, textarea, label, [contenteditable], [role=button], [role=menuitem], [role=menuitemradio], [role=menuitemcheckbox], [role=option], [role=slider], [role=switch], [role=tab]";

/** Where the scroller rests at each of its snap points: closed, open, and the snap points of the sheet. */
const getSnapPositions = (scroller: HTMLElement) => {
    const contentTop = scroller.getBoundingClientRect().top - scroller.scrollTop;
    const max = scroller.scrollHeight - scroller.clientHeight;

    return [...scroller.children, ...scroller.querySelectorAll("[data-sheet-detent]")].flatMap((element) => {
        const style = getComputedStyle(element);
        const align = style.scrollSnapAlign.split(" ")[0];
        if (align === "none") return [];
        const rect = element.getBoundingClientRect();
        const position =
            align === "end"
                ? rect.bottom + parseFloat(style.scrollMarginBottom) - contentTop - scroller.clientHeight
                : rect.top - parseFloat(style.scrollMarginTop) - contentTop;
        return [Math.min(max, Math.max(0, position))];
    });
};

/**
 * React Aria moves the sheet by scrolling, which a mouse can only do with the wheel. This lets a mouse drag the sheet too:
 * it scrolls the sheet's scroll container with snapping paused, then glides to the nearest snap point, or to the next one
 * in the direction of a flick. Gliding to the closed position closes the sheet, as a swipe does.
 */
const useMouseDrag = () =>
    useCallback((sheet: HTMLElement | null) => {
        const scroller = sheet?.closest<HTMLElement>("[data-sheet-scroll]");
        if (!sheet || !scroller) return;

        let drag: AbortController | undefined;
        let isGliding = false;

        // The overlay turns snapping off while the attribute is set, so React Aria's own `scroll-snap-type` stays as it is.
        const pauseSnapping = () => scroller.setAttribute(DRAGGED, "");
        const resumeSnapping = () => {
            isGliding = false;
            scroller.removeEventListener("scrollend", resumeSnapping);
            scroller.removeAttribute(DRAGGED);
        };

        const endDrag = () => {
            drag?.abort();
            drag = undefined;
            document.documentElement.style.userSelect = "";
        };

        const onPointerDown = (event: PointerEvent) => {
            const target = event.target as Element;
            if (event.pointerType !== "mouse" || event.button !== 0 || target.closest(INTERACTIVE)) return;
            // Content that is scrolled down scrolls back up first, as it does with touch.
            for (let el: Element | null = target; el && el !== sheet; el = el.parentElement) if (el.scrollTop > 0) return;

            let isDragging = false;
            const startDrag = () => {
                isDragging = true;
                pauseSnapping();
                document.documentElement.style.userSelect = "none";
                document.getSelection()?.removeAllRanges();
            };

            // Pressing a sheet that is still gliding stops it where it is.
            if (isGliding) {
                isGliding = false;
                scroller.removeEventListener("scrollend", resumeSnapping);
                scroller.scrollTo({ top: scroller.scrollTop, behavior: "instant" });
                startDrag();
            }

            const startY = event.clientY;
            const startScroll = scroller.scrollTop;
            let last = { y: startY, time: event.timeStamp, velocity: 0 };

            const onPointerMove = (move: PointerEvent) => {
                if (!isDragging) {
                    if (Math.abs(move.clientY - startY) < 4) return;
                    startDrag();
                }
                const elapsed = move.timeStamp - last.time;
                if (elapsed > 0) last = { y: move.clientY, time: move.timeStamp, velocity: (move.clientY - last.y) / elapsed };
                scroller.scrollTop = startScroll - (move.clientY - startY);
            };

            const onPointerUp = (up: PointerEvent) => {
                endDrag();
                if (!isDragging) return;
                // A drag ends with a click on the element under the pointer, which shouldn't count as a press.
                const stopClick = (click: MouseEvent) => click.stopPropagation();
                window.addEventListener("click", stopClick, { capture: true, once: true });
                setTimeout(() => window.removeEventListener("click", stopClick, { capture: true }));

                const current = scroller.scrollTop;
                const positions = getSnapPositions(scroller);
                const velocity = up.timeStamp - last.time < 100 ? last.velocity : 0;
                // Moving down means scrolling back, towards the closed position at 0.
                const ahead = Math.abs(velocity) > 0.3 ? positions.filter((position) => (velocity > 0 ? position < current : position > current)) : [];
                const [target = current] = (ahead.length ? ahead : positions).sort((a, b) => Math.abs(a - current) - Math.abs(b - current));

                if (Math.abs(target - current) < 1) return resumeSnapping();
                isGliding = true;
                scroller.addEventListener("scrollend", resumeSnapping);
                scroller.scrollTo({ top: target, behavior: "smooth" });
            };

            drag?.abort();
            drag = new AbortController();
            const { signal } = drag;
            window.addEventListener("pointermove", onPointerMove, { signal });
            window.addEventListener("pointerup", onPointerUp, { signal });
            window.addEventListener("pointercancel", onPointerUp, { signal });
        };

        sheet.addEventListener("pointerdown", onPointerDown);
        return () => {
            sheet.removeEventListener("pointerdown", onPointerDown);
            if (drag) endDrag();
            resumeSnapping();
        };
    }, []);

interface BottomSheetProps
    extends
        Omit<AriaSheetOverlayProps, "children" | "className" | "style" | "position" | "swipeDirection" | "preventDismissal">,
        Pick<AriaSheetContentProps, "aria-label" | "aria-labelledby"> {
    /** The content of the sheet. Can be a render prop that receives a `close` function. */
    children: AriaSheetContentProps["children"];
    /**
     * Whether the sheet closes when the user swipes it down, presses outside of it or presses Escape.
     * @default true
     */
    isDismissable?: boolean;
    /** The class name applied to the sheet itself. */
    className?: string;
    /** The class name applied to the full-screen overlay that holds the backdrop and the sheet. */
    overlayClassName?: string;
    /** The class name applied to the inner dialog, which holds the parts of the sheet. */
    dialogClassName?: string;
}

/**
 * A sheet that slides up from the bottom of the screen, built on React Aria's `Sheet`. It is swiped down to close with the
 * browser's own scrolling, so it follows the finger and keeps its momentum. `snapPoints` makes it stop partly open.
 */
const Root = ({
    children,
    className,
    overlayClassName,
    dialogClassName,
    isDismissable = true,
    snapPoints,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    ...props
}: BottomSheetProps) => {
    // Inside another library's modal layer (e.g. a shadcn/ui Dialog), render into it.
    const host = useFocusedHostLayer();
    // Keeps menus and popovers of other libraries opened from inside the sheet usable.
    useForeignOverlaysOnTop();
    const mouseDragRef = useMouseDrag();

    return (
        <AriaSheetOverlay
            {...props}
            position="bottom"
            snapPoints={snapPoints}
            preventDismissal={!isDismissable}
            {...(host && !props.UNSTABLE_portalContainer
                ? { UNSTABLE_portalContainer: host, style: withHostLayerOffset(host, undefined), [IN_HOST_LAYER]: "" }
                : {})}
            className={cx("group/bottom-sheet z-50 outline-hidden **:data-dragged:snap-none!", overlayClassName)}
        >
            {backdropKeyframes}
            {/* With snap points the backdrop stays clear up to the last snap point and fades in from there to the fully open sheet. A sheet opened from another sheet doesn't dim the page twice. */}
            <AriaSheetBackdrop
                swipeAnimation={BACKDROP_ANIMATION}
                swipeAnimationRange={snapPoints ? { start: snapPoints.length - 1 } : undefined}
                className="bg-primary-solid/70 backdrop-blur-sm group-not-data-[stack-index=0]/bottom-sheet:bg-transparent group-not-data-[stack-index=0]/bottom-sheet:backdrop-blur-none"
            />
            {/* `overscrollPadding` continues the sheet below the screen, so it doesn't lift off the bottom edge when it is pulled up. */}
            <AriaSheet
                ref={mouseDragRef}
                overscrollPadding
                className={cx("w-full max-w-full overflow-clip rounded-t-3xl bg-primary shadow-xl ring-1 ring-secondary outline-hidden", className)}
            >
                <AriaSheetContent
                    aria-label={ariaLabel}
                    aria-labelledby={ariaLabelledBy}
                    className={cx(
                        // The bottom padding lifts the footer above the on-screen keyboard while it is open.
                        "flex max-h-[calc(var(--visual-viewport-height)-64px)] w-full flex-col pb-(--sheet-scroll-padding-y) outline-hidden",
                        dialogClassName,
                    )}
                >
                    {children}
                </AriaSheetContent>
            </AriaSheet>
        </AriaSheetOverlay>
    );
};
Root.displayName = "BottomSheet";

const Handle = ({ className, ...props }: ComponentPropsWithRef<"div">) => {
    return (
        <div aria-hidden="true" {...props} className={cx("flex h-3 w-full shrink-0 justify-center pt-2", className)}>
            <span className="h-1 w-12 rounded-full bg-alpha-black/20" />
        </div>
    );
};
Handle.displayName = "BottomSheetHandle";

interface BottomSheetHeaderProps extends ComponentPropsWithRef<"header"> {
    /**
     * How the content of the header is aligned.
     * @default "left"
     */
    align?: "left" | "center";
    /** Whether a divider separates the header from the content that scrolls under it. */
    showDivider?: boolean;
    /** Whether to leave out the close button in the top right corner. */
    hideCloseButton?: boolean;
}

const Header = ({ className, children, align = "left", showDivider, hideCloseButton, ...props }: BottomSheetHeaderProps) => {
    return (
        <header
            {...props}
            className={cx(
                // The bottom padding is a variable, so a `pb-*` class passed in still overrides it.
                "relative z-1 flex w-full shrink-0 flex-col gap-3 bg-primary px-4 pt-5 pb-(--bottom-sheet-header-pb) [--bottom-sheet-header-pb:--spacing(5)]",
                align === "center" && "items-center text-center",
                !showDivider && "has-[[data-bottom-sheet-description]]:[--bottom-sheet-header-pb:--spacing(6)]",
                // The divider sits outside the header, so it is drawn over the content that scrolls under it.
                showDivider && "shadow-[0px_1px_0px_0px] shadow-border-secondary",
                className,
            )}
        >
            {children}
            {!hideCloseButton && <CloseButton size="sm" className="absolute top-3 right-3 shrink-0" />}
        </header>
    );
};
Header.displayName = "BottomSheetHeader";

const Title = (props: AriaHeadingProps) => {
    return <AriaHeading slot="title" {...props} className={cx("text-md font-semibold text-primary", props.className)} />;
};
Title.displayName = "BottomSheetTitle";

const Description = (props: ComponentPropsWithRef<"p">) => {
    return <p data-bottom-sheet-description="" {...props} className={cx("text-sm text-tertiary", props.className)} />;
};
Description.displayName = "BottomSheetDescription";

const Content = (props: ComponentPropsWithRef<"div">) => {
    return (
        <div
            {...props}
            className={cx(
                // The content scrolls once the sheet is open all the way. Before that, and when it is scrolled to the top,
                // a swipe moves the sheet itself.
                "flex min-h-0 w-full flex-col gap-6 overflow-y-hidden px-4 group-data-expanded/bottom-sheet:overflow-y-auto last:pb-[max(--spacing(6),env(safe-area-inset-bottom))]",
                props.className,
            )}
        />
    );
};
Content.displayName = "BottomSheetContent";

interface BottomSheetFooterProps extends ComponentPropsWithRef<"footer"> {
    /** Whether a divider separates the footer from the content that scrolls under it. */
    showDivider?: boolean;
}

const Footer = ({ className, showDivider, ...props }: BottomSheetFooterProps) => {
    return (
        <footer
            {...props}
            className={cx(
                // The bottom padding grows to clear the home indicator on devices that have one.
                "relative z-1 w-full shrink-0 bg-primary px-4 pt-6 pb-[max(--spacing(6),env(safe-area-inset-bottom))]",
                // The divider sits outside the footer, so it is drawn over the content that scrolls under it.
                showDivider && "pt-4 shadow-[0px_-1px_0px_0px] shadow-border-secondary",
                className,
            )}
        />
    );
};
Footer.displayName = "BottomSheetFooter";

const Menu = <T extends object>(props: AriaMenuProps<T>) => {
    return (
        <AriaMenu
            {...props}
            className={(state) =>
                cx("w-full py-1.5 outline-hidden select-none", typeof props.className === "function" ? props.className(state) : props.className)
            }
        />
    );
};
Menu.displayName = "BottomSheetMenu";

interface BottomSheetMenuItemProps extends AriaMenuItemProps {
    /** The label of the item. */
    label?: string;
    /** An icon shown before the label: an icon component, or an element such as a logo or a status dot. */
    icon?: FC<{ className?: string }> | ReactNode;
    /** The URL of an avatar shown before the label. */
    avatarUrl?: string;
    /** Content shown at the end of the item, such as a badge. */
    addon?: ReactNode;
    /** Whether a chevron at the end of the item shows that it leads to another view. */
    showChevron?: boolean;
    /**
     * How the item shows that it is selected, in a menu or section with a `selectionMode`.
     * The indicator comes before the label, or at the end of the item when the item has an icon or an avatar.
     * @default "checkmark"
     */
    selectionIndicator?: "checkmark" | "checkbox" | "radio" | "toggle" | "none";
}

const MenuItem = ({ label, children, icon, avatarUrl, addon, showChevron, selectionIndicator = "checkmark", ...props }: BottomSheetMenuItemProps) => {
    const hasLeading = Boolean(icon || avatarUrl);

    const renderSelectionIndicator = (state: AriaMenuItemRenderProps, isTrailing: boolean) => {
        if (state.selectionMode === "none" || selectionIndicator === "none") return null;

        if (selectionIndicator === "toggle") return <ToggleBase slim size="md" isSelected={state.isSelected} className="shrink-0" />;

        const indicator =
            selectionIndicator === "checkbox" ? (
                <CheckboxBase size="sm" isSelected={state.isSelected} />
            ) : selectionIndicator === "radio" ? (
                <RadioButtonBase size="sm" isSelected={state.isSelected} />
            ) : (
                <Check aria-hidden="true" className={cx("size-5 shrink-0 text-fg-brand-primary", !state.isSelected && "invisible")} />
            );

        return isTrailing ? indicator : <span className="flex size-5 shrink-0 items-center justify-center">{indicator}</span>;
    };

    return (
        <AriaMenuItem
            textValue={label ?? (typeof children === "string" ? children : undefined)}
            {...props}
            className={(state) =>
                cx(
                    "group block cursor-pointer px-1.5 py-px outline-hidden",
                    state.isDisabled && "cursor-not-allowed opacity-50",
                    typeof props.className === "function" ? props.className(state) : props.className,
                )
            }
        >
            {(state) => {
                const Icon = icon;
                const isIndicatorTrailing = hasLeading || selectionIndicator === "toggle";

                return (
                    <div
                        className={cx(
                            "flex items-center gap-1 rounded-md p-2.5 outline-focus-ring transition duration-100 ease-linear",
                            !state.isDisabled && "group-hover:bg-primary_hover",
                            (state.isFocused || state.isPressed) && "bg-primary_hover",
                            state.isFocusVisible && "outline-2 -outline-offset-2",
                        )}
                    >
                        <span className="flex min-w-0 flex-1 items-center gap-2">
                            {!isIndicatorTrailing && renderSelectionIndicator(state, false)}

                            {avatarUrl && <Avatar aria-hidden="true" size="xs" src={avatarUrl} alt="" className="size-5" />}

                            {!avatarUrl && Icon && (
                                <span className="flex size-5 shrink-0 items-center justify-center">
                                    {isReactComponent(Icon) ? (
                                        <Icon aria-hidden="true" className="size-5 text-fg-quaternary" />
                                    ) : isValidElement(Icon) ? (
                                        Icon
                                    ) : null}
                                </span>
                            )}

                            <span
                                className={cx(
                                    "min-w-0 flex-1 truncate text-sm font-semibold text-secondary transition-inherit-all",
                                    !state.isDisabled && "group-hover:text-secondary_hover",
                                    (state.isFocused || state.isPressed) && "text-secondary_hover",
                                )}
                            >
                                {label || (typeof children === "function" ? children(state) : children)}
                            </span>
                        </span>

                        {addon}

                        {isIndicatorTrailing && renderSelectionIndicator(state, true)}

                        {showChevron && <ChevronRight aria-hidden="true" className="size-4 shrink-0 stroke-[2.25px] text-fg-quaternary" />}
                    </div>
                );
            }}
        </AriaMenuItem>
    );
};
MenuItem.displayName = "BottomSheetMenuItem";

const MenuSeparator = (props: AriaSeparatorProps) => {
    return <AriaSeparator {...props} className={cx("my-[5.5px] h-px w-full bg-border-secondary", props.className)} />;
};
MenuSeparator.displayName = "BottomSheetMenuSeparator";

const BottomSheet = Root as typeof Root & {
    Trigger: typeof AriaSheetTrigger;
    Handle: typeof Handle;
    Header: typeof Header;
    Title: typeof Title;
    Description: typeof Description;
    Content: typeof Content;
    Footer: typeof Footer;
    Menu: typeof Menu;
    MenuSection: typeof AriaMenuSection;
    MenuItem: typeof MenuItem;
    MenuSeparator: typeof MenuSeparator;
};

BottomSheet.Trigger = AriaSheetTrigger;
BottomSheet.Handle = Handle;
BottomSheet.Header = Header;
BottomSheet.Title = Title;
BottomSheet.Description = Description;
BottomSheet.Content = Content;
BottomSheet.Footer = Footer;
BottomSheet.Menu = Menu;
BottomSheet.MenuSection = AriaMenuSection;
BottomSheet.MenuItem = MenuItem;
BottomSheet.MenuSeparator = MenuSeparator;

export { BottomSheet };
