"use client";

import { useState } from "react";
import { Slider } from "@/components/base/slider/slider";
import { SliderWithInputs } from "@/components/base/slider/slider-with-inputs";

export const Default = () => {
    return <Slider aria-label="Percentage" defaultValue={[0, 25]} />;
};

export const BottomLabel = () => {
    return <Slider aria-label="Percentage" defaultValue={[0, 25]} labelPosition="bottom" />;
};

export const TopFloating = () => {
    return <Slider aria-label="Percentage" defaultValue={[0, 25]} labelPosition="top-floating" />;
};

export const SingleThumb = () => {
    return <Slider aria-label="Percentage" defaultValue={50} labelPosition="top-floating" />;
};

export const Square = () => {
    return <Slider aria-label="Percentage" type="square" defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const Pill = () => {
    return <Slider aria-label="Percentage" type="pill" defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const PillHandle = () => {
    return <Slider aria-label="Percentage" type="pill-handle" defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const ThickCircle = () => {
    return <Slider aria-label="Percentage" type="thick-circle" defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const ThickSquare = () => {
    return <Slider aria-label="Percentage" type="thick-square" defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const ThickInset = () => {
    return <Slider aria-label="Percentage" type="thick-inset" defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const ThickSubtle = () => {
    return <Slider aria-label="Percentage" type="thick-subtle" defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const ThickSubtleTicks = () => {
    return <Slider aria-label="Percentage" type="thick-subtle" ticks={9} defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const WithLabels = () => {
    const [value, setValue] = useState([20, 80]);

    return (
        <Slider
            aria-label="Percentage"
            value={value}
            onChange={(value) => setValue(value as number[])}
            labelStart={`${value[0]}%`}
            labelEnd={`${value[1]}%`}
            labelPosition="top-floating"
        />
    );
};

export const WithScale = () => {
    return <Slider aria-label="Percentage" defaultValue={[20, 80]} labelPosition="top-floating" scale />;
};

export const WithInputs = () => {
    return <SliderWithInputs aria-label="Percentage" defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const WithInputsAndScale = () => {
    return <SliderWithInputs aria-label="Percentage" defaultValue={[20, 80]} labelPosition="top-floating" scale />;
};

export const CustomLayout = () => {
    return (
        <Slider.Root type="thick-square" defaultValue={[20, 80]}>
            <div className="flex justify-between gap-3">
                <Slider.Label>Discount range</Slider.Label>
                <Slider.Output />
            </div>
            <Slider.Track />
            <Slider.Scale marks={5} />
        </Slider.Root>
    );
};
