"use client";

import { type ComponentType, type HTMLAttributes, type ReactNode, type Ref, createContext, useContext } from "react";
import { HelpCircle, InfoCircle } from "@untitledui/icons";
import type { DateInputProps as AriaDateInputProps } from "react-aria-components";
import {
    DateField as AriaDateField,
    type DateFieldProps as AriaDateFieldProps,
    DateFieldStateContext as AriaDateFieldStateContext,
    DateInput as AriaDateInput,
    DateSegment as AriaDateSegment,
    Group as AriaGroup,
    TimeFieldStateContext as AriaTimeFieldStateContext,
    type DateValue,
} from "react-aria-components";
import { cx, sortCx } from "@/utils/cx";
import { Tooltip, TooltipTrigger } from "../tooltip/tooltip";
import { HintText } from "./hint-text";
import { Label } from "./label";

const DateFieldContext = createContext<{
    size?: "sm" | "md" | "lg";
    wrapperClassName?: string;
    iconClassName?: string;
    tooltipClassName?: string;
    inputClassName?: string;
}>({});

type DateSegmentData = Parameters<AriaDateInputProps["children"]>[0];

const dateSegmentTypes = new Set<string>(["era", "year", "month", "day"]);
const timeSegmentTypes = new Set<string>(["hour", "minute", "second", "dayPeriod"]);

// Directional marks that the formatter puts around the time. They have no glyph.
const directionalMarks = /^[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]+$/;
const isDirectionalMark = (segment: DateSegmentData) => segment.type === "literal" && directionalMarks.test(segment.text);

/**
 * Tells which literal segments need their own treatment, so a date and time reads "04/16/2028 – 10:30AM":
 * an en dash between the date and the time, a tight colon, and "AM" or "PM" right after the time with no space.
 */
const getLiteralRole = (segments: DateSegmentData[], index: number) => {
    const segment = segments[index];
    if (!segment || segment.type !== "literal") return undefined;
    if (isDirectionalMark(segment)) return "directional-mark";

    const previous = segments
        .slice(0, index)
        .reverse()
        .find((item) => !isDirectionalMark(item));
    const next = segments.slice(index + 1).find((item) => !isDirectionalMark(item));
    if (!previous || !next) return undefined;

    if (dateSegmentTypes.has(previous.type) && timeSegmentTypes.has(next.type)) return "date-time-separator";
    if (timeSegmentTypes.has(previous.type) && next.type === "dayPeriod" && !segment.text.trim()) return "day-period-space";
    if (timeSegmentTypes.has(previous.type) && timeSegmentTypes.has(next.type)) return "time-separator";

    return undefined;
};

// An empty hour, minute or second shows zeros in place of the formatter's dashes.
const zeroPlaceholderTypes = new Set<string>(["hour", "minute", "second"]);

const getSegmentText = (segment: DateSegmentData, role: ReturnType<typeof getLiteralRole>) => {
    if (role === "date-time-separator") return "–";
    if (segment.isPlaceholder && zeroPlaceholderTypes.has(segment.type)) return "00";

    return undefined;
};

const InputDateSegment = ({ segment }: { segment: DateSegmentData }) => {
    const dateFieldState = useContext(AriaDateFieldStateContext);
    const timeFieldState = useContext(AriaTimeFieldStateContext);
    const segments = (dateFieldState ?? timeFieldState)?.segments ?? [];
    const role = getLiteralRole(segments, segments.indexOf(segment));

    return (
        <AriaDateSegment
            segment={segment}
            className={cx(
                // 1px on each side puts 2px between two segments. The first segment starts at the padding edge.
                "rounded px-px text-primary tabular-nums caret-transparent first:-ml-px focus:bg-brand-solid focus:font-medium focus:text-white focus:outline-hidden",
                // The placeholder segment.
                segment.isPlaceholder && "text-placeholder uppercase",
                // The separator "/" segment.
                segment.type === "literal" && "text-fg-quaternary",
                role === "day-period-space" && "hidden",
                // 1px on each side of the colon.
                (role === "directional-mark" || role === "time-separator") && "px-0",
                // 8px on each side of the dash, together with the 1px of the segment next to it.
                role === "date-time-separator" && "px-1.75",
            )}
        >
            {getSegmentText(segment, role)}
        </AriaDateSegment>
    );
};

export interface InputDateBaseProps extends Omit<AriaDateInputProps, "children"> {
    /** Tooltip message on hover. */
    tooltip?: string;
    /**
     * Input size.
     * @default "md"
     */
    size?: "sm" | "md" | "lg";
    /** Placeholder text. */
    placeholder?: string;
    /** Class name for the icon. */
    iconClassName?: string;
    /** Class name for the input wrapper. */
    wrapperClassName?: string;
    /** Class name for the tooltip. */
    tooltipClassName?: string;
    /** Keyboard shortcut to display. */
    shortcut?: string | boolean;
    /** Ref for the hidden native input that holds the date value. */
    ref?: Ref<HTMLInputElement>;
    /** Ref for the group element that wraps the date segments, icon and tooltip. */
    groupRef?: Ref<HTMLDivElement>;
    /** Icon component to display on the left side of the input. */
    icon?: ComponentType<HTMLAttributes<HTMLOrSVGElement>>;
    /** Whether the input shows the error state, replacing the tooltip icon with an error icon. */
    isInvalid?: boolean;
    /** Whether the input is dimmed and cannot be edited. */
    isDisabled?: boolean;
}

export const InputDateBase = ({
    tooltip,
    shortcut,
    groupRef,
    size = "md",
    isInvalid,
    isDisabled,
    icon: Icon,
    wrapperClassName,
    tooltipClassName,
    iconClassName,
    ...inputProps
}: Omit<InputDateBaseProps, "label" | "hint">) => {
    // Check if the input has a leading icon or tooltip
    const hasTrailingIcon = tooltip || isInvalid;
    const hasLeadingIcon = Icon;

    // If the input is inside a `TextFieldContext`, use its context to simplify applying styles
    const context = useContext(DateFieldContext);

    const inputSize = context?.size || size;

    const sizes = sortCx({
        sm: {
            root: cx("px-3 py-2 text-sm", hasTrailingIcon && "pr-9", hasLeadingIcon && "pl-9"),
            iconLeading: "left-3 size-4 stroke-[2.25px]",
            iconTrailing: "right-3",
            shortcut: "pr-2.5",
        },
        md: {
            root: cx("px-3 py-2 text-md", hasTrailingIcon && "pr-9", hasLeadingIcon && "pl-10"),
            iconLeading: "left-3 size-5",
            iconTrailing: "right-3",
            shortcut: "pr-2.5",
        },
        lg: {
            root: cx("px-3.5 py-2.5 text-md", hasTrailingIcon && "pr-9.5", hasLeadingIcon && "pl-10.5"),
            iconLeading: "left-3.5 size-5",
            iconTrailing: "right-3.5",
            shortcut: "pr-3",
        },
    });

    return (
        <AriaGroup
            {...{ isDisabled, isInvalid }}
            ref={groupRef}
            className={({ isFocusWithin, isDisabled, isInvalid }) =>
                cx(
                    "group/input relative flex w-full flex-row place-content-center place-items-center rounded-lg bg-primary shadow-xs ring-1 ring-primary transition-shadow duration-100 ease-linear ring-inset",

                    isFocusWithin && !isDisabled && "ring-2 ring-brand",

                    // Disabled state styles
                    isDisabled && "cursor-not-allowed opacity-50 in-data-input-wrapper:opacity-100",
                    "group-disabled:cursor-not-allowed group-disabled:opacity-50 in-data-input-wrapper:group-disabled:opacity-100",

                    // Invalid state styles
                    isInvalid && "ring-error_subtle",
                    "group-invalid:ring-error_subtle",

                    // Invalid state with focus-within styles
                    isInvalid && isFocusWithin && "ring-2 ring-error",
                    isFocusWithin && "group-invalid:ring-2 group-invalid:ring-error",

                    context?.wrapperClassName,
                    wrapperClassName,
                )
            }
        >
            {/* Leading icon and Payment icon */}
            {Icon && (
                <Icon className={cx("pointer-events-none absolute text-fg-quaternary", sizes[inputSize].iconLeading, context?.iconClassName, iconClassName)} />
            )}

            {/* Input field */}
            <AriaDateInput {...inputProps} className={cx("flex w-full", sizes[size].root, typeof inputProps.className === "string" && inputProps.className)}>
                {(segment) => <InputDateSegment segment={segment} />}
            </AriaDateInput>

            {/* Tooltip and help icon */}
            {tooltip && (
                <Tooltip title={tooltip} placement="top">
                    <TooltipTrigger
                        className={cx(
                            "absolute cursor-pointer text-fg-quaternary transition duration-200 group-invalid/input:hidden hover:text-fg-quaternary_hover focus:text-fg-quaternary_hover",
                            sizes[inputSize].iconTrailing,
                            context?.tooltipClassName,
                            tooltipClassName,
                        )}
                    >
                        <HelpCircle className="size-4 stroke-[2.25px]" />
                    </TooltipTrigger>
                </Tooltip>
            )}

            {/* Invalid icon */}
            <InfoCircle
                className={cx(
                    "pointer-events-none absolute hidden size-4 stroke-[2.25px] text-fg-error-secondary group-invalid/input:block",
                    sizes[inputSize].iconTrailing,
                    context?.tooltipClassName,
                    tooltipClassName,
                )}
            />

            {/* Shortcut */}
            {shortcut && (
                <div
                    className={cx(
                        "pointer-events-none absolute inset-y-0.5 right-0.5 z-10 flex items-center rounded-r-[inherit] bg-linear-to-r from-transparent to-bg-primary to-40% pl-8",
                        sizes[inputSize].shortcut,
                    )}
                >
                    <span
                        aria-hidden="true"
                        className="pointer-events-none rounded px-1 py-px text-xs font-medium text-quaternary ring-1 ring-secondary select-none ring-inset"
                    >
                        {typeof shortcut === "string" ? shortcut : "⌘K"}
                    </span>
                </div>
            )}
        </AriaGroup>
    );
};

interface InputProps
    extends
        AriaDateFieldProps<DateValue>,
        Pick<
            InputDateBaseProps,
            "ref" | "size" | "placeholder" | "icon" | "shortcut" | "tooltip" | "groupRef" | "iconClassName" | "wrapperClassName" | "tooltipClassName"
        > {
    /** Label text for the input */
    label?: string;
    /** Helper text displayed below the input */
    hint?: ReactNode;
    /** Whether to hide required indicator from label */
    hideRequiredIndicator?: boolean;
    /** Class name for the input. */
    inputClassName?: string;
}

export const InputDate = ({
    size = "md",
    placeholder,
    icon: Icon,
    label,
    hint,
    shortcut,
    hideRequiredIndicator,
    className,
    ref,
    groupRef,
    tooltip,
    iconClassName,
    inputClassName,
    wrapperClassName,
    tooltipClassName,
    ...props
}: InputProps) => {
    return (
        <AriaDateField
            {...props}
            className={(state) =>
                cx("group flex h-max w-full flex-col items-start justify-start gap-1.5", typeof className === "function" ? className(state) : className)
            }
        >
            {({ isInvalid, state }) => (
                <>
                    {label && (
                        <Label isRequired={hideRequiredIndicator ? !hideRequiredIndicator : state.isRequired} isInvalid={isInvalid}>
                            {label}
                        </Label>
                    )}

                    <InputDateBase
                        className={inputClassName}
                        {...{
                            ref,
                            groupRef,
                            size,
                            placeholder,
                            icon: Icon,
                            shortcut,
                            iconClassName,
                            wrapperClassName,
                            tooltipClassName,
                            tooltip,
                        }}
                    />

                    {hint && (
                        <HintText isInvalid={isInvalid} className={cx(size === "sm" && "text-xs")}>
                            {hint}
                        </HintText>
                    )}
                </>
            )}
        </AriaDateField>
    );
};
