"use client";

import { ProgressBarCircle, ProgressBarHalfCircle } from "@/components/base/progress-indicators/progress-circles";
import { ProgressBar } from "@/components/base/progress-indicators/progress-indicators";

export const ProgressBarDefault = () => <ProgressBar min={0} max={100} value={40} />;

export const ProgressBarTextRight = () => <ProgressBar labelPosition="right" min={0} max={100} value={40} />;

export const ProgressBarTextBottom = () => <ProgressBar labelPosition="bottom" min={0} max={100} value={40} />;

export const ProgressBarTextTopFloating = () => <ProgressBar labelPosition="top-floating" min={0} max={100} value={40} />;

export const ProgressBarTextBottomFloating = () => <ProgressBar labelPosition="bottom-floating" min={0} max={100} value={40} />;

export const ProgressBarTextTop = () => <ProgressBar label="Storage used" labelPosition="top" min={0} max={100} value={80} />;

export const ProgressBarTextInset = () => (
    <div className="flex flex-col gap-6">
        <ProgressBar type="thick-circle" labelPosition="inset" min={0} max={100} value={80} />
        <ProgressBar type="thick-square" labelPosition="inset" min={0} max={100} value={80} />
        <ProgressBar type="thick-inset" labelPosition="inset" min={0} max={100} value={80} />
        <ProgressBar type="thick-subtle" labelPosition="inset" min={0} max={100} value={80} />
    </div>
);

export const ProgressBarSquare = () => <ProgressBar type="square" min={0} max={100} value={80} />;

export const ProgressBarThickCircle = () => <ProgressBar type="thick-circle" min={0} max={100} value={80} />;

export const ProgressBarThickSquare = () => <ProgressBar type="thick-square" min={0} max={100} value={80} />;

export const ProgressBarThickInset = () => <ProgressBar type="thick-inset" min={0} max={100} value={80} />;

export const ProgressBarInnerCircle = () => <ProgressBar type="inner-circle" min={0} max={100} value={80} />;

export const ProgressBarInnerSquare = () => <ProgressBar type="inner-square" min={0} max={100} value={80} />;

export const ProgressBarThickSubtle = () => <ProgressBar type="thick-subtle" min={0} max={100} value={80} />;

export const ProgressBarThickSubtleTicks = () => <ProgressBar type="thick-subtle" ticks={9} min={0} max={100} value={80} />;

export const ProgressBarComposition = () => (
    <ProgressBar.Root value={8} max={10} valueFormatter={(value) => `${value} GB`}>
        <div className="flex justify-between gap-3">
            <ProgressBar.Label>Storage</ProgressBar.Label>
            <ProgressBar.Value />
        </div>
        <ProgressBar.Track type="thick-square" />
        <p className="text-sm text-tertiary">2 GB left on the Basic plan.</p>
    </ProgressBar.Root>
);

export const CircleProgressBar = () => (
    <div className="flex flex-col items-start gap-10 md:flex-row">
        <ProgressBarCircle size="xxs" min={0} max={100} value={40} />
        <ProgressBarCircle size="xs" min={0} max={100} value={40} />
        <ProgressBarCircle size="sm" min={0} max={100} value={40} />
        {/* <ProgressBarCircle size="md" min={0} max={100} value={40} /> */}
        {/* <ProgressBarCircle size="lg" min={0} max={100} value={40} /> */}
    </div>
);

export const CircleProgressBarLabel = () => (
    <div className="flex flex-col items-start gap-10 md:flex-row">
        <ProgressBarCircle size="xxs" label="Users" min={0} max={100} value={40} />
        <ProgressBarCircle size="xs" label="Active users" min={0} max={100} value={40} />
        <ProgressBarCircle size="sm" label="Active users" min={0} max={100} value={40} />
        {/* <ProgressBarCircle size="md" label="Active users" min={0} max={100} value={40} /> */}
        {/* <ProgressBarCircle size="lg" label="Active users" min={0} max={100} value={40} /> */}
    </div>
);

export const HalfCircleProgressBar = () => (
    <div className="flex flex-col items-start gap-10 md:flex-row">
        <ProgressBarHalfCircle size="xxs" min={0} max={100} value={40} />
        <ProgressBarHalfCircle size="xs" min={0} max={100} value={40} />
        <ProgressBarHalfCircle size="sm" min={0} max={100} value={40} />
        {/* <ProgressBarHalfCircle size="md" min={0} max={100} value={40} /> */}
        {/* <ProgressBarHalfCircle size="lg" min={0} max={100} value={40} /> */}
    </div>
);

export const HalfCircleProgressBarLabel = () => (
    <div className="flex flex-col items-start gap-10 md:flex-row">
        <ProgressBarHalfCircle size="xxs" label="Users" min={0} max={100} value={40} />
        <ProgressBarHalfCircle size="xs" label="Active users" min={0} max={100} value={40} />
        <ProgressBarHalfCircle size="sm" label="Active users" min={0} max={100} value={40} />
        {/* <ProgressBarHalfCircle size="md" label="Active users" min={0} max={100} value={40} /> */}
        {/* <ProgressBarHalfCircle size="lg" label="Active users" min={0} max={100} value={40} /> */}
    </div>
);
