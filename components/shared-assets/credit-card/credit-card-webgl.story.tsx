// Temporary experiment: the metal card as SVG and CSS next to a WebGL version, to compare the two.
import type { FC } from "react";
import { CreditCard } from "./credit-card";
import { CreditCardTuning } from "./credit-card-tuning";
import { CreditCardWebgl } from "./credit-card-webgl";

export default {
    title: "Shared Assets/Miscellaneous assets/Credit Card (WebGL experiment)",
    decorators: [
        (Story: FC) => (
            <div className="flex min-h-screen items-start bg-secondary p-8">
                <Story />
            </div>
        ),
    ],
};

const Pair = ({ width, className }: { width: number; className?: string }) => (
    <div className={`flex flex-wrap items-start gap-10 rounded-2xl p-8 ${className}`}>
        <div className="flex flex-col items-center gap-3">
            <CreditCard theme="metal" width={width} />
            <span className="text-sm font-medium text-tertiary">SVG and CSS (in the library)</span>
        </div>
        <div className="flex flex-col items-center gap-3">
            <CreditCardWebgl width={width} />
            <span className="text-sm font-medium text-tertiary">WebGL (experiment)</span>
        </div>
    </div>
);

export const Comparison = () => (
    <div className="flex flex-col gap-6">
        <Pair width={316} className="bg-primary" />
        <Pair width={480} className="bg-primary" />
        <Pair width={316} className="dark-mode bg-neutral-950" />
    </div>
);
Comparison.storyName = "SVG and WebGL side by side";

export const Tuning = () => <CreditCardTuning />;
Tuning.storyName = "Tuning controls";
