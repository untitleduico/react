import type { FC } from "react";
import * as Charts from "./chart-tooltip.demo";

export default {
    title: "Application/Charts",
    decorators: [
        (Story: FC) => (
            <div className="flex min-h-screen items-start justify-center bg-primary p-8">
                <Story />
            </div>
        ),
    ],
};

export const ChartTooltipDefault = () => <Charts.ChartTooltipDefault />;
ChartTooltipDefault.storyName = "Chart tooltip";

export const ChartTooltipGlass = () => <Charts.ChartTooltipGlass />;
ChartTooltipGlass.storyName = "Chart tooltip glass";

export const ChartTooltipUnnamedSeries = () => <Charts.ChartTooltipUnnamedSeries />;
ChartTooltipUnnamedSeries.storyName = "Chart tooltip unnamed series";
