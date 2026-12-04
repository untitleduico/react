"use client";

import type { CSSProperties, PointerEvent } from "react";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";

/** Where the light rests while the card isn't hovered, as a fraction of its width and height. */
const REST = { x: 0.3, y: 0.15 };

/** How much of the red, green and blue light a metal reflects, each from 0 to 1. */
export interface MetalTint {
    red: number;
    green: number;
    blue: number;
}

/** The color of a metal: the tint of its brushed surface and of the faces of its lettering, and the chip that goes with it. */
export interface MetalColor {
    surface: MetalTint;
    face: MetalTint;
    chip: "silver" | "gold";
}

export const metalColors = {
    steel: { surface: { red: 0.8, green: 0.81, blue: 0.84 }, face: { red: 1, green: 1, blue: 1 }, chip: "silver" },
    gold: { surface: { red: 0.95, green: 0.72, blue: 0.38 }, face: { red: 1, green: 0.9, blue: 0.66 }, chip: "gold" },
    "rose-gold": {
        surface: { red: 0.95, green: 0.64, blue: 0.56 },
        face: { red: 1, green: 0.84, blue: 0.78 },
        chip: "gold",
    },
    // White coated titanium. Its lettering is etched, which leaves it a darker gray than the coating.
    titanium: {
        surface: { red: 0.97, green: 0.97, blue: 0.96 },
        face: { red: 0.62, green: 0.62, blue: 0.63 },
        chip: "silver",
    },
} satisfies Record<string, MetalColor>;

/** The values that shape the look of the metal theme. */
export interface MetalTuning {
    /** The color of the metal. */
    color: MetalColor;
    /** How dark the shadow is that the lettering casts on the card, from 0 to 1. */
    edgeShadow: number;
    /** How bright the rim of light is on the side of the lettering that faces the light, from 0 to 1. */
    edgeHighlight: number;
    /** How much of the lettering is lit evenly from all sides, from 0 to 1. Higher values lighten the edges that face away from the light. */
    ambient: number;
    /** Scales how far the lettering stands out of the surface. */
    depth: number;
    /** Scales how soft the edges of the lettering are. */
    softness: number;
    /** How high the light stands over the card, in degrees. */
    lightElevation: number;
    /** The brightness of the faces of the lettering. */
    faceBrightness: number;
    /** The strength of the glints on the edges that face the light. */
    shine: number;
    /** How steep the walls of the grooves are. Steeper walls mirror parts of the room further to the side, so they stand out more from the metal between them. 0 leaves the surface flat. */
    grooveDepth: number;
    /** How much darker the inside of a groove is than the metal between the grooves, from 0 to 1. */
    grooveShade: number;
    /** How far the brushing of the metal spreads each reflection sideways. */
    brushing: number;
    /** The strength of the light held where the pointer is. */
    keyLight: number;
    /** The brightness of the whole surface. */
    exposure: number;
    /** How far the reflections of the lights lean. 0 keeps them upright. */
    lightSlant: number;
    /** How matte the surface is, from 0 to 1. A matte surface scatters the light of the room evenly, so its reflections fade. */
    matte: number;
    /** Whether the lettering stands out of the surface or is etched into it. */
    lettering: "raised" | "etched";
    /** The largest tilt of the card under the pointer, in degrees. */
    maxTilt: number;
}

export const metalTuning: MetalTuning = {
    color: metalColors.steel,
    edgeShadow: 0.3,
    edgeHighlight: 0.5,
    ambient: 0.35,
    depth: 1,
    softness: 1,
    lightElevation: 56,
    faceBrightness: 1.25,
    shine: 0.85,
    grooveDepth: 0.85,
    grooveShade: 0.38,
    brushing: 0.022,
    keyLight: 1.1,
    exposure: 1.45,
    lightSlant: 0.55,
    matte: 0,
    lettering: "raised",
    maxTilt: 7,
};

/** The look of the `titanium` theme: a white, matte coating with a faint brushing and lettering etched into it. */
export const titaniumTuning: MetalTuning = {
    ...metalTuning,
    color: metalColors.titanium,
    matte: 0.86,
    lettering: "etched",
    grooveDepth: 0.6,
    grooveShade: 0.03,
    brushing: 0.06,
    keyLight: 0.45,
    depth: 0.6,
    ambient: 0.45,
    shine: 0.5,
};

/** Lets a parent override the look of the metal theme, for tuning it. */
export const MetalTuningContext = createContext<MetalTuning>(metalTuning);

/** The size of the card before it is scaled, in pixels. */
const CARD = { width: 316, height: 190 };
/** How far the viewer is from the card, in card pixels. One radian of the reflected room spans this many pixels of the card. */
const VIEW_DISTANCE = 520;
/** How far the room is drawn to each side of straight ahead, in radians. */
const ROOM_RANGE = 1.6;
/** The number of color stops the room is drawn with. */
const ROOM_STOPS = 64;
/** The light a fully matte surface gives off under the lights of the room. */
const MATTE_LIGHT = 0.96;
/** The color of the lettering's faces in white light, before the tint of the metal. */
const FACE_LIGHT = { red: 241, green: 242, blue: 244 };

const smoothstep = (from: number, to: number, value: number) => {
    const t = Math.min(Math.max((value - from) / (to - from), 0), 1);

    return t * t * (3 - 2 * t);
};

const average = (count: number, sample: (index: number) => number) => {
    let sum = 0;
    for (let index = 0; index < count; index++) sum += sample(index);

    return sum / count;
};

/**
 * The light of the room the card reflects, at an angle around the card and an angle above eye level, both in radians:
 * a dim photo studio with tall strip lights and a dark wall between two of them. The walls get darker towards the floor,
 * the strip lights stop short of it, and a soft box hangs overhead.
 */
const getRoomLight = (azimuth: number, elevation = 0) => {
    const strip = (center: number, width: number) => Math.exp(-(((azimuth - center) / width) ** 2));
    const walls = 0.105 + 0.245 * smoothstep(-0.8, 0.9, Math.sin(elevation));
    const strips = 2.3 * strip(-0.3, 0.15) + 0.91 * strip(-0.72, 0.12) + 0.77 * strip(0.52, 0.13) + 1.4 * strip(0.95, 0.2);
    const softBox = 0.6 * Math.exp(-(((elevation - 1) / 0.3) ** 2));

    return (walls + strips * smoothstep(-1.1, -0.3, elevation) + softBox) * (1 - 0.6 * strip(0.16, 0.17));
};

/** The light a surface with the given sideways slope mirrors. The brushing spreads the reflection over five nearby angles. */
const getReflectedLight = (azimuth: number, slope: number, brushing: number) =>
    average(5, (index) => getRoomLight(azimuth + 2 * Math.atan(slope + (index - 2) * brushing * Math.hypot(1, slope))));

/**
 * A point in a groove. `across` runs from -0.25 at the left rim to 0.25 at the right rim.
 * `cut` is how far the point is inside the groove (0 to 1), `slope` is how steep the surface is there.
 */
const getGroove = (across: number, depth: number) => {
    const cut = 1 - smoothstep(0.16, 0.24, Math.abs(across));

    return { cut, slope: Math.min(Math.max(across / 0.2, -1), 1) * cut * depth };
};

/** Averages a value over one wall of a groove: the left wall for side -1, the right wall for side 1. */
const averageWall = (side: number, depth: number, sample: (groove: { cut: number; slope: number }) => number) =>
    average(6, (index) => sample(getGroove((side * (index + 0.5) * 0.25) / 6, depth)));

/** Turns an amount of light into the brightness on screen, 0 to 1: a filmic curve, then gamma. */
const expose = (light: number, exposure: number) => Math.min(1, ((light / (1 + 0.55 * light)) * exposure) ** (1 / 2.2));

const toChannels = ({ red, green, blue }: MetalTint) => [red, green, blue];

const toHex = (channels: number[]) =>
    `#${channels
        .map((channel) =>
            Math.round(Math.min(Math.max(channel, 0), 1) * 255)
                .toString(16)
                .padStart(2, "0"),
        )
        .join("")}`;

/** The color of a metal with the given tint under an amount of light. */
const toColor = (light: number, exposure: number, tint: MetalTint) => toHex(toChannels(tint).map((channel) => expose(light * channel, exposure)));

/**
 * The color to lay over a metal that reflects `base` light, to look like `added` more light falls on it.
 * The opacity follows the color channel that gains the most, and the color makes up for the other two.
 */
const toGlow = (base: number, added: number, exposure: number, tint: MetalTint) => {
    const channels = toChannels(tint).map((channel) => ({ from: expose(base * channel, exposure), to: expose((base + added) * channel, exposure) }));
    const opacity = Math.max(...channels.map(({ from, to }) => (from < 1 ? (to - from) / (1 - from) : 0)));
    if (opacity < 0.0005) return "rgb(255 255 255 / 0)";

    const color = channels.map(({ from, to }) => Math.round(Math.min(from + (to - from) / opacity, 1) * 255));

    return `rgb(${color.join(" ")} / ${opacity.toFixed(3)})`;
};

/**
 * Where the reflections sit on the card for a light at (x, y), both 0 to 1, with the card at `tilt` (0 to 1) of its largest tilt.
 * `pan` is how far the room has moved sideways, `glareX` and `glareY` are the center of the glare of the pointer's light. All in card pixels.
 */
const getReflection = (x: number, y: number, tilt: number, { lightSlant, maxTilt }: MetalTuning) => {
    // A mirror turns its reflection by twice its own angle, and the tilt counts a little more than it shows.
    const turn = 3.2 * ((maxTilt * Math.PI) / 180) * tilt;

    return {
        pan: VIEW_DISTANCE * ((x - 0.5) * (1.5 - turn) - lightSlant * (y - 0.5) * (0.9 + turn)),
        glareX: CARD.width / 2 + VIEW_DISTANCE * (Math.atan(2.4 * (x - 0.5)) - turn * (x - 0.5)),
        glareY: CARD.height / 2 + VIEW_DISTANCE * (Math.atan(1.8 * (y - 0.5)) + turn * (y - 0.5)),
    };
};

/**
 * The backgrounds of the surface. The metal between the grooves mirrors the room straight on. Each wall of a groove faces
 * sideways, so it mirrors a part of the room further to its side: that difference is what makes the grooves show.
 */
const getSurfaceStyles = (tuning: MetalTuning) => {
    const { grooveDepth, grooveShade, brushing, keyLight, exposure, lightSlant, matte } = tuning;
    const tint = tuning.color.surface;
    /** The light a surface gives off for the light it mirrors: a matte surface blends it with the even light of the room. */
    const soften = (light: number) => light * (1 - matte) + MATTE_LIGHT * matte;
    const rest = getReflection(REST.x, REST.y, 0, tuning);

    // The room as a gradient. It leans with the lights, and slides sideways as the light moves.
    const roomWidth = 2 * ROOM_RANGE * VIEW_DISTANCE - Math.abs(lightSlant) * CARD.height;
    const roomAngle = (Math.atan2(1, lightSlant) * 180) / Math.PI;
    const toRoom = (sample: (azimuth: number) => number) => {
        const stops = Array.from({ length: ROOM_STOPS + 1 }, (_, index) => {
            const azimuth = ROOM_RANGE * ((2 * index) / ROOM_STOPS - 1);

            return `${toColor(sample(azimuth), exposure, tint)} ${((index / ROOM_STOPS) * 100).toFixed(2)}%`;
        });

        return `linear-gradient(${roomAngle.toFixed(2)}deg,${stops.join(",")})`;
    };
    const room = {
        backgroundRepeat: "no-repeat",
        backgroundSize: `auto, ${roomWidth.toFixed(1)}px 100%`,
        backgroundPosition: `0 0, calc(var(--card-pan, ${rest.pan.toFixed(2)}) * 1px + ${((CARD.width - roomWidth) / 2).toFixed(1)}px) 0`,
    };
    const glareAt = (offset: number) =>
        `calc(var(--card-glare-x, ${rest.glareX.toFixed(2)}) * 1px + ${offset.toFixed(1)}px) calc(var(--card-glare-y, ${rest.glareY.toFixed(2)}) * 1px)`;

    // The glare of the pointer's light on the metal between the grooves: round, and brightest where the light mirrors straight at the viewer.
    const glareStops = Array.from({ length: 11 }, (_, index) => {
        const light = keyLight * Math.max(Math.cos((index * 40) / VIEW_DISTANCE), 0) ** 26;

        return `${toGlow(soften(0.3), light, exposure, tint)} ${index * 10}%`;
    });
    const glare = `radial-gradient(circle 400px at ${glareAt(0)},${glareStops.join(",")})`;

    // A wall catches the same light over a long stretch beside the glare, which draws it out into a streak across the grooves.
    const reach = VIEW_DISTANCE * Math.atan(grooveDepth);
    const toWall = (side: number) => {
        const shade = averageWall(side, grooveDepth, ({ cut }) => 1 - grooveShade * cut);
        const glint =
            keyLight *
            averageWall(side, grooveDepth, ({ cut, slope }) => {
                const angle = -side * Math.atan(grooveDepth) + 2 * Math.atan(slope);

                return (1 - grooveShade * cut) * Math.max(Math.cos(angle), 0) ** 26;
            });
        const streakStops = Array.from({ length: 11 }, (_, index) => {
            const light = glint * Math.exp(-((index / 6) ** 4));

            return `${toGlow(soften(0.3) * shade, light, exposure, tint)} ${index * 10}%`;
        });
        const streak = `radial-gradient(ellipse ${((reach + 120) / 0.547).toFixed(1)}px 219px at ${glareAt(-side * reach)},${streakStops.join(",")})`;
        const wall = toRoom((azimuth) =>
            averageWall(side, grooveDepth, ({ cut, slope }) => soften(getReflectedLight(azimuth, slope, brushing)) * (1 - grooveShade * cut)),
        );

        return { ...room, backgroundImage: `${streak},${wall}` };
    };

    return {
        land: { ...room, backgroundImage: `${glare},${toRoom((azimuth) => soften(getReflectedLight(azimuth, 0, brushing)))}` },
        leftWall: toWall(-1),
        rightWall: toWall(1),
    } satisfies Record<string, CSSProperties>;
};

/** The radius of the card's corners, in card pixels. */
const CARD_RADIUS = 16;
/** The chamfer of the card's edge: how far it reaches in from the edge in card pixels, and how steep it is at the edge. */
const CHAMFER = { width: 1.5, slope: 1.2 };
/** The number of color stops the rim is drawn with, around the card. */
const RIM_STOPS = 180;

type Vector = [number, number, number];

const normalize = ([x, y, z]: Vector): Vector => {
    const length = Math.hypot(x, y, z);

    return [x / length, y / length, z / length];
};

/** How far a point is outside the outline of the card, negative inside it. Points are measured from the center of the card. */
const getEdgeDistance = (x: number, y: number) => {
    const cornerX = Math.abs(x) - CARD.width / 2 + CARD_RADIUS;
    const cornerY = Math.abs(y) - CARD.height / 2 + CARD_RADIUS;

    return Math.hypot(Math.max(cornerX, 0), Math.max(cornerY, 0)) + Math.min(Math.max(cornerX, cornerY), 0) - CARD_RADIUS;
};

/** The direction that points straight out of the card's outline at a point. */
const getOutward = (x: number, y: number) => {
    const outX = getEdgeDistance(x + 0.5, y) - getEdgeDistance(x - 0.5, y);
    const outY = getEdgeDistance(x, y + 0.5) - getEdgeDistance(x, y - 0.5);
    const length = Math.hypot(outX, outY) || 1;

    return { x: outX / length, y: outY / length };
};

/**
 * The light the chamfer of the card's edge mirrors at a point. The chamfer faces outwards, so it mirrors the room far to
 * its side: the dim walls at the left and the right, the floor at the bottom and the soft box at the top.
 */
const getChamferLight = (x: number, y: number, lightSlant: number) => {
    const outward = getOutward(x, y);
    const slope = CHAMFER.slope * smoothstep(-CHAMFER.width, -0.3, getEdgeDistance(x, y));
    // From here on y points up, like the room
    const normal = normalize([outward.x * slope, -outward.y * slope, 1]);
    const sight = normalize([x, -y, -VIEW_DISTANCE]);
    const facing = sight[0] * normal[0] + sight[1] * normal[1] + sight[2] * normal[2];
    const mirrorX = sight[0] - 2 * facing * normal[0];
    const mirrorY = sight[1] - 2 * facing * normal[1];
    const mirrorZ = sight[2] - 2 * facing * normal[2];

    // The room is turned towards the resting light: first up or down, then sideways
    const pitch = (0.5 - REST.y) * 0.9;
    const turn = (0.5 - REST.x) * 1.5;
    const up = Math.cos(pitch) * mirrorY - Math.sin(pitch) * mirrorZ;
    const ahead = Math.sin(pitch) * mirrorY + Math.cos(pitch) * mirrorZ;
    const side = Math.cos(turn) * mirrorX + Math.sin(turn) * ahead;
    const front = Math.cos(turn) * ahead - Math.sin(turn) * mirrorX;
    const elevation = Math.asin(Math.min(Math.max(up, -1), 1));

    return getRoomLight(Math.atan2(side, front) + elevation * lightSlant, elevation);
};

/**
 * The backgrounds of the rim: the chamfer of the card's edge, as colors around the center of the card. `band` is the
 * steep outer part of the chamfer, `line` is the shallow part where it meets the surface.
 */
const getRimStyles = ({ exposure, lightSlant, color }: MetalTuning) => {
    const toRing = (depths: number[]) => {
        const colors = Array.from({ length: RIM_STOPS }, (_, index) => {
            const angle = (index / RIM_STOPS) * 2 * Math.PI;
            const direction = { x: Math.sin(angle), y: -Math.cos(angle) };

            // Walk out from the center to the outline of the card
            let reach = 0;
            for (let step = 128; step > 0.01; step /= 2) {
                if (getEdgeDistance(direction.x * (reach + step), direction.y * (reach + step)) < 0) reach += step;
            }
            const edge = { x: direction.x * reach, y: direction.y * reach };
            const outward = getOutward(edge.x, edge.y);

            // Average across the ring, and a little along the edge, so that no single reflection stands out
            const light = average(depths.length * 3, (sample) => {
                const depth = depths[Math.floor(sample / 3)] ?? 0;
                const along = (sample % 3) - 1;

                return getChamferLight(edge.x - outward.x * depth - outward.y * along, edge.y - outward.y * depth + outward.x * along, lightSlant);
            });

            return toColor(light, exposure, color.surface);
        });
        // A stop that has the color of both its neighbors adds nothing
        const stops = colors.flatMap((stop, index) =>
            stop === colors[index - 1] && stop === colors[index + 1] ? [] : [`${stop} ${((index / RIM_STOPS) * 360).toFixed(0)}deg`],
        );

        return { backgroundImage: `conic-gradient(${stops.join(",")},${colors[0]} 360deg)` };
    };

    return { band: toRing([0.125, 0.375, 0.625, 0.875]), line: toRing([1.125, 1.375]) } satisfies Record<string, CSSProperties>;
};

/**
 * Makes the light on a card follow the pointer. It writes where the light is over the card (`--card-x` and `--card-y`, 0 to 1)
 * and where the reflections of a metal card sit (`--card-pan`, `--card-glare-x` and `--card-glare-y`, in pixels), turns the
 * light of the engraving filters towards the pointer and tilts the card slightly. Values ease towards the pointer, and back
 * to rest when it leaves.
 */
export const useCardLight = (isEnabled: boolean, tuning: MetalTuning) => {
    const { maxTilt } = tuning;
    const ref = useRef<HTMLDivElement>(null);
    const state = useRef({ x: REST.x, y: REST.y, tilt: 0, targetX: REST.x, targetY: REST.y, targetTilt: 0, frame: 0 });

    const apply = () => {
        const card = ref.current;
        if (!card) return;

        const { x, y, tilt } = state.current;
        card.style.setProperty("--card-x", x.toFixed(4));
        card.style.setProperty("--card-y", y.toFixed(4));
        const reflection = getReflection(x, y, tilt, tuning);
        card.style.setProperty("--card-pan", reflection.pan.toFixed(2));
        card.style.setProperty("--card-glare-x", reflection.glareX.toFixed(2));
        card.style.setProperty("--card-glare-y", reflection.glareY.toFixed(2));

        // The light comes from the pointer's side of the card. Azimuth is measured clockwise from the right.
        const azimuth = (Math.atan2(y - 0.5, x - 0.5) * 180) / Math.PI;
        card.querySelectorAll("feDistantLight").forEach((light) => light.setAttribute("azimuth", azimuth.toFixed(1)));

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        card.style.transform =
            tilt > 0.001 && !reducedMotion
                ? `perspective(900px) rotateX(${((0.5 - y) * maxTilt * tilt).toFixed(2)}deg) rotateY(${((x - 0.5) * maxTilt * tilt).toFixed(2)}deg)`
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

interface EngraveFilterProps {
    id: string;
    /** How far the shape stands out of the surface. */
    depth: number;
    /** How soft its edges are. */
    softness: number;
}

/**
 * Lights the shape of an element as metal. Raised lettering is polished: the face takes the color of the metal, the edges
 * that face the light shine and the others fall into shade, and the shape casts a small shadow. Etched lettering is sunk
 * into the surface, so the edges on the side of the light are the ones in shade, and it casts no shadow.
 */
const EngraveFilter = ({ id, depth: baseDepth, softness: baseSoftness }: EngraveFilterProps) => {
    const tuning = useContext(MetalTuningContext);
    const depth = baseDepth * tuning.depth;
    const softness = baseSoftness * tuning.softness;
    const isEtched = tuning.lettering === "etched";
    const surfaceScale = isEtched ? -depth : depth;
    const { face } = tuning.color;
    const faceColor = toHex([(FACE_LIGHT.red * face.red) / 255, (FACE_LIGHT.green * face.green) / 255, (FACE_LIGHT.blue * face.blue) / 255]);

    return (
        <filter id={id} x="-10%" y="-40%" width="120%" height="180%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceAlpha" stdDeviation={softness} result="height" />
            <feDiffuseLighting in="height" surfaceScale={surfaceScale} diffuseConstant={tuning.faceBrightness} lightingColor={faceColor} result="diffuse">
                <feDistantLight azimuth="225" elevation={tuning.lightElevation} />
            </feDiffuseLighting>
            <feSpecularLighting
                in="height"
                surfaceScale={surfaceScale}
                specularConstant={tuning.shine}
                specularExponent="26"
                lightingColor="#ffffff"
                result="specular"
            >
                <feDistantLight azimuth="225" elevation={tuning.lightElevation} />
            </feSpecularLighting>
            {/* glints + directional light + an even ambient light that keeps the far edges from going black */}
            <feComposite in="specular" in2="diffuse" operator="arithmetic" k1="0" k2="1" k3={1 - tuning.ambient} k4={tuning.ambient * 0.82} result="lit" />
            <feComposite in="lit" in2="SourceAlpha" operator="in" result="face" />

            <feGaussianBlur in="SourceAlpha" stdDeviation={softness * 1.4} result="soft" />
            <feOffset in="soft" dx={depth * 0.22} dy={depth * 0.32} result="shadowShape" />
            <feFlood floodColor="#1c1d20" floodOpacity={tuning.edgeShadow} />
            <feComposite in2="shadowShape" operator="in" result="shadow" />
            <feOffset in="soft" dx={depth * -0.16} dy={depth * -0.22} result="highlightShape" />
            <feFlood floodColor="#ffffff" floodOpacity={tuning.edgeHighlight} />
            <feComposite in2="highlightShape" operator="in" result="highlight" />

            <feMerge>
                {!isEtched && <feMergeNode in="highlight" />}
                {!isEtched && <feMergeNode in="shadow" />}
                <feMergeNode in="face" />
            </feMerge>
        </filter>
    );
};

/** The distance from one groove to the next, in card pixels. */
const GROOVE_PITCH = 2;

/**
 * The distance between the grooves that fits a whole number of screen pixels, for a card drawn at the given scale.
 * Other distances make the grooves drift over the pixel grid, which shows as bands of thicker and thinner lines.
 */
const useGroovePitch = (scale: number) => {
    const [pitch, setPitch] = useState(GROOVE_PITCH);

    useEffect(() => {
        const update = () => {
            const pixelsPerUnit = scale * window.devicePixelRatio;

            setPitch(Math.max(Math.round(GROOVE_PITCH * pixelsPerUnit), 2) / pixelsPerUnit);
        };

        update();
        // Zooming the page changes the pixel ratio, and fires a resize.
        window.addEventListener("resize", update);

        return () => window.removeEventListener("resize", update);
    }, [scale]);

    return pitch;
};

/**
 * Masks for the two walls of the grooves. From one groove to the next there is flat metal for the first half,
 * then the left wall and the right wall for a quarter each.
 */
const getWallMasks = (pitch: number) => {
    const at = (fraction: number) => `${(fraction * pitch).toFixed(3)}px`;
    const toMask = (stops: string): CSSProperties => {
        const mask = `repeating-linear-gradient(90deg,${stops})`;

        return { maskImage: mask, WebkitMaskImage: mask };
    };

    return {
        left: toMask(`transparent 0,transparent ${at(0.46)},#000 ${at(0.54)},#000 ${at(0.72)},transparent ${at(0.8)},transparent ${at(1)}`),
        right: toMask(`transparent 0,transparent ${at(0.72)},#000 ${at(0.8)},#000 ${at(0.96)},transparent ${at(1)}`),
    };
};

/** Leaves only the padding of an element visible, which makes a ring of it. */
const RING_MASK = "[mask:linear-gradient(black,black)_content-box_exclude,linear-gradient(black,black)]";

interface MetalSurfaceProps {
    /** Base for the ids of the engraving filters. The card points `--card-engrave` and `--card-engrave-fine` at them. */
    id: string;
    /**
     * How much larger or smaller than its natural size the card is drawn.
     * @default 1
     */
    scale?: number;
    /**
     * Whether to draw the frame line along the edge of the card.
     * @default true
     */
    frame?: boolean;
    /**
     * Whether to draw the chamfer of the card's edge.
     * @default true
     */
    rim?: boolean;
    /** The text set into the frame line at the top right. */
    engraving?: string;
}

/**
 * The surface of the metal theme: the reflection of a room in brushed steel with fine vertical grooves, the chamfer of the
 * card's edge, and a frame line with a label set into it. Rendered below the card's content.
 */
export const MetalSurface = ({ id, scale = 1, frame = true, rim = true, engraving }: MetalSurfaceProps) => {
    const tuning = useContext(MetalTuningContext);
    const surface = useMemo(() => getSurfaceStyles(tuning), [tuning]);
    const rimStyles = useMemo(() => getRimStyles(tuning), [tuning]);
    const pitch = useGroovePitch(scale);
    const walls = useMemo(() => getWallMasks(pitch), [pitch]);

    return (
        <>
            <svg aria-hidden="true" className="pointer-events-none absolute size-0">
                <defs>
                    <EngraveFilter id={`${id}-engrave`} depth={3} softness={0.45} />
                    <EngraveFilter id={`${id}-engrave-fine`} depth={1.8} softness={0.28} />
                </defs>
            </svg>

            <div aria-hidden="true" style={surface.land} className="pointer-events-none absolute inset-0" />
            <div aria-hidden="true" style={{ ...surface.leftWall, ...walls.left }} className="pointer-events-none absolute inset-0" />
            <div aria-hidden="true" style={{ ...surface.rightWall, ...walls.right }} className="pointer-events-none absolute inset-0" />

            {rim && (
                <>
                    <div aria-hidden="true" style={rimStyles.band} className={`pointer-events-none absolute inset-0 rounded-[inherit] p-px ${RING_MASK}`} />
                    <div
                        aria-hidden="true"
                        style={rimStyles.line}
                        className={`pointer-events-none absolute inset-px rounded-[15px] p-[0.5px] opacity-50 ${RING_MASK}`}
                    />
                </>
            )}

            {frame && (
                <div className="pointer-events-none absolute inset-1.75 flex flex-col text-white [filter:var(--card-engrave-fine)]">
                    <div className="flex h-2.5">
                        <span aria-hidden="true" className="flex-1 rounded-tl-[9px] border-t border-l border-current" />
                        {engraving && <span className="-mt-[3.5px] px-1.5 text-[6.5px] leading-2 font-semibold tracking-[0.6px] uppercase">{engraving}</span>}
                        <span aria-hidden="true" className="w-4 rounded-tr-[9px] border-t border-r border-current" />
                    </div>
                    <span aria-hidden="true" className="flex-1 rounded-b-[9px] border-x border-b border-current" />
                </div>
            )}
        </>
    );
};
