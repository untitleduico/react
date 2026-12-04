"use client";

import { useContext, useId } from "react";
import { Minus, Plus } from "@untitledui/icons";
import type { SliderProps as AriaSliderProps } from "react-aria-components";
import { Label as AriaLabel, NumberField as AriaNumberField, Slider as AriaSlider, SliderStateContext as AriaSliderStateContext } from "react-aria-components";
import { ButtonUtility } from "@/components/base/buttons/button-utility";
import { InputBase } from "@/components/base/input/input";
import type { SliderTrackProps } from "@/components/base/slider/slider";
import { Slider } from "@/components/base/slider/slider";
import { cx } from "@/utils/cx";

interface SliderInputProps {
    /** Index of the thumb this input edits. */
    index: number;
    /** Accessible name of the input. */
    label: string;
}

/**
 * A number field bound to one thumb of the slider through React Aria's thumb slots (`slot="0"`, `slot="1"`). The slider gives it
 * the thumb's value, limits and step. A typed value is applied on blur or Enter, the Up and Down arrow keys change it by one step,
 * and in a range the Left and Right arrow keys move from one field to the other at the edge of the text.
 */
const SliderInput = ({ index, label }: SliderInputProps) => {
    const id = useId();

    return (
        <AriaNumberField
            slot={String(index)}
            // The slider labels its fields with its own label. These are named after their thumb instead.
            id={id}
            aria-label={label}
            aria-labelledby={id}
            // The field shows the plain number, not the slider's format (a percentage by default).
            formatOptions={{ useGrouping: false }}
            className="w-11.5"
        >
            <InputBase size="sm" inputClassName="px-2 text-center" />
        </AriaNumberField>
    );
};

interface SliderStepButtonProps {
    /** Whether the button lowers the first thumb or raises the last one. */
    direction: "decrease" | "increase";
    /** Accessible name of the button. */
    label: string;
}

const SliderStepButton = ({ direction, label }: SliderStepButtonProps) => {
    const state = useContext(AriaSliderStateContext)!;
    const lastIndex = state.values.length - 1;

    return (
        // Centers the 32px button next to the 36px input.
        <div className="pt-0.5">
            <ButtonUtility
                size="sm"
                color="tertiary"
                aria-label={label}
                icon={direction === "decrease" ? Minus : Plus}
                isDisabled={state.isDisabled}
                onPress={() => (direction === "decrease" ? state.decrementThumb(0) : state.incrementThumb(lastIndex))}
            />
        </div>
    );
};

export interface SliderWithInputsProps extends AriaSliderProps, Pick<SliderTrackProps, "labelPosition" | "labelFormatter"> {
    /**
     * Whether to show a number field for each thumb value next to the track.
     * @default true
     */
    showInputs?: boolean;
    /**
     * Whether to show the minus and plus buttons. Minus lowers the first thumb by one step and plus raises the last thumb by one step.
     * @default true
     */
    showButtons?: boolean;
    /**
     * Shows a scale with marks and their values below the track. `true` shows eleven evenly spaced marks from `minValue` to `maxValue`. Pass a number to set how many marks there are, or an array to mark specific values.
     * @default false
     */
    scale?: boolean | number | number[];
}

/**
 * A slider with a number field for each value and buttons to step the value down and up.
 */
export const SliderWithInputs = ({
    labelPosition = "default",
    minValue = 0,
    maxValue = 100,
    labelFormatter,
    formatOptions,
    showInputs = true,
    showButtons = true,
    scale = false,
    className,
    ...rest
}: SliderWithInputsProps) => {
    // Format thumb value as percentage by default.
    const defaultFormatOptions: Intl.NumberFormatOptions = {
        style: "percent",
        maximumFractionDigits: 0,
    };

    return (
        <AriaSlider
            {...rest}
            {...{ minValue, maxValue }}
            formatOptions={formatOptions ?? defaultFormatOptions}
            className={(state) => cx("flex gap-3", typeof className === "function" ? className(state) : className)}
        >
            {({ state }) => {
                const isRange = state.values.length > 1;

                return (
                    <>
                        <AriaLabel className="hidden" />

                        {(showButtons || (showInputs && isRange)) && (
                            <div className="flex gap-1.5">
                                {showButtons && <SliderStepButton direction="decrease" label="Decrease" />}
                                {showInputs && isRange && <SliderInput index={0} label="Minimum" />}
                            </div>
                        )}

                        <div className="flex min-w-0 flex-1 flex-col gap-2 pt-2">
                            <Slider.Track type="circle" labelPosition={labelPosition} labelFormatter={labelFormatter} />
                            {scale !== false && <Slider.Scale marks={scale === true ? undefined : scale} />}
                        </div>

                        {(showButtons || showInputs) && (
                            <div className="flex gap-1.5">
                                {showInputs && <SliderInput index={state.values.length - 1} label={isRange ? "Maximum" : "Value"} />}
                                {showButtons && <SliderStepButton direction="increase" label="Increase" />}
                            </div>
                        )}
                    </>
                );
            }}
        </AriaSlider>
    );
};
