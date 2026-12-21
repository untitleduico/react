"use client";

import { useState } from "react";
import { Slider } from "@/components/base/slider/slider";
import { SliderWithInputs } from "@/components/base/slider/slider-with-inputs";

export const Default = () => {
    return <Slider defaultValue={[0, 25]} />;
};

export const BottomLabel = () => {
    return <Slider defaultValue={[0, 25]} labelPosition="bottom" />;
};

export const TopFloating = () => {
    return <Slider defaultValue={[0, 25]} labelPosition="top-floating" />;
};

export const SingleThumb = () => {
    return <Slider defaultValue={50} labelPosition="top-floating" />;
};

export const Square = () => {
    return <Slider type="square" defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const Pill = () => {
    return <Slider type="pill" defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const PillHandle = () => {
    return <Slider type="pill-handle" defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const ThickCircle = () => {
    return <Slider type="thick-circle" defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const ThickSquare = () => {
    return <Slider type="thick-square" defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const ThickInset = () => {
    return <Slider type="thick-inset" defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const ThickSubtle = () => {
    return <Slider type="thick-subtle" defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const ThickSubtleTicks = () => {
    return <Slider type="thick-subtle" ticks={9} defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const WithLabels = () => {
    const [value, setValue] = useState([20, 80]);

    return (
        <Slider
            value={value}
            onChange={(value) => setValue(value as number[])}
            labelStart={`${value[0]}%`}
            labelEnd={`${value[1]}%`}
            labelPosition="top-floating"
        />
    );
};

export const WithScale = () => {
    return <Slider defaultValue={[20, 80]} labelPosition="top-floating" scale />;
};

export const WithInputs = () => {
    return <SliderWithInputs defaultValue={[20, 80]} labelPosition="top-floating" />;
};

export const WithInputsAndScale = () => {
    return <SliderWithInputs defaultValue={[20, 80]} labelPosition="top-floating" scale />;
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
