import type { FC } from "react";
import * as BackgroundPatterns from "./background-patterns.demo";

export default {
    title: "Shared Assets/Background patterns",
    decorators: [
        (Story: FC) => (
            <div className="flex min-h-screen items-start overflow-auto bg-primary">
                <Story />
            </div>
        ),
    ],
};

export const TechGridSm = () => <BackgroundPatterns.TechGridSm />;
TechGridSm.storyName = "Tech grid sm";
TechGridSm.parameters = {
    design: {
        desktop: "11974-558098",
    },
};

export const TechGridMd = () => <BackgroundPatterns.TechGridMd />;
TechGridMd.storyName = "Tech grid md";
TechGridMd.parameters = {
    design: {
        desktop: "11974-558093",
    },
};
