"use client";

import { ChartTooltipContent } from "@/components/application/charts/charts-base";

const colors: Record<string, string> = {
    A: "text-utility-brand-600",
    B: "text-utility-brand-500",
    C: "text-utility-brand-700",
};

// The shape of the entries Recharts passes to the `content` of a `Tooltip`.
const payload = [
    { dataKey: "A", name: "Series 1", value: 600 },
    { dataKey: "B", name: "Series 2", value: 400 },
    { dataKey: "C", name: "Series 3", value: 200 },
];

export const ChartTooltipDefault = () => {
    return <ChartTooltipContent active label="Jan 8, 2027" payload={payload} colors={colors} />;
};

export const ChartTooltipGlass = () => {
    return <ChartTooltipContent type="glass" active label="Jan 8, 2027" payload={payload} colors={colors} />;
};

export const ChartTooltipUnnamedSeries = () => {
    // A series without a `name` and without an entry in `colors`: the tooltip shows its value alone, with no dot.
    return <ChartTooltipContent active label="Jun 2026" payload={[{ dataKey: "A", name: "A", value: 650, color: "currentColor" }]} />;
};
