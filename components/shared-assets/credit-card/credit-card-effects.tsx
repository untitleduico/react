import type { CSSProperties } from "react";

/** Where the light is over the card, as a percentage of its width and height. `useCardLight` moves it with the pointer. */
export const lightX = "calc(var(--card-x, 0.3) * 100%)";
export const lightY = "calc(var(--card-y, 0.15) * 100%)";

const WATERMARK_FONT_SIZE = 4.5;
/** The width of one letter of the watermark with its spacing, as a share of the font size. */
const WATERMARK_LETTER_WIDTH = 0.86;
const WATERMARK_GAP = 6;
const WATERMARK_LINE_HEIGHT = 8;
/** The print is drawn this many times larger and scaled down, so that browsers with a smallest font size leave it alone. */
const WATERMARK_DRAW_SCALE = 10;

/** A band of light across the card at the light's position. The watermark shows where the light passes over it. */
const lightBand: CSSProperties = {
    maskImage: `linear-gradient(115deg, transparent calc(${lightX} - 26%), #000 ${lightX}, transparent calc(${lightX} + 26%))`,
    WebkitMaskImage: `linear-gradient(115deg, transparent calc(${lightX} - 26%), #000 ${lightX}, transparent calc(${lightX} + 26%))`,
};

/** The size of the card before it is scaled, in pixels. */
const CARD = { width: 316, height: 190 };

/** The colors of a hologram. */
const SPECTRUM = ["#ff6fa5", "#ffc46b", "#f6f58a", "#7dfdb0", "#6fe0ff", "#a093ff", "#ff7fdc"];
/** The spectrum the given number of times over, ending on the color it starts with. */
const repeatSpectrum = (repeats: number) => [...Array.from({ length: repeats }, () => SPECTRUM).flat(), SPECTRUM[0]];
const toSpectrum = (angle: number, repeats: number) => `linear-gradient(${angle}deg, ${repeatSpectrum(repeats).join(", ")})`;
const spectrum = toSpectrum(115, 3);

/** The colors of foil in strong light: for thin print and small shapes, where the softer spectrum of the lettering would wash out. */
export const VIVID_SPECTRUM = ["#ff3d7f", "#ffae1f", "#f2ee3a", "#2dfc8a", "#22d3ff", "#7c6bff", "#ff4fd8"];
/** How many times the spectrum runs across the foil. */
const WATERMARK_REPEATS = 5;
/** The foil of the watermark is three cards wide, and slides by two card widths as the light crosses the card. */
const watermarkFoilStyle: CSSProperties = { transform: `translateX(calc(var(--card-x, 0.3) * ${-2 * CARD.width}px))` };

interface WatermarkPatternProps {
    /** Base for the ids of the pattern, its mask and its foil. */
    id: string;
    /** The text to repeat across the card. */
    text: string;
}

/**
 * A text repeated across the card in holographic foil, in small print that runs from the top left to the bottom right. It is barely there at rest. Where the light falls on it,
 * it shows in the colors of the foil, which change as the light moves.
 */
export const WatermarkPattern = ({ id, text }: WatermarkPatternProps) => {
    // The pattern needs the width of the text before the browser has drawn it, so the text is set to a width worked out from its length.
    const textLength = Math.max(text.length, 1) * WATERMARK_FONT_SIZE * WATERMARK_LETTER_WIDTH;
    const width = textLength + WATERMARK_GAP;
    const height = WATERMARK_LINE_HEIGHT * 2;
    const baseline = WATERMARK_LINE_HEIGHT * 0.75;
    const line = {
        textLength: textLength * WATERMARK_DRAW_SCALE,
        lengthAdjust: "spacingAndGlyphs" as const,
        fontSize: WATERMARK_FONT_SIZE * WATERMARK_DRAW_SCALE,
        fontWeight: 500,
        fill: "currentColor",
    };
    /** A line of the print at a position in card pixels. */
    const at = (x: number, y: number) => ({ ...line, x: x * WATERMARK_DRAW_SCALE, y: y * WATERMARK_DRAW_SCALE });
    const stops = [...Array.from({ length: WATERMARK_REPEATS }, () => VIVID_SPECTRUM).flat(), VIVID_SPECTRUM[0]];

    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-white uppercase">
            <svg className="absolute inset-0 size-full opacity-[0.07]">
                <defs>
                    {/* Two lines, the second one shifted by half a repeat */}
                    <pattern id={`${id}-watermark`} width={width} height={height} patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
                        <g transform={`scale(${1 / WATERMARK_DRAW_SCALE})`}>
                            <text {...at(0, baseline)}>{text}</text>
                            <text {...at(-width / 2, baseline + WATERMARK_LINE_HEIGHT)}>{text}</text>
                            <text {...at(width / 2, baseline + WATERMARK_LINE_HEIGHT)}>{text}</text>
                        </g>
                    </pattern>
                    {/* The letters, as the shape that the foil shows through */}
                    <mask id={`${id}-letters`} maskUnits="userSpaceOnUse" x="0" y="0" width={CARD.width} height={CARD.height}>
                        <rect width={CARD.width} height={CARD.height} fill={`url(#${id}-watermark)`} />
                    </mask>
                    <linearGradient id={`${id}-foil`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={3 * CARD.width} y2="0" gradientTransform="rotate(25)">
                        {stops.map((color, index) => (
                            // eslint-disable-next-line react/no-array-index-key -- the colors repeat, so only the position tells the stops apart
                            <stop key={index} offset={index / (stops.length - 1)} stopColor={color} />
                        ))}
                    </linearGradient>
                </defs>
                <rect width="100%" height="100%" fill={`url(#${id}-watermark)`} />
            </svg>

            <svg style={lightBand} className="absolute inset-0 size-full opacity-75">
                <g mask={`url(#${id}-letters)`}>
                    <rect style={watermarkFoilStyle} x="0" y={-CARD.height} width={3 * CARD.width} height={3 * CARD.height} fill={`url(#${id}-foil)`} />
                </g>
            </svg>
        </div>
    );
};

const foilStyle: CSSProperties = {
    backgroundImage: [
        // Straight under the light the foil mirrors it, which washes the colors out to white
        `radial-gradient(circle 90px at ${lightX} ${lightY}, rgb(255 255 255 / 0.95), rgb(255 255 255 / 0))`,
        // Fine lines across the spectrum, like the grating of a hologram
        "repeating-linear-gradient(25deg, rgb(255 255 255 / 0) 0, rgb(255 255 255 / 0) 1.5px, rgb(255 255 255 / 0.3) 2px, rgb(255 255 255 / 0) 2.5px)",
        // A second spectrum that slides the other way, so the colors change with the angle and not only with the position
        toSpectrum(40, 2),
        spectrum,
    ].join(","),
    backgroundBlendMode: "normal, normal, soft-light, normal",
    backgroundSize: "auto, auto, 300% 300%, 260% 260%",
    backgroundPosition: `0 0, 0 0, calc(100% - ${lightX}) ${lightY}, ${lightX} ${lightY}`,
};

const sheenStyle: CSSProperties = {
    backgroundImage: spectrum,
    backgroundSize: "260% 260%",
    backgroundPosition: `${lightX} ${lightY}`,
    maskImage: `radial-gradient(circle 150px at ${lightX} ${lightY}, #000, transparent)`,
    WebkitMaskImage: `radial-gradient(circle 150px at ${lightX} ${lightY}, #000, transparent)`,
};

/** A faint spectrum on the surface of the holographic theme, around the light. Rendered below the card's content. */
export const HolographicSheen = () => <div aria-hidden="true" style={sheenStyle} className="pointer-events-none absolute inset-0 opacity-15" />;

/**
 * Turns everything white below it into holographic foil: it multiplies the card with a spectrum that slides as the light moves.
 * The black surface of the card stays black. Rendered above the card's content.
 */
export const HolographicFoil = () => <div aria-hidden="true" style={foilStyle} className="pointer-events-none absolute inset-0 mix-blend-multiply" />;

/** The color of the luminous ink of the glow theme. Set `--card-ink` on the card to change it. */
const INK = "var(--card-ink, #3ef6b6)";

/**
 * The glow of luminous ink in the dark: a tight halo in the color of the ink and a wider, fainter one around it.
 * The ink keeps its own color: it gives off light, it isn't lit.
 */
export const inkGlow = [
    `drop-shadow(0 0 0.5px color-mix(in srgb, ${INK} 55%, transparent))`,
    `drop-shadow(0 0 4px color-mix(in srgb, ${INK} 30%, transparent))`,
].join(" ");
