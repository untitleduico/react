"use client";

// Temporary experiment: controls to tune the metal card as SVG and CSS next to the WebGL version. Not part of the library.
import { useMemo, useState } from "react";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";
import { CreditCard } from "./credit-card";
import type { MetalTuning } from "./credit-card-metal";
import { MetalTuningContext, metalColors, metalTuning } from "./credit-card-metal";
import type { WebglTuning } from "./credit-card-webgl";
import { CreditCardWebgl, webglTuning } from "./credit-card-webgl";

interface Control<T> {
    key: keyof T & string;
    label: string;
    min: number;
    max: number;
    step: number;
}

const svgControls: Control<MetalTuning>[] = [
    { key: "edgeShadow", label: "Edge shadow", min: 0, max: 1, step: 0.01 },
    { key: "edgeHighlight", label: "Edge highlight", min: 0, max: 1, step: 0.01 },
    { key: "ambient", label: "Ambient light (lifts dark edges)", min: 0, max: 0.9, step: 0.01 },
    { key: "depth", label: "Depth", min: 0.2, max: 2.5, step: 0.05 },
    { key: "softness", label: "Edge softness", min: 0.3, max: 3, step: 0.05 },
    { key: "lightElevation", label: "Light height (degrees)", min: 15, max: 85, step: 1 },
    { key: "faceBrightness", label: "Face brightness", min: 0.5, max: 1.6, step: 0.01 },
    { key: "shine", label: "Glints", min: 0, max: 2, step: 0.01 },
    { key: "grooveDepth", label: "Groove depth", min: 0, max: 2, step: 0.01 },
    { key: "grooveShade", label: "Groove shade", min: 0, max: 1, step: 0.01 },
    { key: "brushing", label: "Brushing", min: 0, max: 0.12, step: 0.001 },
    { key: "keyLight", label: "Pointer light", min: 0, max: 3, step: 0.05 },
    { key: "exposure", label: "Exposure", min: 0.6, max: 2.5, step: 0.01 },
    { key: "lightSlant", label: "Slant of the reflections", min: -1.5, max: 1.5, step: 0.01 },
    { key: "maxTilt", label: "Tilt (degrees)", min: 0, max: 20, step: 0.5 },
];

const webglControls: Control<WebglTuning>[] = [
    { key: "edgeShadow", label: "Edge shadow", min: 0, max: 1, step: 0.01 },
    { key: "bevel", label: "Bevel", min: 0, max: 3, step: 0.05 },
    { key: "faceBrightness", label: "Face brightness", min: 0, max: 0.8, step: 0.01 },
    { key: "grooveDepth", label: "Groove depth", min: 0, max: 2, step: 0.01 },
    { key: "grooveShade", label: "Groove shade", min: 0, max: 1, step: 0.01 },
    { key: "brushing", label: "Brushing", min: 0, max: 0.12, step: 0.001 },
    { key: "keyLight", label: "Pointer light", min: 0, max: 3, step: 0.05 },
    { key: "exposure", label: "Exposure", min: 0.6, max: 2.5, step: 0.01 },
    { key: "lightSlant", label: "Slant of the reflections", min: -1.5, max: 1.5, step: 0.01 },
    { key: "maxTilt", label: "Tilt (degrees)", min: 0, max: 20, step: 0.5 },
];

interface ControlsProps<T extends object> {
    /** Prefix for the ids of the sliders. */
    id: string;
    title: string;
    controls: Control<T>[];
    values: T;
    defaults: T;
    onChange: (values: T) => void;
}

const Controls = <T extends object>({ id, title, controls, values, defaults, onChange }: ControlsProps<T>) => {
    const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
    const read = (source: T, key: keyof T & string) => source[key] as number;
    const all = Object.fromEntries(controls.map(({ key }) => [key, read(values, key)]));
    const changed = Object.fromEntries(controls.filter(({ key }) => read(values, key) !== read(defaults, key)).map(({ key }) => [key, read(values, key)]));

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(JSON.stringify(all, null, 2));
            setCopyState("copied");
            setTimeout(() => setCopyState("idle"), 1500);
        } catch {
            // Some viewers refuse access to the clipboard. The values are shown below instead, to select and copy by hand.
            setCopyState("failed");
        }
    };

    return (
        <div className="flex w-full flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-primary">{title}</h3>
                <div className="flex gap-2">
                    <Button size="xs" color="secondary" onClick={copy}>
                        {copyState === "copied" ? "Copied" : "Copy values"}
                    </Button>
                    <Button size="xs" color="secondary" onClick={() => onChange(defaults)}>
                        Reset
                    </Button>
                </div>
            </div>

            {controls.map(({ key, label, min, max, step }) => (
                <label key={key} htmlFor={`${id}-${key}`} className="flex items-center gap-3 text-sm text-secondary">
                    <span className={cx("w-32 shrink-0 sm:w-44", read(values, key) !== read(defaults, key) && "font-semibold text-brand-secondary")}>
                        {label}
                    </span>
                    <input
                        id={`${id}-${key}`}
                        type="range"
                        min={min}
                        max={max}
                        step={step}
                        value={read(values, key)}
                        onChange={(event) => onChange({ ...values, [key]: Number(event.target.value) })}
                        className="min-w-0 flex-1 accent-brand-600"
                    />
                    <span className="w-12 shrink-0 text-right text-tertiary tabular-nums">{read(values, key)}</span>
                </label>
            ))}

            <pre className="min-h-10 rounded-lg bg-secondary p-3 text-xs whitespace-pre-wrap text-tertiary select-text">
                {copyState === "failed"
                    ? `Copying is blocked here. Select the values below instead.\n\n${JSON.stringify(all, null, 2)}`
                    : Object.keys(changed).length > 0
                      ? JSON.stringify(changed, null, 2)
                      : "Defaults"}
            </pre>
        </div>
    );
};

type Metal = keyof typeof metalColors;

const metals: { key: Metal; label: string }[] = [
    { key: "steel", label: "Steel" },
    { key: "gold", label: "Gold" },
    { key: "rose-gold", label: "Rose gold" },
];

interface CreditCardTuningProps {
    /**
     * The width of each card in pixels.
     * @default 400
     */
    width?: number;
    className?: string;
}

/** The metal card as SVG and CSS next to the WebGL version, each with sliders for the values that shape its look. */
export const CreditCardTuning = ({ width = 400, className }: CreditCardTuningProps) => {
    const [svg, setSvg] = useState(metalTuning);
    const [webgl, setWebgl] = useState(webglTuning);
    const [metal, setMetal] = useState<Metal>("steel");
    const [isDark, setIsDark] = useState(false);
    // The color applies to both cards, on top of their own values.
    const svgTuning = useMemo(() => ({ ...svg, color: metalColors[metal] }), [svg, metal]);
    const webglCardTuning = useMemo(() => ({ ...webgl, color: metalColors[metal] }), [webgl, metal]);

    return (
        <div className={cx("flex flex-col gap-6 rounded-2xl p-4 sm:p-8", isDark ? "dark-mode bg-neutral-950" : "bg-primary", className)}>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                <fieldset className="flex items-center gap-4 text-sm font-medium text-secondary">
                    <legend className="float-left mr-4 text-primary">Metal</legend>
                    {metals.map(({ key, label }) => (
                        <label key={key} className="flex items-center gap-2">
                            <input
                                id={`metal-${key}`}
                                type="radio"
                                name="metal"
                                checked={metal === key}
                                onChange={() => setMetal(key)}
                                className="accent-brand-600"
                            />
                            {label}
                        </label>
                    ))}
                </fieldset>

                <label className="flex items-center gap-2 text-sm font-medium text-secondary">
                    <input
                        id="dark-backdrop"
                        type="checkbox"
                        checked={isDark}
                        onChange={(event) => setIsDark(event.target.checked)}
                        className="accent-brand-600"
                    />
                    Dark backdrop
                </label>
            </div>

            <div className="flex flex-wrap items-start gap-12">
                <div style={{ width }} className="flex flex-col">
                    <div className="py-10">
                        <MetalTuningContext.Provider value={svgTuning}>
                            <CreditCard theme="metal" width={width} />
                        </MetalTuningContext.Provider>
                    </div>
                    <Controls id="svg" title="SVG and CSS" controls={svgControls} values={svg} defaults={metalTuning} onChange={setSvg} />
                </div>

                <div style={{ width }} className="flex flex-col">
                    <div className="py-10">
                        <CreditCardWebgl width={width} tuning={webglCardTuning} />
                    </div>
                    <Controls id="webgl" title="WebGL" controls={webglControls} values={webgl} defaults={webglTuning} onChange={setWebgl} />
                </div>
            </div>
        </div>
    );
};
