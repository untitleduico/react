/** One stop of a gradient: its offset from 0 to 1, its color and its opacity. */
export type GradientStop = [offset: number, color: string, opacity?: number];

/** The colors of the gold and silver finishes of the chip, the logo and the PayPass icon. */
export const metals = {
    gold: {
        chip: {
            fill: [
                [0, "#DAC48E"],
                [0.45, "#FBEEAC"],
                [0.7, "#CAB378"],
                [1, "#EBD89C"],
            ] as GradientStop[],
            stroke: "#4A3508",
            // The top left inner shadow of the gold chip has no opacity in Figma.
            highlightOpacity: 0,
            shade: "#332105",
            shadeOpacity: 0.36,
            grooveHighlight: "#FFF6D6",
            grooveHighlightClassName: "mix-blend-screen",
        },
        paypass: [
            [0, "#E6D396"],
            [0.45, "#FDF6BA"],
            [0.7, "#D8C288"],
            [1, "#FBF0B4"],
        ] as GradientStop[],
        visa: [
            [0, "#D3BD85"],
            [0.35, "#F9EBA9"],
            [0.55, "#C9B277"],
            [0.8, "#FBF0B4"],
            [1, "#D7C28A"],
        ] as GradientStop[],
        mastercardLeft: [
            [0, "#DAC48E"],
            [0.45, "#FBEEAC"],
            [0.7, "#CAB378"],
            [1, "#EBD89C"],
        ] as GradientStop[],
        mastercardRight: [
            [0, "#FBF0B4"],
            [0.45, "#E6D396"],
            [0.7, "#FDF6BA"],
            [1, "#D8C288"],
        ] as GradientStop[],
        stroke: "#6B5117",
        shade: "#4A3508",
    },
    silver: {
        chip: {
            fill: [
                [0, "#D9D9D9"],
                [0.45, "#F2F2F2"],
                [0.7, "#C4C4C4"],
                [1, "#E4E4E4"],
            ] as GradientStop[],
            stroke: "#2F2F2F",
            highlightOpacity: 0.6,
            shade: "#1C1C1C",
            shadeOpacity: 0.32,
            grooveHighlight: "#FFFFFF",
            grooveHighlightClassName: undefined,
        },
        paypass: [
            [0, "#E0E0E0"],
            [0.45, "#FAFAFA"],
            [0.7, "#D2D2D2"],
            [1, "#F7F7F7"],
        ] as GradientStop[],
        visa: [
            [0, "#C8C8C8"],
            [0.35, "#EFEFEF"],
            [0.55, "#BDBDBD"],
            [0.8, "#F5F5F5"],
            [1, "#CFCFCF"],
        ] as GradientStop[],
        mastercardLeft: [
            [0, "#D9D9D9"],
            [0.45, "#F2F2F2"],
            [0.7, "#C4C4C4"],
            [1, "#E4E4E4"],
        ] as GradientStop[],
        mastercardRight: [
            [0, "#F7F7F7"],
            [0.45, "#E0E0E0"],
            [0.7, "#FAFAFA"],
            [1, "#D2D2D2"],
        ] as GradientStop[],
        stroke: "#737373",
        shade: "#2F2F2F",
    },
};

/** White gradients of the glass finishes. */
export const glassFills = {
    chip: [
        [0, "white", 0.18],
        [0.45, "white", 0.1],
        [0.7, "white", 0.05],
        [1, "white", 0.12],
    ] as GradientStop[],
    paypass: [
        [0, "white", 0.16],
        [0.4, "white", 0.28],
        [0.7, "white", 0.1],
        [1, "white", 0.2],
    ] as GradientStop[],
    visa: [
        [0, "white", 0.45],
        [0.35, "white", 0.7],
        [0.55, "white", 0.35],
        [0.8, "white", 0.65],
        [1, "white", 0.45],
    ] as GradientStop[],
    mastercardLeft: [
        [0, "white", 0.14],
        [0.45, "white", 0.26],
        [0.7, "white", 0.08],
        [1, "white", 0.18],
    ] as GradientStop[],
    mastercardRight: [
        [0, "white", 0.22],
        [0.4, "white", 0.12],
        [0.75, "white", 0.34],
        [1, "white", 0.14],
    ] as GradientStop[],
};

/**
 * Figma's glass effect lights the edges that face its light, which comes from the top left at 29.4° from vertical.
 * The liquid glass finish approximates that with a white inside stroke that fades along the same axis.
 */
export const liquidRim: GradientStop[] = [
    [0, "white", 1],
    [0.1, "white", 1],
    [0.3, "white", 0],
    [0.7, "white", 0],
    [0.9, "white", 1],
    [1, "white", 1],
];

export const liquidRimChip: GradientStop[] = [
    [0, "white", 1],
    [0.17, "white", 0.58],
    [0.83, "white", 0.58],
    [1, "white", 1],
];
