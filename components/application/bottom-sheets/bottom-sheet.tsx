"use client";

import type { ComponentPropsWithRef, FC, ReactNode } from "react";
import { isValidElement, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useControlledState } from "@react-stately/utils";
import { Check, ChevronRight } from "@untitledui/icons";
import { AnimatePresence, animate, motion, useDragControls, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from "motion/react";
import type {
    HeadingProps as AriaHeadingProps,
    MenuItemProps as AriaMenuItemProps,
    MenuItemRenderProps as AriaMenuItemRenderProps,
    MenuProps as AriaMenuProps,
    ModalOverlayProps as AriaModalOverlayProps,
    SeparatorProps as AriaSeparatorProps,
} from "react-aria-components";
import {
    Dialog as AriaDialog,
    DialogTrigger as AriaDialogTrigger,
    Heading as AriaHeading,
    Menu as AriaMenu,
    MenuItem as AriaMenuItem,
    MenuSection as AriaMenuSection,
    Modal as AriaModal,
    ModalOverlay as AriaModalOverlay,
    OverlayTriggerStateContext as AriaOverlayTriggerStateContext,
    Separator as AriaSeparator,
} from "react-aria-components";
import { Avatar } from "@/components/base/avatar/avatar";
import { CloseButton } from "@/components/base/buttons/close-button";
import { CheckboxBase } from "@/components/base/checkbox/checkbox";
import { RadioButtonBase } from "@/components/base/radio-buttons/radio-buttons";
import { ToggleBase } from "@/components/base/toggle/toggle";
import { cx } from "@/utils/cx";
import { IN_HOST_LAYER, useFocusedHostLayer, useForeignOverlaysOnTop, withHostLayerOffset } from "@/utils/overlay-host";

// React Aria's modal wrapped so it takes Motion values, as in React Aria's "Gesture Driven Sheet" example.
const MotionModal = motion.create(AriaModal);

/** The slide in and out. */
const slideTransition = { duration: 0.5, ease: [0.32, 0.72, 0, 1] } as const;

/** The spring back to the open position after a drag that doesn't dismiss the sheet. */
const springBackTransition = { type: "inertia", bounceStiffness: 300, bounceDamping: 40, timeConstant: 300, min: 0, max: 0 } as const;

/** A sheet released below this share of its own height is dismissed. */
const DISMISS_DISTANCE = 0.5;

/** A sheet released while moving down faster than this (px per second) is dismissed. */
const DISMISS_VELOCITY = 500;

/** How far the pointer moves (px) before a press counts as a drag. */
const DRAG_SLOP = 4;

/** The release speed is measured over the last moments (ms) before the pointer lifts. */
const VELOCITY_WINDOW = 100;

/** Presses on these keep their own behaviour and never start a drag. */
const NO_DRAG_SELECTOR =
    'button, a[href], input, textarea, select, label, [contenteditable="true"], [role="button"], [role="slider"], [role="switch"], [role="checkbox"], [role="radio"], [data-bottom-sheet-no-drag]';

/** Whether `target` sits inside content that is scrolled down, in which case a pull scrolls that content back instead of moving the sheet. */
const isInsideScrolledContent = (target: Element, sheet: Element) => {
    for (let element: Element | null = target; element && element !== sheet; element = element.parentElement) {
        if (element.scrollTop > 0) return true;
    }
    return false;
};

interface BottomSheetProps extends Omit<AriaModalOverlayProps, "children" | "className" | "style" | "isEntering" | "isExiting"> {
    /** The content of the sheet. Can be a render prop that receives a `close` function. */
    children: ReactNode | ((renderProps: { close: () => void }) => ReactNode);
    /**
     * Whether the sheet closes when the user drags it down or presses outside of it.
     * Escape closes the sheet either way, unless `isKeyboardDismissDisabled` is set.
     * @default true
     */
    isDismissable?: boolean;
    /** The class name applied to the sheet itself. */
    className?: string;
    /** The class name applied to the full-screen overlay that holds the backdrop and the sheet. */
    overlayClassName?: string;
    /** The class name applied to the inner dialog. */
    dialogClassName?: string;
    /** The accessible name of the dialog. Not needed when the sheet has a `BottomSheet.Title`. */
    "aria-label"?: string;
    /** The id of the element that labels the dialog. Not needed when the sheet has a `BottomSheet.Title`. */
    "aria-labelledby"?: string;
}

interface SheetProps extends Omit<BottomSheetProps, "isOpen" | "defaultOpen" | "onOpenChange"> {
    onOpenChange: (isOpen: boolean) => void;
}

const Sheet = ({
    children,
    className,
    overlayClassName,
    dialogClassName,
    isDismissable = true,
    onOpenChange,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    ...props
}: SheetProps) => {
    // Inside another library's modal layer (e.g. a shadcn/ui Dialog), render into it.
    const host = useFocusedHostLayer();
    // Keeps menus and popovers of other libraries opened from inside the sheet usable.
    useForeignOverlaysOnTop();

    // With reduced motion the sheet shows and hides without a slide or a spring.
    const shouldReduceMotion = useReducedMotion();
    const dragControls = useDragControls();

    const [sheet, setSheet] = useState<HTMLDivElement | null>(null);
    // Until the sheet has been measured it sits one viewport down, off screen.
    const offscreen = typeof window === "undefined" ? 0 : window.innerHeight;
    const [height, setHeight] = useState<number | null>(null);
    const heightRef = useRef(offscreen);

    const y = useMotionValue(offscreen);
    // The backdrop follows the sheet: fully visible when the sheet is open, gone when it is one sheet height down.
    const backdropOpacity = useTransform(y, (latest) => (heightRef.current > 0 ? Math.min(Math.max(1 - latest / heightRef.current, 0), 1) : 1));
    // The backdrop is the overlay's own background, so the resting sheet is painted into the same layer as the overlay.
    const overlayRef = useRef<HTMLDivElement>(null);
    const setBackdrop = (opacity: number) => overlayRef.current?.style.setProperty("--bottom-sheet-backdrop", String(opacity));
    useMotionValueEvent(backdropOpacity, "change", setBackdrop);

    // The sheet gets its own compositing layer only while it is away from its open position. A layer that stays
    // after the slide in keeps the pixels it was drawn with mid-slide, which leaves the open sheet blurred.
    const willChange = useTransform(y, (latest) => (latest === 0 ? "auto" : "transform"));

    // Downward speed of the pointer (px per second) at the moment it let go of the sheet.
    const releaseVelocityRef = useRef(0);

    useLayoutEffect(() => {
        if (!sheet) return;

        const measure = () => {
            heightRef.current = sheet.offsetHeight;
            setHeight(sheet.offsetHeight);
        };

        // Puts the sheet just below the screen. Once the height is known, `animate` below slides it in from there.
        heightRef.current = sheet.offsetHeight;
        y.jump(heightRef.current);
        setHeight(heightRef.current);

        const observer = new ResizeObserver(measure);
        observer.observe(sheet);

        return () => observer.disconnect();
    }, [sheet, y]);

    useEffect(() => {
        if (!sheet || !isDismissable) return;

        let origin: { x: number; y: number; target: Element } | null = null;
        let isDragging = false;
        let moves: Array<{ time: number; y: number }> = [];

        const onPointerDown = (event: PointerEvent) => {
            if (!event.isPrimary || event.button !== 0 || !(event.target instanceof Element) || event.target.closest(NO_DRAG_SELECTOR)) return;
            origin = { x: event.clientX, y: event.clientY, target: event.target };
        };

        const onPointerMove = (event: PointerEvent) => {
            if (isDragging) moves = [...moves.slice(-9), { time: event.timeStamp, y: event.clientY }];
            if (!origin) return;

            const deltaX = event.clientX - origin.x;
            const deltaY = event.clientY - origin.y;
            if (Math.abs(deltaX) < DRAG_SLOP && Math.abs(deltaY) < DRAG_SLOP) return;

            const { target } = origin;
            origin = null;

            // Only a pull down moves the sheet, and only when the content under the pointer is scrolled to the top.
            if (deltaY <= Math.abs(deltaX) || isInsideScrolledContent(target, sheet)) return;

            isDragging = true;
            moves = [{ time: event.timeStamp, y: event.clientY }];
            sheet.style.userSelect = "none";
            window.getSelection()?.removeAllRanges();
            dragControls.start(event);
        };

        const onPointerEnd = (event: PointerEvent) => {
            // A pointer that rested before lifting has no moves left in the window, so its speed is zero.
            const recent = moves.filter((move) => event.timeStamp - move.time <= VELOCITY_WINDOW);
            const first = recent[0];
            const last = recent[recent.length - 1];
            const elapsed = first ? event.timeStamp - first.time : 0;
            releaseVelocityRef.current = first && last && elapsed > 0 ? ((last.y - first.y) / elapsed) * 1000 : 0;

            origin = null;
            isDragging = false;
            moves = [];
            sheet.style.userSelect = "";
        };

        // Keeps the browser from scrolling (or pulling to refresh) while the sheet is being dragged.
        const onTouchMove = (event: TouchEvent) => {
            if (isDragging && event.cancelable) event.preventDefault();
        };

        sheet.addEventListener("pointerdown", onPointerDown);
        sheet.addEventListener("touchmove", onTouchMove, { passive: false });
        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerEnd);
        window.addEventListener("pointercancel", onPointerEnd);

        return () => {
            sheet.removeEventListener("pointerdown", onPointerDown);
            sheet.removeEventListener("touchmove", onTouchMove);
            window.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("pointerup", onPointerEnd);
            window.removeEventListener("pointercancel", onPointerEnd);
        };
    }, [sheet, isDismissable, dragControls]);

    const onDragEnd = () => {
        if (y.get() > heightRef.current * DISMISS_DISTANCE || releaseVelocityRef.current > DISMISS_VELOCITY) {
            onOpenChange(false);
        } else if (shouldReduceMotion) {
            y.jump(0);
        } else {
            animate(y, 0, springBackTransition);
        }
    };

    return (
        <AriaModalOverlay
            {...props}
            // AnimatePresence mounts and unmounts the overlay, so while it is rendered it is open.
            isOpen
            isDismissable={isDismissable}
            onOpenChange={onOpenChange}
            {...(host && !props.UNSTABLE_portalContainer
                ? { UNSTABLE_portalContainer: host, style: withHostLayerOffset(host, undefined), [IN_HOST_LAYER]: "" }
                : {})}
            ref={overlayRef}
            className={cx(
                "fixed inset-x-0 top-0 z-50 flex h-(--visual-viewport-height) items-end outline-hidden [--bottom-sheet-backdrop:0]",
                // bg-primary-solid at 70% and a background blur of 16 in Figma (blur(8px) in CSS), both scaled by how far the sheet is open.
                "bg-[color-mix(in_oklab,var(--color-bg-primary-solid)_calc(var(--bottom-sheet-backdrop)*70%),transparent)] backdrop-blur-[calc(var(--bottom-sheet-backdrop)*8px)]",
                overlayClassName,
            )}
        >
            <MotionModal
                ref={setSheet}
                className={cx(
                    "relative flex max-h-[calc(var(--visual-viewport-height)-64px)] w-full flex-col overflow-hidden rounded-t-3xl bg-primary shadow-xl ring-1 ring-secondary outline-hidden",
                    className,
                )}
                style={{ y, willChange }}
                // The slide in starts once the height is known, from the position set above. The same target
                // brings back a sheet that is opened again while it slides out.
                initial={false}
                animate={height === null ? undefined : { y: 0 }}
                exit={{ y: height ?? offscreen }}
                transition={shouldReduceMotion ? { duration: 0 } : slideTransition}
                drag={isDismissable ? "y" : false}
                dragControls={dragControls}
                // Drags start from the pointer handlers above, which leave scrolled content and controls alone.
                dragListener={false}
                dragConstraints={{ top: 0 }}
                dragElastic={0}
                dragMomentum={false}
                onDragEnd={onDragEnd}
            >
                <AriaDialog
                    aria-label={ariaLabel}
                    aria-labelledby={ariaLabelledBy}
                    className={cx("flex min-h-0 w-full flex-col outline-hidden", dialogClassName)}
                >
                    {({ close }) => (typeof children === "function" ? children({ close }) : children)}
                </AriaDialog>
            </MotionModal>
        </AriaModalOverlay>
    );
};
Sheet.displayName = "BottomSheetOverlay";

const Root = ({ isOpen: isOpenProp, defaultOpen, onOpenChange, ...props }: BottomSheetProps) => {
    // Inside a `BottomSheet.Trigger` the trigger owns the open state, unless the sheet is given its own.
    const triggerState = useContext(AriaOverlayTriggerStateContext);
    const usesTrigger = isOpenProp === undefined && defaultOpen === undefined && triggerState != null;

    const [ownIsOpen, setOwnIsOpen] = useControlledState(isOpenProp, defaultOpen ?? false, usesTrigger ? undefined : onOpenChange);
    const isOpen = usesTrigger ? triggerState.isOpen : ownIsOpen;

    const setIsOpen = (nextIsOpen: boolean) => {
        if (usesTrigger) {
            triggerState.setOpen(nextIsOpen);
            onOpenChange?.(nextIsOpen);
        } else {
            setOwnIsOpen(nextIsOpen);
        }
    };

    // Keeps the sheet mounted until it has slid out.
    return <AnimatePresence>{isOpen && <Sheet {...props} onOpenChange={setIsOpen} />}</AnimatePresence>;
};
Root.displayName = "BottomSheet";

const Handle = ({ className, ...props }: ComponentPropsWithRef<"div">) => {
    return (
        <div aria-hidden="true" {...props} className={cx("flex h-3 w-full shrink-0 touch-none justify-center pt-2", className)}>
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
                "relative z-1 flex w-full shrink-0 touch-none flex-col gap-3 bg-primary px-4 pt-5 pb-(--bottom-sheet-header-pb) [--bottom-sheet-header-pb:--spacing(5)]",
                align === "center" && "items-center text-center",
                // 24px below a header with a description, 20px below a title on its own or above a divider.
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
    // The `title` slot labels the dialog.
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
                "flex min-h-0 w-full flex-col gap-6 overflow-y-auto overscroll-contain px-4 last:pb-[max(--spacing(6),env(safe-area-inset-bottom))]",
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

        // Before the label the indicator takes the 20px icon slot; at the end of the item it keeps its own size.
        return isTrailing ? indicator : <span className="flex size-5 shrink-0 items-center justify-center">{indicator}</span>;
    };

    return (
        <AriaMenuItem
            textValue={label}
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
                // A toggle always sits at the end of the item, the other indicators only when the start is taken.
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
                                // Larger artwork, such as a 24px logo, is centered on the 20px slot and may overlap its edges.
                                <span className="flex size-5 shrink-0 items-center justify-center">
                                    {isValidElement(Icon) ? (
                                        Icon
                                    ) : typeof Icon === "function" ? (
                                        <Icon aria-hidden="true" className="size-5 text-fg-quaternary" />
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
    // A 1px line centered in 12px.
    return <AriaSeparator {...props} className={cx("my-[5.5px] h-px w-full bg-border-secondary", props.className)} />;
};
MenuSeparator.displayName = "BottomSheetMenuSeparator";

const BottomSheet = Root as typeof Root & {
    Trigger: typeof AriaDialogTrigger;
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

BottomSheet.Trigger = AriaDialogTrigger;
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
