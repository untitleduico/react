"use client";

import type { CSSProperties, PointerEvent } from "react";
import { useEffect, useRef } from "react";

/** Where the light rests while the card isn't hovered, as a fraction of its width and height. */
const REST = { x: 0.3, y: 0.15 };

/** The largest tilt of the card under the pointer, in degrees. */
const MAX_TILT = 7;

/**
 * Makes the light on a metal card follow the pointer. It writes `--card-x` and `--card-y` (0 to 1) on the card
 * for the reflections, turns the light of the engraving filters towards the pointer and tilts the card slightly.
 * Values ease towards the pointer, and back to rest when it leaves.
 */
export const useMetalReflection = (isEnabled: boolean) => {
    const ref = useRef<HTMLDivElement>(null);
    const state = useRef({ x: REST.x, y: REST.y, tilt: 0, targetX: REST.x, targetY: REST.y, targetTilt: 0, frame: 0 });

    const apply = () => {
        const card = ref.current;
        if (!card) return;

        const { x, y, tilt } = state.current;
        card.style.setProperty("--card-x", x.toFixed(4));
        card.style.setProperty("--card-y", y.toFixed(4));

        // The light comes from the pointer's side of the card. Azimuth is measured clockwise from the right.
        const azimuth = (Math.atan2(y - 0.5, x - 0.5) * 180) / Math.PI;
        card.querySelectorAll("feDistantLight").forEach((light) => light.setAttribute("azimuth", azimuth.toFixed(1)));

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        card.style.transform =
            tilt > 0.001 && !reducedMotion
                ? `perspective(900px) rotateX(${((0.5 - y) * MAX_TILT * tilt).toFixed(2)}deg) rotateY(${((x - 0.5) * MAX_TILT * tilt).toFixed(2)}deg)`
                : "";
    };

    const step = () => {
        const current = state.current;
        current.x += (current.targetX - current.x) * 0.16;
        current.y += (current.targetY - current.y) * 0.16;
        current.tilt += (current.targetTilt - current.tilt) * 0.16;
        apply();

        const isSettled =
            Math.abs(current.targetX - current.x) < 0.001 &&
            Math.abs(current.targetY - current.y) < 0.001 &&
            Math.abs(current.targetTilt - current.tilt) < 0.001;
        current.frame = isSettled ? 0 : requestAnimationFrame(step);
    };

    const moveTo = (x: number, y: number, tilt: number) => {
        Object.assign(state.current, { targetX: x, targetY: y, targetTilt: tilt });
        if (!state.current.frame) state.current.frame = requestAnimationFrame(step);
    };

    useEffect(() => {
        const current = state.current;

        return () => cancelAnimationFrame(current.frame);
    }, []);

    if (!isEnabled) return { ref };

    return {
        ref,
        onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
            const rect = event.currentTarget.getBoundingClientRect();
            moveTo((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height, 1);
        },
        onPointerLeave: () => moveTo(REST.x, REST.y, 0),
    };
};

const x = "calc(var(--card-x, 0.3) * 100%)";
const y = "calc(var(--card-y, 0.15) * 100%)";

/** The brushed bands of light that slide across the grooves as the light moves. */
const bandsStyle: CSSProperties = {
    backgroundImage: [
        `linear-gradient(96deg, transparent calc(${x} - 34%), rgb(255 255 255 / 0.85) ${x}, transparent calc(${x} + 30%))`,
        `linear-gradient(96deg, transparent calc(${x} + 22%), rgb(0 0 0 / 0.5) calc(${x} + 52%), transparent calc(${x} + 86%))`,
        `linear-gradient(96deg, transparent calc(${x} - 90%), rgb(0 0 0 / 0.35) calc(${x} - 58%), transparent calc(${x} - 30%))`,
    ].join(","),
};

/** A soft diagonal beam through the light's position, as from a window. */
const beamStyle: CSSProperties = {
    backgroundImage: `linear-gradient(118deg, transparent calc(${x} - 18%), rgb(255 255 255 / 0.55) calc(${x} + 4%), transparent calc(${x} + 26%))`,
};

/** The glare right under the light. */
const glareStyle: CSSProperties = {
    backgroundImage: `radial-gradient(60% 90% at ${x} ${y}, rgb(255 255 255 / 0.5), transparent 70%)`,
};

interface EngraveFilterProps {
    id: string;
    /** How far the shape stands out of the surface. */
    depth: number;
    /** How soft its edges are. */
    softness: number;
}

/**
 * Lights the shape of an element as polished metal raised from the card: the face takes the color of the metal,
 * the edges that face the light shine and the others fall into shadow, and the shape casts a small shadow.
 */
const EngraveFilter = ({ id, depth, softness }: EngraveFilterProps) => (
    <filter id={id} x="-10%" y="-40%" width="120%" height="180%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation={softness} result="height" />
        <feDiffuseLighting in="height" surfaceScale={depth} diffuseConstant="1.12" lightingColor="#dadcdf" result="diffuse">
            <feDistantLight azimuth="225" elevation="56" />
        </feDiffuseLighting>
        <feSpecularLighting in="height" surfaceScale={depth} specularConstant="0.85" specularExponent="26" lightingColor="#ffffff" result="specular">
            <feDistantLight azimuth="225" elevation="56" />
        </feSpecularLighting>
        <feComposite in="specular" in2="diffuse" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="lit" />
        <feComposite in="lit" in2="SourceAlpha" operator="in" result="face" />

        <feGaussianBlur in="SourceAlpha" stdDeviation={softness * 1.4} result="soft" />
        <feOffset in="soft" dx={depth * 0.22} dy={depth * 0.32} result="shadowShape" />
        <feFlood floodColor="#1c1d20" floodOpacity="0.55" />
        <feComposite in2="shadowShape" operator="in" result="shadow" />
        <feOffset in="soft" dx={depth * -0.16} dy={depth * -0.22} result="highlightShape" />
        <feFlood floodColor="#ffffff" floodOpacity="0.5" />
        <feComposite in2="highlightShape" operator="in" result="highlight" />

        <feMerge>
            <feMergeNode in="highlight" />
            <feMergeNode in="shadow" />
            <feMergeNode in="face" />
        </feMerge>
    </filter>
);

interface MetalSurfaceProps {
    /** Base for the ids of the engraving filters. The card points `--card-engrave` and `--card-engrave-fine` at them. */
    id: string;
    /** The text set into the frame line at the top right. */
    engraving?: string;
}

/**
 * The surface of the metal theme: fine vertical grooves, the bands of light on them, and a frame line with a label
 * set into it. Rendered below the card's content.
 */
export const MetalSurface = ({ id, engraving }: MetalSurfaceProps) => (
    <>
        <svg aria-hidden="true" className="pointer-events-none absolute size-0">
            <defs>
                <EngraveFilter id={`${id}-engrave`} depth={3} softness={0.45} />
                <EngraveFilter id={`${id}-engrave-fine`} depth={1.8} softness={0.28} />
            </defs>
        </svg>

        <div aria-hidden="true" style={bandsStyle} className="pointer-events-none absolute inset-0 mix-blend-soft-light" />
        <div aria-hidden="true" style={beamStyle} className="pointer-events-none absolute inset-0 opacity-60 mix-blend-soft-light" />
        {/* Grooves: one lit and one shaded line every 2px */}
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(90deg,rgb(255_255_255/0.55)_0,rgb(255_255_255/0.55)_1px,rgb(0_0_0/0.5)_1px,rgb(0_0_0/0.5)_2px)] mix-blend-soft-light"
        />

        <div className="pointer-events-none absolute inset-1.75 flex flex-col text-white [filter:var(--card-engrave-fine)]">
            <div className="flex h-2.5">
                <span aria-hidden="true" className="flex-1 rounded-tl-[9px] border-t border-l border-current" />
                {engraving && <span className="-mt-[3.5px] px-1.5 text-[6.5px] leading-2 font-semibold tracking-[0.6px] uppercase">{engraving}</span>}
                <span aria-hidden="true" className="w-4 rounded-tr-[9px] border-t border-r border-current" />
            </div>
            <span aria-hidden="true" className="flex-1 rounded-b-[9px] border-x border-b border-current" />
        </div>
    </>
);

/** The glare of the metal theme. Rendered above the card's content, so it runs over the engravings too. */
export const MetalGlare = () => <div aria-hidden="true" style={glareStyle} className="pointer-events-none absolute inset-0 mix-blend-soft-light" />;
