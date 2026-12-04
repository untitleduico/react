import type { FC } from "react";
import * as Charts from "./bar-charts.demo";

export default {
    title: "Application/Charts",
    decorators: [
        (Story: FC) => (
            <div className="flex min-h-screen items-center justify-center bg-primary px-4 py-8">
                <div className="flex w-full items-center justify-center">
                    <Story />
                </div>
            </div>
        ),
    ],
};

export const BarChart = () => (
    <div className="w-full max-w-7xl">
        <Charts.BarChart />
    </div>
);
BarChart.storyName = "Bar chart";

export const BarChart02 = () => (
    <div className="w-full max-w-7xl">
        <Charts.BarChart02 />
    </div>
);
BarChart02.storyName = "Bar chart 02";

export const BarChart03 = () => (
    <div className="w-full max-w-7xl">
        <Charts.BarChart03 />
    </div>
);
BarChart03.storyName = "Bar chart 03";

export const BarChartGrouped = () => (
    <div className="w-full max-w-7xl">
        <Charts.BarChartGrouped />
    </div>
);
BarChartGrouped.storyName = "Bar chart grouped";

export const BarChartCombo = () => (
    <div className="w-full max-w-7xl">
        <Charts.BarChartCombo />
    </div>
);
BarChartCombo.storyName = "Bar chart combo";

export const BarChartGoal = () => (
    <div className="w-full max-w-7xl">
        <Charts.BarChartGoal />
    </div>
);
BarChartGoal.storyName = "Bar chart goal";

export const BarChartTrack = () => (
    <div className="w-full max-w-7xl">
        <Charts.BarChartTrack />
    </div>
);
BarChartTrack.storyName = "Bar chart track";

export const BarChartHistogram = () => (
    <div className="w-full max-w-7xl">
        <Charts.BarChartHistogram />
    </div>
);
BarChartHistogram.storyName = "Bar chart histogram";

export const BarChartDiverging = () => (
    <div className="w-full max-w-7xl">
        <Charts.BarChartDiverging />
    </div>
);
BarChartDiverging.storyName = "Bar chart diverging";

export const BarChartStacked02 = () => (
    <div className="w-full max-w-7xl">
        <Charts.BarChartStacked02 />
    </div>
);
BarChartStacked02.storyName = "Bar chart stacked 02";

export const BarChartStacked03 = () => (
    <div className="w-full max-w-7xl">
        <Charts.BarChartStacked03 />
    </div>
);
BarChartStacked03.storyName = "Bar chart stacked 03";

export const BarChartGrouped02 = () => (
    <div className="w-full max-w-7xl">
        <Charts.BarChartGrouped02 />
    </div>
);
BarChartGrouped02.storyName = "Bar chart grouped 02";

export const BarChartGrouped03 = () => (
    <div className="w-full max-w-7xl">
        <Charts.BarChartGrouped03 />
    </div>
);
BarChartGrouped03.storyName = "Bar chart grouped 03";

export const BarChartSingle03 = () => (
    <div className="w-full max-w-7xl">
        <Charts.BarChartSingle03 />
    </div>
);
BarChartSingle03.storyName = "Bar chart single 03";
