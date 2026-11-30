"use client";

import type { ContextType, ReactNode } from "react";
import { useContext, useLayoutEffect, useRef, useState } from "react";
import type {
    ButtonProps as AriaButtonProps,
    TooltipProps as AriaTooltipProps,
    TooltipTriggerComponentProps as AriaTooltipTriggerComponentProps,
} from "react-aria-components";
import {
    Button as AriaButton,
    OverlayArrow as AriaOverlayArrow,
    Tooltip as AriaTooltip,
    TooltipContext as AriaTooltipContext,
    TooltipTrigger as AriaTooltipTrigger,
    TooltipTriggerStateContext as AriaTooltipTriggerStateContext,
} from "react-aria-components";
import { cx } from "@/utils/cx";

interface TriggerContexts {
    state: NonNullable<ContextType<typeof AriaTooltipTriggerStateContext>>;
    tooltip: ContextType<typeof AriaTooltipContext>;
}

/**
 * Hands the contexts of React Aria's tooltip trigger to a tooltip that renders outside of it.
 * The trigger passes its hover, focus and press handlers to every React Aria button below it, which would turn buttons inside the tooltip into triggers too.
 */
const TriggerContextsReader = ({ onChange }: { onChange: (contexts: TriggerContexts) => void }) => {
    const state = useContext(AriaTooltipTriggerStateContext);
    const tooltip = useContext(AriaTooltipContext);
    const latestState = useRef(state);
    const isOpen = state?.isOpen;
    const shouldSkipAnimation = state?.shouldSkipAnimation;

    useLayoutEffect(() => {
        latestState.current = state;
    });

    useLayoutEffect(() => {
        if (isOpen === undefined || shouldSkipAnimation === undefined) return;

        onChange({
            state: {
                isOpen,
                shouldSkipAnimation,
                open: (immediate) => latestState.current?.open(immediate),
                close: (immediate) => latestState.current?.close(immediate),
            },
            tooltip,
        });
        // The trigger creates a new context object on every render, with the same id and trigger ref inside.
        // oxlint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, shouldSkipAnimation, onChange]);

    return null;
};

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
     * The pointer has to travel from the trigger to reach them, so the tooltip stays open for 500ms after the pointer leaves unless `closeDelay` is set.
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

export const Tooltip = ({
    title,
    description,
    actions,
    theme = "dark",
    children,
    arrow = false,
    delay = 300,
    // Without a delay the tooltip closes before the pointer reaches the actions, so those fall back to React Aria's own default.
    closeDelay = actions ? 500 : 0,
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
    const isTopOrBottomLeft = ["top left", "top end", "bottom left", "bottom end"].includes(placement);
    const isTopOrBottomRight = ["top right", "top start", "bottom right", "bottom start"].includes(placement);
    // Set negative cross offset for left and right placement to visually balance the tooltip.
    const calculatedCrossOffset = isTopOrBottomLeft ? -12 : isTopOrBottomRight ? 12 : 0;

    const [triggerContexts, setTriggerContexts] = useState<TriggerContexts | null>(null);
    const triggerProps = { trigger, delay, closeDelay, isDisabled, isOpen, defaultOpen, onOpenChange };

    const tooltip = (
        <AriaTooltip
            {...tooltipProps}
            offset={offset}
            placement={placement}
            crossOffset={crossOffset ?? calculatedCrossOffset}
            className={({ isEntering, isExiting }) => cx(isEntering && "ease-out animate-in", isExiting && "ease-in animate-out")}
        >
            {({ isEntering, isExiting }) => (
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
                        <span className={cx("text-xs font-semibold", theme === "dark" ? "text-white" : "text-primary")}>{title}</span>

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
            )}
        </AriaTooltip>
    );

    if (!actions) {
        return (
            <AriaTooltipTrigger {...triggerProps}>
                {children}

                {tooltip}
            </AriaTooltipTrigger>
        );
    }

    // A tooltip with actions renders next to the trigger instead of inside it, so its buttons stay ordinary buttons.
    return (
        <>
            <AriaTooltipTrigger {...triggerProps}>
                {children}

                <TriggerContextsReader onChange={setTriggerContexts} />
            </AriaTooltipTrigger>

            {triggerContexts && (
                <AriaTooltipTriggerStateContext.Provider value={triggerContexts.state}>
                    <AriaTooltipContext.Provider value={triggerContexts.tooltip}>{tooltip}</AriaTooltipContext.Provider>
                </AriaTooltipTriggerStateContext.Provider>
            )}
        </>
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
