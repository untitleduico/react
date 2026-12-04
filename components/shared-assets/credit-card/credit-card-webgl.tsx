"use client";

// Temporary experiment: the metal credit card rendered with WebGL, to compare with the SVG and CSS version in
// `credit-card-metal.tsx`. Not part of the library.
import { useEffect, useRef } from "react";
import type { MetalColor } from "./credit-card-metal";
import { metalColors } from "./credit-card-metal";

const WIDTH = 316;
const HEIGHT = 190;
/** The canvas and the height map never get wider than this many pixels, however far the page is zoomed. */
const MAX_TEXTURE_WIDTH = 4096;
/** The values that shape the look of the WebGL card. Each one is a uniform of the shader, except the tilt. */
export interface WebglTuning {
    /** The color of the metal. */
    color: MetalColor;
    /** Scales how steep the bevels of the lettering are. */
    bevel: number;
    /** How dark the shadow is that the lettering casts on the card, from 0 to 1. */
    edgeShadow: number;
    /** How deep the grooves are cut. */
    grooveDepth: number;
    /** How much darker the bottom of a groove is, from 0 to 1. */
    grooveShade: number;
    /** Extra light on the polished faces of the lettering. */
    faceBrightness: number;
    /** How far the brushing spreads each reflection sideways. */
    brushing: number;
    /** The strength of the light held at the pointer. */
    keyLight: number;
    /** The overall brightness. */
    exposure: number;
    /** How much the studio lights lean, which slants their reflections. */
    lightSlant: number;
    /** The largest tilt of the card under the pointer, in degrees. */
    maxTilt: number;
}

export const webglTuning: WebglTuning = {
    color: metalColors.steel,
    bevel: 1,
    edgeShadow: 0.8,
    grooveDepth: 0.85,
    grooveShade: 0.38,
    faceBrightness: 0.22,
    brushing: 0.022,
    keyLight: 1.1,
    exposure: 1.45,
    lightSlant: 0.55,
    maxTilt: 9,
};

/** The shader uniform of each tuning value. */
const TUNING_UNIFORMS = {
    bevel: "uBevel",
    edgeShadow: "uEdgeShadow",
    grooveDepth: "uGrooveDepth",
    grooveShade: "uGrooveShade",
    faceBrightness: "uFaceBrightness",
    brushing: "uBrushing",
    keyLight: "uKeyLight",
    exposure: "uExposure",
    lightSlant: "uLightSlant",
} satisfies Partial<Record<keyof WebglTuning, string>>;
const REST = { x: 0.3, y: 0.15 };

const CHIP_GROOVE =
    "M19 9L13 9L13 15L19 15L19 9ZM13 9L11.172 7.172C10.421 6.421 9.404 6 8.343 6L0 6M13 15L9.877 17.499C8.69 18.448 8 19.884 8 21.403L8 24M0 12L10 12M22 12L32 12M0 18L5 18M27 6L32 6M16 0L16 6.5M16 17L16 24M19 15L20.828 16.828C21.579 17.579 22.596 18 23.657 18L32 18M19 9L22.123 6.501C23.31 5.552 24 4.116 24 2.597L24 0";

const PAYPASS_ARCS =
    "M0 6.857C0.764 8.014 1.17 9.351 1.17 10.714C1.17 12.078 0.764 13.414 0 14.571M13.714 0C15.595 3.258 16.585 6.953 16.585 10.714C16.585 14.476 15.595 18.171 13.714 21.429M9 2.357C10.467 4.898 11.239 7.78 11.239 10.714C11.239 13.648 10.467 16.531 9 19.071M4.5 4.521C5.561 6.378 6.119 8.485 6.119 10.629C6.119 12.773 5.561 14.879 4.5 16.736";

const VERTEX_SHADER = `#version 300 es
in vec2 position;
void main() {
    gl_Position = vec4(position, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2 uResolution; // canvas size in device pixels
uniform vec2 uLight;      // where the light is over the card, 0 to 1
uniform vec2 uTilt;       // rotation of the card around its x and y axis, in radians
uniform sampler2D uMask;   // r: raised polished shapes, g: the chip plate
uniform sampler2D uHeight; // the same, blurred: the height of the bevels
uniform vec3 uTint;       // how much light the brushed surface reflects, per channel
uniform vec3 uFaceTint;   // the same for the polished faces
uniform float uBevel, uEdgeShadow, uGrooveDepth, uGrooveShade, uFaceBrightness, uBrushing, uKeyLight, uExposure, uLightSlant;

out vec4 outColor;

const float PI = 3.14159265;
const vec2 SIZE = vec2(${WIDTH}.0, ${HEIGHT}.0);
const float RADIUS = 16.0;

float roundedBox(vec2 p, vec2 halfSize, float radius) {
    vec2 q = abs(p) - halfSize + radius;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

mat3 rotationX(float a) {
    float c = cos(a), s = sin(a);
    return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c);
}

mat3 rotationY(float a) {
    float c = cos(a), s = sin(a);
    return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

// A photo studio: a dim room with tall strip lights around the card and a soft box overhead.
vec3 environment(vec3 direction) {
    float elevation = asin(clamp(direction.y, -1.0, 1.0));
    // The lights lean, so their reflections cross the card at a slant
    float azimuth = atan(direction.x, direction.z) + elevation * uLightSlant;

    vec3 color = mix(vec3(0.10, 0.105, 0.115), vec3(0.34, 0.35, 0.37), smoothstep(-0.8, 0.9, direction.y));
    float tall = smoothstep(-1.1, -0.3, elevation);

    color += vec3(2.3, 2.3, 2.36) * exp(-pow((azimuth + 0.30) / 0.15, 2.0)) * tall;
    color += vec3(0.9, 0.91, 0.94) * exp(-pow((azimuth + 0.72) / 0.12, 2.0)) * tall;
    color += vec3(0.75, 0.77, 0.8) * exp(-pow((azimuth - 0.52) / 0.13, 2.0)) * tall;
    color += vec3(1.4, 1.4, 1.44) * exp(-pow((azimuth - 0.95) / 0.2, 2.0)) * tall;
    color += vec3(0.6) * exp(-pow((elevation - 1.0) / 0.3, 2.0));
    // The dark wall between the lights
    color *= 1.0 - 0.6 * exp(-pow((azimuth - 0.16) / 0.17, 2.0));

    return color;
}

// The part of a blurred edge that lies inside the shape: 0 at the outline, 1 on the face
vec2 inner(vec2 height) {
    return clamp((height - 0.5) * 2.0, 0.0, 1.0);
}

vec3 shade(vec2 p) {
    vec2 uv = p / SIZE;

    vec4 mask = texture(uMask, uv);
    float raised = mask.r;
    float chip = mask.g;
    float polished = max(raised, chip);

    // Slopes of the raised shapes, from the blurred height
    // Distances are in card pixels, so the bevels look the same at any resolution of the height map
    // The bevel is the inner half of the blurred edge, so it stays inside the outline of each shape and the outline itself stays sharp.
    vec2 e = vec2(0.18) / SIZE;
    vec2 hl = inner(texture(uHeight, uv - vec2(e.x, 0.0)).rg);
    vec2 hr = inner(texture(uHeight, uv + vec2(e.x, 0.0)).rg);
    vec2 hu = inner(texture(uHeight, uv - vec2(0.0, e.y)).rg);
    vec2 hd = inner(texture(uHeight, uv + vec2(0.0, e.y)).rg);
    vec2 bevel = (vec2(hr.x - hl.x, hd.x - hu.x) * 1.7 + vec2(hr.y - hl.y, hd.y - hu.y) * 1.1) * uBevel;

    // Grooves: a narrow rounded channel every 2px with flat land between, gone where a polished shape sits on top
    float across = fract(p.x * 0.5) - 0.5;
    float inGroove = 1.0 - smoothstep(0.16, 0.24, abs(across));
    float groove = clamp(across / 0.2, -1.0, 1.0) * inGroove * uGrooveDepth * (1.0 - polished);

    // The chamfer of the card's edge
    vec2 centered = p - SIZE * 0.5;
    float edge = roundedBox(centered, SIZE * 0.5, RADIUS);
    vec2 outward = normalize(vec2(
        roundedBox(centered + vec2(0.5, 0.0), SIZE * 0.5, RADIUS) - roundedBox(centered - vec2(0.5, 0.0), SIZE * 0.5, RADIUS),
        roundedBox(centered + vec2(0.0, 0.5), SIZE * 0.5, RADIUS) - roundedBox(centered - vec2(0.0, 0.5), SIZE * 0.5, RADIUS)
    ) + 0.0001);
    float chamfer = smoothstep(-1.5, -0.3, edge);

    // Normal in card space, y pointing down like the page
    vec3 normal = vec3(groove - bevel.x, -bevel.y, 1.0);
    normal.xy += outward * chamfer * 1.2;
    normal = normalize(normal);
    normal.y = -normal.y;

    // Into the world: the card is tilted, and the camera sits close enough for the reflections to sweep across it
    mat3 orientation = rotationY(uTilt.y * 1.6) * rotationX(uTilt.x * 1.6);
    vec3 view = normalize(vec3(-centered.x, centered.y, 520.0));
    // The studio turns with the light, so the reflections travel as the pointer moves
    vec2 lightOffset = (uLight - 0.5) * vec2(1.5, -0.9);
    mat3 studio = rotationY(-lightOffset.x) * rotationX(lightOffset.y);

    // The brushing spreads each reflection sideways: average a few normals fanned across x
    vec3 color = vec3(0.0);
    float spread = uBrushing * mix(1.0, 0.36, polished);
    vec3 reflected = vec3(0.0);
    for (int i = -2; i <= 2; i++) {
        float jitter = (hash(vec2(floor(p.x * 6.0), floor(p.y * 0.25) + float(i))) - 0.5) * 0.5;
        vec3 fanned = orientation * normalize(normal + vec3((float(i) + jitter) * spread, 0.0, 0.0));
        reflected = reflect(-view, fanned);
        color += environment(studio * reflected);
    }
    color /= 5.0;

    // A key light held where the pointer is
    vec3 centerNormal = orientation * normal;
    vec3 light = normalize(vec3((uLight.x - 0.5) * 2.4, (0.5 - uLight.y) * 1.8, 1.0));
    float specular = pow(max(dot(reflect(-view, centerNormal), light), 0.0), mix(26.0, 70.0, polished));
    color += vec3(uKeyLight) * specular;

    // Steel; the polished faces and the chip plate are brighter
    vec3 tint = mix(uTint, uFaceTint, polished);
    tint = mix(tint, uFaceTint * vec3(1.0, 0.99, 0.97), chip);
    color *= tint;
    // Polished faces also mirror the bright room in front of the card
    color += vec3(0.98, 1.0, 1.02) * uFaceTint * uFaceBrightness * polished;
    // The channels are in shade
    color *= 1.0 - uGrooveShade * inGroove * (1.0 - polished);

    // The raised shapes shade the surface on the side away from the light
    vec2 away = normalize(vec2(0.5, 0.5) - uLight + 0.0001) * 1.1 / SIZE;
    float shadowed = clamp(texture(uMask, uv - away).r - raised, 0.0, 1.0);
    color *= 1.0 - uEdgeShadow * shadowed;

    return color;
}

void main() {
    float scale = uResolution.x / SIZE.x;
    vec2 pixel = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y) / scale;

    // Several samples across each pixel keep the grooves from shimmering
    vec3 color = vec3(0.0);
    const int SAMPLES = 8;
    for (int i = 0; i < SAMPLES; i++) {
        // A rotated row of samples: evenly spread across the pixel in both directions
        float along = (float(i) + 0.5) / float(SAMPLES) - 0.5;
        float aside = fract(float(i) * 0.375 + 0.1875) - 0.5;
        color += shade(pixel + vec2(along, aside) / scale);
    }
    color /= float(SAMPLES);

    // Filmic curve, then gamma
    color = color / (1.0 + color * 0.55);
    color = pow(color * uExposure, vec3(1.0 / 2.2));

    float edge = roundedBox(pixel - SIZE * 0.5, SIZE * 0.5, RADIUS);
    float alpha = clamp(0.5 - edge * scale, 0.0, 1.0);
    outColor = vec4(color * alpha, alpha);
}`;

interface CardContent {
    company: string;
    cardNumber: string;
    cardHolder: string;
    cardExpiration: string;
    engraving: string;
}

/**
 * Draws the shapes that stand out of the card into a canvas: the raised lettering, frame, contactless arcs and
 * logo rings in red, the chip plate in green.
 */
const drawMask = ({ company, cardNumber, cardHolder, cardExpiration, engraving }: CardContent, mapScale: number) => {
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(WIDTH * mapScale);
    canvas.height = Math.round(HEIGHT * mapScale);
    const context = canvas.getContext("2d")!;
    context.scale(mapScale, mapScale);
    context.fillStyle = "#000";
    context.fillRect(0, 0, WIDTH, HEIGHT);

    const sans = getComputedStyle(document.body).fontFamily;
    const mono = `"Roboto Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
    const raised = "#f00";

    const text = (value: string, x: number, top: number, lineHeight: number, font: string, letterSpacing = 0, align: CanvasTextAlign = "left") => {
        context.font = font;
        context.letterSpacing = `${letterSpacing}px`;
        context.textAlign = align;
        context.textBaseline = "alphabetic";
        const metrics = context.measureText(value);
        const baseline = top + (lineHeight + metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) / 2;
        context.fillStyle = raised;
        // Canvas adds the letter spacing after the last glyph too
        context.fillText(value, align === "right" ? x + letterSpacing : x, baseline);

        return metrics.width;
    };

    // Frame line with the label set into its top right
    context.font = `600 6.5px ${sans}`;
    context.letterSpacing = "0.6px";
    const label = engraving.toUpperCase();
    const labelWidth = context.measureText(label).width;
    const frame = { left: 7.5, top: 7.5, right: WIDTH - 7.5, bottom: HEIGHT - 7.5, radius: 9 };
    const labelRight = frame.right - 16.5 - 6;
    const labelLeft = labelRight - labelWidth - 6 + 0.6;
    context.strokeStyle = raised;
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(labelLeft - 6, frame.top);
    context.lineTo(frame.left + frame.radius, frame.top);
    context.arcTo(frame.left, frame.top, frame.left, frame.top + frame.radius, frame.radius);
    context.lineTo(frame.left, frame.bottom - frame.radius);
    context.arcTo(frame.left, frame.bottom, frame.left + frame.radius, frame.bottom, frame.radius);
    context.lineTo(frame.right - frame.radius, frame.bottom);
    context.arcTo(frame.right, frame.bottom, frame.right, frame.bottom - frame.radius, frame.radius);
    context.lineTo(frame.right, frame.top + frame.radius);
    context.arcTo(frame.right, frame.top, frame.right - frame.radius, frame.top, frame.radius);
    context.lineTo(labelRight + 6, frame.top);
    context.stroke();
    text(label, labelLeft, frame.top - 4.5, 8, `600 6.5px ${sans}`, 0.6);

    // Lettering
    text(company, 20, 16, 24, `600 16px ${sans}`);
    const numberWidth = text(cardNumber, 20, 151, 21, `700 16px ${mono}`, 0.8);
    text(cardHolder.toUpperCase(), 20, 128, 15, `600 12px ${sans}`, 0.6);
    text(cardExpiration, 20 + numberWidth, 128, 15, `600 12px ${sans}`, 0.6, "right");

    // Contactless arcs
    context.save();
    context.translate(276 + 1.429, 84 + 1.286);
    context.lineWidth = 2.5714;
    context.lineCap = "round";
    context.stroke(new Path2D(PAYPASS_ARCS));
    context.restore();

    // Logo rings
    context.lineWidth = 1.1;
    const rings: [number, number, number][] = [
        [26.5, 20, 12.5],
        [41.9465, 19.9955, 12.4955],
    ];
    for (const [x, y, radius] of rings) {
        context.beginPath();
        context.arc(242 + x, 140 + y, radius - 0.55, 0, Math.PI * 2);
        context.stroke();
    }

    // Chip: a plate with grooves cut into it
    context.save();
    context.translate(20, 84);
    context.globalCompositeOperation = "lighter";
    context.fillStyle = "#0f0";
    context.beginPath();
    context.roundRect(0, 0, 32, 24, 4);
    context.fill();
    context.globalCompositeOperation = "destination-out";
    context.lineWidth = 0.9;
    context.lineCap = "round";
    context.beginPath();
    context.roundRect(0, 0, 32, 24, 4);
    context.clip();
    context.strokeStyle = "#000";
    context.stroke(new Path2D(CHIP_GROOVE));
    context.restore();

    // Destination-out leaves transparent pixels: put the result on black again
    const flat = document.createElement("canvas");
    flat.width = canvas.width;
    flat.height = canvas.height;
    const flatContext = flat.getContext("2d")!;
    flatContext.fillStyle = "#000";
    flatContext.fillRect(0, 0, flat.width, flat.height);
    flatContext.drawImage(canvas, 0, 0);

    return flat;
};

/** A blurred copy of the mask: the slopes between the surface and the raised shapes. */
const blurMask = (mask: HTMLCanvasElement, mapScale: number) => {
    const canvas = document.createElement("canvas");
    canvas.width = mask.width;
    canvas.height = mask.height;
    const context = canvas.getContext("2d")!;
    context.filter = `blur(${0.3 * mapScale}px)`;
    context.drawImage(mask, 0, 0);

    return canvas;
};

/**
 * The visual viewports that a pinch zoom shows up in: the page's own, and the top page's when the card is inside
 * a frame of the same origin (as in Storybook), because a frame's own viewport never reports the pinch.
 */
const getVisualViewports = () => {
    const viewports: VisualViewport[] = [];
    if (window.visualViewport) viewports.push(window.visualViewport);

    try {
        if (window.top && window.top !== window && window.top.visualViewport) viewports.push(window.top.visualViewport);
    } catch {
        // A frame of another origin can't read the top page
    }

    return viewports;
};

const getPinchZoom = () => getVisualViewports().reduce((zoom, viewport) => zoom * viewport.scale, 1);

const createProgram = (gl: WebGL2RenderingContext) => {
    const compile = (type: number, source: string) => {
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "Shader failed to compile");

        return shader;
    };

    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX_SHADER));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "Program failed to link");

    return program;
};

const createTexture = (gl: WebGL2RenderingContext, unit: number, source: HTMLCanvasElement) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    return texture;
};

interface CreditCardWebglProps extends Partial<CardContent> {
    /** The rendered width of the card in pixels. */
    width?: number;
    /** Overrides for the look of the card. */
    tuning?: Partial<WebglTuning>;
    className?: string;
}

export const CreditCardWebgl = ({
    company = "Untitled UI",
    cardNumber = "8106 5064 2240 8248",
    cardHolder = "Olivia Rhye",
    cardExpiration = "06/28",
    engraving = "Premium member",
    width = WIDTH,
    tuning,
    className,
}: CreditCardWebglProps) => {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    // The look can change without setting the renderer up again: the next frame reads these values.
    const tuningRef = useRef({ ...webglTuning, ...tuning });
    const redrawRef = useRef<() => void>(undefined);

    useEffect(() => {
        tuningRef.current = { ...webglTuning, ...tuning };
        redrawRef.current?.();
    }, [tuning]);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        const canvas = canvasRef.current;
        const gl = canvas?.getContext("webgl2", { premultipliedAlpha: true, antialias: false });
        if (!wrapper || !canvas || !gl) return;

        const program = createProgram(gl);
        gl.useProgram(program);

        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const position = gl.getAttribLocation(program, "position");
        gl.enableVertexAttribArray(position);
        gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

        const resolutionLocation = gl.getUniformLocation(program, "uResolution");
        gl.uniform1i(gl.getUniformLocation(program, "uMask"), 0);
        gl.uniform1i(gl.getUniformLocation(program, "uHeight"), 1);
        const lightLocation = gl.getUniformLocation(program, "uLight");
        const tiltLocation = gl.getUniformLocation(program, "uTilt");
        const tintLocation = gl.getUniformLocation(program, "uTint");
        const faceTintLocation = gl.getUniformLocation(program, "uFaceTint");

        const state = { x: REST.x, y: REST.y, tilt: 0, targetX: REST.x, targetY: REST.y, targetTilt: 0, frame: 0, isReady: false };
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const tuningLocations = Object.entries(TUNING_UNIFORMS).map(
            ([key, uniform]) => [key as keyof typeof TUNING_UNIFORMS, gl.getUniformLocation(program, uniform)] as const,
        );

        const draw = () => {
            if (!state.isReady) return;

            const current = tuningRef.current;
            const maxTilt = (current.maxTilt * Math.PI) / 180;
            const tiltX = (0.5 - state.y) * maxTilt * state.tilt * (reducedMotion ? 0 : 1);
            const tiltY = (state.x - 0.5) * maxTilt * state.tilt * (reducedMotion ? 0 : 1);
            tuningLocations.forEach(([key, location]) => gl.uniform1f(location, current[key]));
            gl.uniform3f(tintLocation, current.color.surface.red, current.color.surface.green, current.color.surface.blue);
            gl.uniform3f(faceTintLocation, current.color.face.red, current.color.face.green, current.color.face.blue);
            gl.uniform2f(lightLocation, state.x, state.y);
            gl.uniform2f(tiltLocation, tiltX, tiltY);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
            wrapper.style.transform = state.tilt > 0.001 && !reducedMotion ? `perspective(900px) rotateX(${tiltX}rad) rotateY(${tiltY}rad)` : "";
        };

        const step = () => {
            state.x += (state.targetX - state.x) * 0.16;
            state.y += (state.targetY - state.y) * 0.16;
            state.tilt += (state.targetTilt - state.tilt) * 0.16;
            draw();

            const isSettled =
                Math.abs(state.targetX - state.x) < 0.001 && Math.abs(state.targetY - state.y) < 0.001 && Math.abs(state.targetTilt - state.tilt) < 0.001;
            state.frame = isSettled ? 0 : requestAnimationFrame(step);
        };

        const moveTo = (x: number, y: number, tilt: number) => {
            Object.assign(state, { targetX: x, targetY: y, targetTilt: tilt });
            if (!state.frame) state.frame = requestAnimationFrame(step);
        };

        const onPointerMove = (event: PointerEvent) => {
            const rect = wrapper.getBoundingClientRect();
            moveTo((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height, 1);
        };
        const onPointerLeave = () => moveTo(REST.x, REST.y, 0);

        wrapper.addEventListener("pointermove", onPointerMove);
        wrapper.addEventListener("pointerleave", onPointerLeave);

        redrawRef.current = draw;

        let isCancelled = false;
        let areFontsReady = false;
        let textures: (WebGLTexture | null)[] = [];
        const sizes = { ratio: 0, mapScale: 0, cssScale: 1 };

        // Matches the canvas and the height map to the pixels on screen, so the card stays sharp when the page is zoomed:
        // with the browser's zoom (which changes the device pixel ratio), pinched (which scales the visual viewport),
        // or scaled by a transform or CSS zoom on a parent (which shows in the size of the card's box).
        const resize = () => {
            if (isCancelled || !areFontsReady) return;

            // The tilt distorts the box, so the parent's scale is only read while the card lies flat
            if (state.tilt < 0.001) sizes.cssScale = wrapper.getBoundingClientRect().width / width || 1;
            const onScreen = (window.devicePixelRatio || 1) * getPinchZoom() * sizes.cssScale;
            const wanted = Math.min(onScreen, MAX_TEXTURE_WIDTH / width);
            // Small changes aren't worth a new canvas
            const ratio = Math.abs(wanted - sizes.ratio) / wanted > 0.03 ? wanted : sizes.ratio;
            // The height map has more detail than the screen shows, for clean bevels
            const mapScale = Math.min(Math.max(4, Math.ceil((ratio * width * 1.5) / WIDTH)), Math.floor(MAX_TEXTURE_WIDTH / WIDTH));

            if (ratio !== sizes.ratio) {
                sizes.ratio = ratio;
                canvas.width = Math.round(width * ratio);
                canvas.height = Math.round(((width * HEIGHT) / WIDTH) * ratio);
                gl.viewport(0, 0, canvas.width, canvas.height);
                gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
            }

            if (mapScale !== sizes.mapScale) {
                sizes.mapScale = mapScale;
                textures.forEach((texture) => gl.deleteTexture(texture));
                const mask = drawMask({ company, cardNumber, cardHolder, cardExpiration, engraving }, mapScale);
                textures = [createTexture(gl, 0, mask), createTexture(gl, 1, blurMask(mask, mapScale))];
            }

            state.isReady = true;
            draw();
        };

        let resizeFrame = 0;
        const scheduleResize = () => {
            cancelAnimationFrame(resizeFrame);
            resizeFrame = requestAnimationFrame(resize);
        };
        window.addEventListener("resize", scheduleResize);
        // A parent's transform or zoom fires no event, so the size is checked again when the pointer arrives
        wrapper.addEventListener("pointerenter", scheduleResize);
        const viewports = getVisualViewports();
        viewports.forEach((viewport) => viewport.addEventListener("resize", scheduleResize));

        // The lettering needs the page's fonts
        document.fonts.ready.then(() => {
            areFontsReady = true;
            resize();
        });

        return () => {
            isCancelled = true;
            cancelAnimationFrame(state.frame);
            cancelAnimationFrame(resizeFrame);
            window.removeEventListener("resize", scheduleResize);
            wrapper.removeEventListener("pointerenter", scheduleResize);
            viewports.forEach((viewport) => viewport.removeEventListener("resize", scheduleResize));
            wrapper.removeEventListener("pointermove", onPointerMove);
            wrapper.removeEventListener("pointerleave", onPointerLeave);
            gl.getExtension("WEBGL_lose_context")?.loseContext();
        };
    }, [company, cardNumber, cardHolder, cardExpiration, engraving, width]);

    return (
        <div
            ref={wrapperRef}
            role="img"
            aria-label={`${company} card of ${cardHolder}`}
            style={{ width, height: (width * HEIGHT) / WIDTH }}
            className={className}
        >
            <canvas
                ref={canvasRef}
                className="size-full rounded-2xl shadow-[0_1px_1.5px_rgb(0_0_0/0.35),0_12px_22px_-10px_rgb(0_0_0/0.4)]"
                style={{ borderRadius: (16 * width) / WIDTH }}
            />
        </div>
    );
};
