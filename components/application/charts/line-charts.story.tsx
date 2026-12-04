import type { FC } from "react";
import * as Charts from "./line-charts.demo";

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

export const LineChart01 = () => (
    <div className="w-full max-w-5xl">
        <Charts.LineChart01 />
    </div>
);
LineChart01.storyName = "Line chart 01";

export const LineChart02 = () => (
    <div className="w-full max-w-5xl">
        <Charts.LineChart02 />
    </div>
);
LineChart02.storyName = "Line chart 02";

export const LineChart03 = () => (
    <div className="w-full max-w-5xl">
        <Charts.LineChart03 />
    </div>
);
LineChart03.storyName = "Line chart 03";

export const LineChart04 = () => (
    <div className="w-full max-w-5xl">
        <Charts.LineChart04 />
    </div>
);
LineChart04.storyName = "Line chart 04";

export const LineChart05 = () => (
    <div className="w-full max-w-5xl">
        <Charts.LineChart05 />
    </div>
);
LineChart05.storyName = "Line chart 05";

export const LineChartLegendTop = () => (
    <div className="w-full max-w-5xl">
        <Charts.LineChartLegendTop />
    </div>
);
LineChartLegendTop.storyName = "Line chart legend top";

export const LineChartNoLegend = () => (
    <div className="w-full max-w-5xl">
        <Charts.LineChartNoLegend />
    </div>
);
LineChartNoLegend.storyName = "Line chart no legend";

export const LineChartNoAxisLabels = () => (
    <div className="w-full max-w-5xl">
        <Charts.LineChartNoAxisLabels />
    </div>
);
LineChartNoAxisLabels.storyName = "Line chart no axis labels";

export const LineChartPixel01 = () => (
    <div className="w-full max-w-5xl">
        <Charts.LineChartPixel01 />
    </div>
);
LineChartPixel01.storyName = "Line chart pixel 01";

export const LineChartPixel02 = () => (
    <div className="w-full max-w-5xl">
        <Charts.LineChartPixel02 />
    </div>
);
LineChartPixel02.storyName = "Line chart pixel 02";

export const LineChartPixel03 = () => (
    <div className="w-full max-w-5xl">
        <Charts.LineChartPixel03 />
    </div>
);
LineChartPixel03.storyName = "Line chart pixel 03";

export const LineChartPixel04 = () => (
    <div className="w-full max-w-5xl">
        <Charts.LineChartPixel04 />
    </div>
);
LineChartPixel04.storyName = "Line chart pixel 04";

export const LineChartPixel05 = () => (
    <div className="w-full max-w-5xl">
        <Charts.LineChartPixel05 />
    </div>
);
LineChartPixel05.storyName = "Line chart pixel 05";
