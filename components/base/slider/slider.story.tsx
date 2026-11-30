import type { FC } from "react";
import * as Sliders from "@/components/base/slider/slider.demo";

export default {
    title: "Base components/Sliders",
    decorators: [
        (Story: FC) => (
            <div className="bg-primary p-16">
                <div className="max-w-xs">
                    <Story />
                </div>
            </div>
        ),
    ],
};

const WiderDecorator = (Story: FC) => (
    <div className="w-140">
        <Story />
    </div>
);

export const Default = () => <Sliders.Default />;

export const BottomLabel = () => <Sliders.BottomLabel />;
BottomLabel.storyName = "Bottom label";

export const TopFloating = () => <Sliders.TopFloating />;
TopFloating.storyName = "Top floating";

export const SingleThumb = () => <Sliders.SingleThumb />;
SingleThumb.storyName = "Single thumb";

export const Square = () => <Sliders.Square />;

export const Pill = () => <Sliders.Pill />;

export const PillHandle = () => <Sliders.PillHandle />;
PillHandle.storyName = "Pill handle";

export const ThickCircle = () => <Sliders.ThickCircle />;
ThickCircle.storyName = "Thick circle";

export const ThickSquare = () => <Sliders.ThickSquare />;
ThickSquare.storyName = "Thick square";

export const ThickInset = () => <Sliders.ThickInset />;
ThickInset.storyName = "Thick inset";

export const ThickSubtle = () => <Sliders.ThickSubtle />;
ThickSubtle.storyName = "Thick subtle";

export const ThickSubtleTicks = () => <Sliders.ThickSubtleTicks />;
ThickSubtleTicks.storyName = "Thick subtle ticks";

export const WithLabels = () => <Sliders.WithLabels />;
WithLabels.storyName = "With labels";

export const WithScale = () => <Sliders.WithScale />;
WithScale.decorators = [WiderDecorator];
WithScale.storyName = "With scale";

export const WithInputs = () => <Sliders.WithInputs />;
WithInputs.decorators = [WiderDecorator];
WithInputs.storyName = "With inputs";

export const WithInputsAndScale = () => <Sliders.WithInputsAndScale />;
WithInputsAndScale.decorators = [WiderDecorator];
WithInputsAndScale.storyName = "With inputs and scale";

export const CustomLayout = () => <Sliders.CustomLayout />;
CustomLayout.storyName = "Custom layout";
