"use client";

import type { ReactNode } from "react";
import { useId } from "react";
import type {
    ButtonProps as AriaButtonProps,
    TooltipProps as AriaTooltipProps,
    TooltipTriggerComponentProps as AriaTooltipTriggerComponentProps,
} from "react-aria-components";
import {
    Button as AriaButton,
    OverlayArrow as AriaOverlayArrow,
    PreviewTrigger as AriaPreviewTrigger,
    Tooltip as AriaTooltip,
    TooltipTrigger as AriaTooltipTrigger,
} from "react-aria-components";
import { cx } from "@/utils/cx";
import { OverlayPopover } from "@/utils/overlay-popover";

export interface TooltipProps extends AriaTooltipTriggerComponentProps, Omit<AriaTooltipProps, "children"> {
    /**
     * The title of the tooltip.
     */
    title: ReactNode;
    /**
     * The description of the tooltip.
     */
    description?: ReactNode;
    /**
     * Buttons shown in a row below the text, for example `xs` link buttons with their text set to `text-xs`.
     * A tooltip can't hold anything focusable, so with actions it becomes a popover that opens on hover and focus:
     * it stays open while the pointer moves onto it, Tab moves focus from the trigger to its first button, and Escape closes it.
     */
    actions?: ReactNode;
    /**
     * The surface of the tooltip. `dark` is a solid dark surface, `light` is the primary background with a border.
     *
     * @default "dark"
     */
    theme?: "dark" | "light";
    /**
     * Whether to show the arrow on the tooltip.
     *
     * @default false
     */
    arrow?: boolean;
    /**
     * Delay in milliseconds before the tooltip is shown.
     *
     * @default 300
     */
    delay?: number;
}

interface TooltipSurfaceProps extends Pick<TooltipProps, "title" | "description" | "actions" | "theme" | "arrow"> {
    /** Id for the title, so the popover of a tooltip with actions can be named by it. */
    titleId?: string;
    isEntering: boolean;
    isExiting: boolean;
}

/** The box of a tooltip with its text, actions and arrow. */
const TooltipSurface = ({ title, description, actions, theme, arrow, titleId, isEntering, isExiting }: TooltipSurfaceProps) => {
    return (
        <div
            className={cx(
                "z-50 flex max-w-xs origin-(--trigger-anchor-point) flex-col items-start gap-1.5 rounded-lg px-3 will-change-transform",
                theme === "dark" && "bg-primary-solid shadow-lg",
                // shadow-lg with 1px more spread, because the shadow is cast from the outer edge of the border and shows through it.
                theme === "light" &&
                    "bg-primary shadow-[0px_12px_16px_-3px_rgba(0,0,0,0.08),0px_4px_6px_-1px_rgba(0,0,0,0.03),0px_2px_2px_0px_rgba(0,0,0,0.04)] ring-1 ring-secondary",
                description || actions ? "py-3" : "py-2",

                isEntering &&
                    "ease-out animate-in fade-in zoom-in-95 in-placement-left:slide-in-from-right-0.5 in-placement-right:slide-in-from-left-0.5 in-placement-top:slide-in-from-bottom-0.5 in-placement-bottom:slide-in-from-top-0.5",
                isExiting &&
                    "ease-in animate-out fade-out zoom-out-95 in-placement-left:slide-out-to-right-0.5 in-placement-right:slide-out-to-left-0.5 in-placement-top:slide-out-to-bottom-0.5 in-placement-bottom:slide-out-to-top-0.5",
            )}
        >
            <div className="flex flex-col items-start gap-0.5">
                <span id={titleId} className={cx("text-xs font-semibold", theme === "dark" ? "text-white" : "text-primary")}>
                    {title}
                </span>

                {description && <span className={cx("text-xs", theme === "dark" ? "text-neutral-400" : "text-tertiary")}>{description}</span>}
            </div>

            {/* The dark surface doesn't change with the color mode, so its actions always use the dark mode colors. */}
            {actions && <div className={cx("flex items-center gap-2", theme === "dark" && "dark-mode")}>{actions}</div>}

            {arrow && (
                <AriaOverlayArrow>
                    <svg
                        viewBox="0 0 100 100"
                        className={cx(
                            "size-3 in-placement-left:-rotate-90 in-placement-right:rotate-90 in-placement-top:rotate-0 in-placement-bottom:rotate-180",
                            theme === "dark" ? "fill-bg-primary-solid" : "overflow-visible fill-bg-primary",
                        )}
                    >
                        {/* A 12px wide, 6px tall arrow with a 1px radius on its tip. The viewBox is 100 units wide, so 1px is 8.333 units. */}
                        {/* The border of the two slanted edges. It starts 1px below the surface, where the surface's own border ends. */}
                        {theme === "light" && (
                            <path className="fill-border-secondary" d="M-3.452,8.333 L38.215,50 A16.667,16.667 0 0 0 61.785,50 L103.452,8.333 Z" />
                        )}
                        <path d="M0,0 L44.107,44.107 A8.333,8.333 0 0 0 55.893,44.107 L100,0 Z" />
                    </svg>
                </AriaOverlayArrow>
            )}
        </div>
    );
};

export const Tooltip = ({
    title,
    description,
    actions,
    theme = "dark",
    children,
    arrow = false,
    delay = 300,
    closeDelay,
    trigger,
    isDisabled,
    isOpen,
    defaultOpen,
    offset = 6,
    crossOffset,
    placement = "top",
    onOpenChange,
    ...tooltipProps
}: TooltipProps) => {
    // The positioning options that a popover takes as well
    const { containerPadding, shouldFlip, arrowBoundaryOffset, UNSTABLE_portalContainer } = tooltipProps;

    const isTopOrBottomLeft = ["top left", "top end", "bottom left", "bottom end"].includes(placement);
    const isTopOrBottomRight = ["top right", "top start", "bottom right", "bottom start"].includes(placement);
    // Set negative cross offset for left and right placement to visually balance the tooltip.
    const calculatedCrossOffset = isTopOrBottomLeft ? -12 : isTopOrBottomRight ? 12 : 0;

    const overlayProps = {
        offset,
        placement,
        crossOffset: crossOffset ?? calculatedCrossOffset,
        className: ({ isEntering, isExiting }: { isEntering: boolean; isExiting: boolean }) =>
            cx(isEntering && "ease-out animate-in", isExiting && "ease-in animate-out"),
    };
    const titleId = useId();
    const renderSurface = ({ isEntering, isExiting }: { isEntering: boolean; isExiting: boolean }) => (
        <TooltipSurface {...{ title, description, actions, theme, arrow, isEntering, isExiting }} titleId={actions ? titleId : undefined} />
    );

    // A tooltip never receives focus, so it can't hold buttons. With actions the same surface is a popover
    // that opens on hover and focus, which the pointer and the keyboard can move into.
    if (actions) {
        return (
            <AriaPreviewTrigger {...{ delay, closeDelay, isDisabled, isOpen, defaultOpen, onOpenChange }}>
                {children}

                <OverlayPopover
                    {...overlayProps}
                    {...{ containerPadding, shouldFlip, arrowBoundaryOffset, UNSTABLE_portalContainer }}
                    aria-labelledby={titleId}
                >
                    {renderSurface}
                </OverlayPopover>
            </AriaPreviewTrigger>
        );
    }

    return (
        <AriaTooltipTrigger {...{ trigger, delay, isDisabled, isOpen, defaultOpen, onOpenChange }} closeDelay={closeDelay ?? 0}>
            {children}

            <AriaTooltip {...tooltipProps} {...overlayProps}>
                {renderSurface}
            </AriaTooltip>
        </AriaTooltipTrigger>
    );
};

type TooltipTriggerProps = AriaButtonProps;

export const TooltipTrigger = ({ children, className, ...buttonProps }: TooltipTriggerProps) => {
    return (
        <AriaButton {...buttonProps} className={(values) => cx("h-max w-max outline-hidden", typeof className === "function" ? className(values) : className)}>
            {children}
        </AriaButton>
    );
};
