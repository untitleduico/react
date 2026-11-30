import type { FC } from "react";
import * as Demos from "./progress-indicators.demo";

export default {
    title: "Base components/Progress indicators",
};

const DefaultDecorator = (Story: FC) => (
    <div className="flex min-h-screen w-screen bg-primary p-16">
        <div className="w-full max-w-xs">
            <Story />
        </div>
    </div>
);

const WiderDecorator = (Story: FC) => (
    <div className="flex min-h-screen w-full bg-primary p-16">
        <div className="w-100">
            <Story />
        </div>
    </div>
);

export const Default = () => <Demos.ProgressBarDefault />;
Default.decorators = [DefaultDecorator];

export const TextRight = () => <Demos.ProgressBarTextRight />;
TextRight.decorators = [DefaultDecorator];
TextRight.storyName = "Text right";

export const TextBottom = () => <Demos.ProgressBarTextBottom />;
TextBottom.decorators = [DefaultDecorator];
TextBottom.storyName = "Text bottom";

export const TextTopFloating = () => <Demos.ProgressBarTextTopFloating />;
TextTopFloating.decorators = [DefaultDecorator];
TextTopFloating.storyName = "Text top floating";

export const TextBottomFloating = () => <Demos.ProgressBarTextBottomFloating />;
TextBottomFloating.decorators = [DefaultDecorator];
TextBottomFloating.storyName = "Text bottom floating";

export const TextTop = () => <Demos.ProgressBarTextTop />;
TextTop.decorators = [DefaultDecorator];
TextTop.storyName = "Text top";

export const TextInset = () => <Demos.ProgressBarTextInset />;
TextInset.decorators = [DefaultDecorator];
TextInset.storyName = "Text inset";

export const Square = () => <Demos.ProgressBarSquare />;
Square.decorators = [DefaultDecorator];

export const ThickCircle = () => <Demos.ProgressBarThickCircle />;
ThickCircle.decorators = [DefaultDecorator];
ThickCircle.storyName = "Thick circle";

export const ThickSquare = () => <Demos.ProgressBarThickSquare />;
ThickSquare.decorators = [DefaultDecorator];
ThickSquare.storyName = "Thick square";

export const ThickInset = () => <Demos.ProgressBarThickInset />;
ThickInset.decorators = [DefaultDecorator];
ThickInset.storyName = "Thick inset";

export const InnerCircle = () => <Demos.ProgressBarInnerCircle />;
InnerCircle.decorators = [DefaultDecorator];
InnerCircle.storyName = "Inner circle";

export const InnerSquare = () => <Demos.ProgressBarInnerSquare />;
InnerSquare.decorators = [DefaultDecorator];
InnerSquare.storyName = "Inner square";

export const ThickSubtle = () => <Demos.ProgressBarThickSubtle />;
ThickSubtle.decorators = [DefaultDecorator];
ThickSubtle.storyName = "Thick subtle";

export const CircleProgressBar = () => <Demos.CircleProgressBar />;
CircleProgressBar.decorators = [WiderDecorator];
CircleProgressBar.storyName = "Circle progress bar";

export const CircleProgressBarLabel = () => <Demos.CircleProgressBarLabel />;
CircleProgressBarLabel.decorators = [WiderDecorator];
CircleProgressBarLabel.storyName = "Circle progress bar label";

export const HalfCircleProgressBar = () => <Demos.HalfCircleProgressBar />;
HalfCircleProgressBar.decorators = [WiderDecorator];
HalfCircleProgressBar.storyName = "Half circle progress bar";

export const HalfCircleProgressBarLabel = () => <Demos.HalfCircleProgressBarLabel />;
HalfCircleProgressBarLabel.decorators = [WiderDecorator];
HalfCircleProgressBarLabel.storyName = "Half circle progress bar label";
