"use client";

import { useContext, useState } from "react";
import { Minus, Plus } from "@untitledui/icons";
import type { SliderProps as AriaSliderProps } from "react-aria-components";
import { Label as AriaLabel, Slider as AriaSlider, SliderStateContext as AriaSliderStateContext } from "react-aria-components";
import { ButtonUtility } from "@/components/base/buttons/button-utility";
import { Input } from "@/components/base/input/input";
import type { SliderTrackProps } from "@/components/base/slider/slider";
import { SliderScale, SliderTrack } from "@/components/base/slider/slider";
import { cx } from "@/utils/cx";

interface SliderInputProps {
    /** Index of the thumb this input edits. */
    index: number;
    /** Accessible name of the input. */
    label: string;
}

/**
 * A text input bound to one thumb of the slider. The typed value is applied on blur or Enter.
 */
const SliderInput = ({ index, label }: SliderInputProps) => {
    const state = useContext(AriaSliderStateContext)!;
    const [draft, setDraft] = useState<string | null>(null);

    const commit = () => {
        if (draft === null) return;

        const value = Number(draft);

        if (draft.trim() !== "" && !Number.isNaN(value)) {
            state.setThumbValue(index, value);
        }

        setDraft(null);
    };

    return (
        <Input
            size="sm"
            aria-label={label}
            inputMode="decimal"
            isDisabled={state.isDisabled}
            value={draft ?? String(state.values[index])}
            onChange={setDraft}
            onBlur={commit}
            onKeyDown={(event) => {
                if (event.key === "Enter") commit();
            }}
            className="w-11.5"
            inputClassName="px-2 text-center"
        />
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
     * Whether to show a text input for each thumb value next to the track.
     * @default true
     */
    showInputs?: boolean;
    /**
     * Whether to show the minus and plus buttons. Minus lowers the first thumb by one step and plus raises the last thumb by one step.
     * @default true
     */
    showButtons?: boolean;
    /**
     * Shows a scale with marks and their values below the track. `true` shows eleven evenly spaced marks from `minValue` to `maxValue`. Pass an array to mark specific values.
     * @default false
     */
    scale?: boolean | number[];
}

/**
 * A slider with a text input for each value and buttons to step the value down and up.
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
                            <SliderTrack type="circle" labelPosition={labelPosition} labelFormatter={labelFormatter} />
                            {scale !== false && <SliderScale marks={scale} minValue={minValue} maxValue={maxValue} />}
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
