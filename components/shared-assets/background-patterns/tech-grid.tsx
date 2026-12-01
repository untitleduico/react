"use client";

import type { SVGProps } from "react";
import { useId } from "react";
import { cx } from "@/utils/cx";

type TechGridSize = "sm" | "md";
type DotColor = "a" | "b" | "c";

/** The colour of each dot letter in the tiles below. */
const dotColors: Record<DotColor, string> = {
    a: "stroke-utility-neutral-50",
    b: "stroke-utility-neutral-200",
    c: "stroke-utility-neutral-100",
};

/**
 * One 960×720 tile of dots per size. Every string is a row and every character a dot;
 * the letter picks the colour of the dot. `pitch` is the distance between two dots.
 */
const tiles: Record<TechGridSize, { pitch: number; rows: string[] }> = {
    sm: {
        pitch: 12,
        rows: [
            "aabcbbcbbaaaaabcccbbbbbacaaaaabcbabbacbaabaabaacccacaabcbbcbbaaaaabcccbbbbbaccbb",
            "aaaaaaccaacbccaaabbcabbabbbcbacccaaabbbcaccacacaaccaaaaaaaccaacbccaaabbcabbaabca",
            "aaaccaccabbcbaaacccabccacbccbbbbbabbbcbacabcaabcaaaaaaaccaccabbcbaaacccabccacaca",
            "bbabbcabccaccbbcabbababcbabcbaabccbccbbcbcbcabcabccabbabbcabccaccbbcabbababccabb",
            "bacbbbbcaacbabcbcacacbcaccabaaaabcaaabbbbbcacacbcbbcbacbbbbcaacbabcbcacacbcaccaa",
            "bbaabaababcacbcaacbaacacaaaaacabbbaacabababccaacaaabbbaabaababcacbcaacbaacacccab",
            "caabbccaaabbcbcbbcacabcabaaaacababcaacaacbcaabbacbbbcaabbccaaabbcbcbbcacabcaacca",
            "ccccacbbaacbccaaabababbcccccbacbccccccbbbbbbccaacbccccccacbbaacbccaaabababbcaaba",
            "cacbaccbabaaccacacbbbbaabcababaccccbaccbbcaaccbacbaacacbaccbabaaccacacbbbbaaccaa",
            "ccccbbbcabbabcacbcabbaaaaabbbcbabbbcaacacbbcabcbabcaccccbbbcabbabcacbcabbaaabacb",
            "abcbacbcababcbabccbacacccccaabaccacbabcacabaccbbbccbabcbacbcababcbabccbacaccacab",
            "ccacbbaabbbabcccacacbacbcccccccaabbcbaabbbbabbaccbacccacbbaabbbabcccacacbacbcbbc",
            "cbccbcaacbbcaabbbbbababbbbcabbbbcccbbaacacbbcaabcbbacbccbcaacbbcaabbbbbababbcacb",
            "ccaabbbabbaaaccaacaabcaacacaacbbaaccccaaacccbbaacaaaccaabbbabbaaaccaacaabcaabbcc",
            "baabcbcabcccbcbcaccbcbcccbabcbbcaaacaabbbbaacbacccbbbaabcbcabcccbcbcaccbcbcccaac",
            "acccaacbbaccbccbaaccabbabcbccbaccaabcacccaaccabacabcacccaacbbaccbccbaaccabbaccab",
            "babacbbacabcbbacccacccaccabcbbacbacaaaabccaacbcabacbbabacbbacabcbbacccacccacaaaa",
            "caabbbccbbccbccbaacbcccacbcbcabcbaaabcbbbabbacccbabacaabbbccbbccbccbaacbcccacbba",
            "abbabcabbbcbaccaabbbcacbaabcbaaacaaabbacccccbccacccaabbabcabbbcbaccaabbbcacbaabc",
            "ccbaabcbaabbabacbbbaaaabcaacbbacbbccbcbbabacaabcabbbccbaabcbaabbabacbbbaaaabbcba",
            "acabcbbabcbabcbcabbaaaacaacaaabbbcacbbcbabcacccbccbcacabcbbabcbabcbcabbaaaacbcca",
            "cbabaaabccbacbccbcaaaacaacccbbcbabbabaabbabbbabbacaacbabaaabccbacbccbcaaaacacbac",
            "bcacbcbccacaacabcbcaacacabcbaaacacbbbbabbcacbcabcaccbcacbcbccacaacabcbcaacacabbc",
            "cbbcabbcbaccbbabcbcbccabbcbaacbccbbabcacbbcaacbacacbcbbcabbcbaccbbabcbcbccababac",
            "cbcabbbbabbabacabaabbaaacaaaaabcbabbacbaabaabaacccacaabcbbcbbaaaaabcccbbbbbabcca",
            "babcababcbccbbcbcbbcbccabbbcbacccaaabbbcaccacacaaccaaaaaaaccaacbccaaabbcabbaccbc",
            "bbaccaabcbcabbabcbbcbcaccbccbbbbbabbbcbacabcaabcaaaaaaaccaccabbcbaaacccabccaabcb",
            "baacabacaacabcaaaaabaaacbabcbaabccbccbbcbcbcabcabccabbabbcabccaccbbcabbababcbbba",
            "cacabaccbcbbacaaaaccacbaccabaaaabcaaabbbbbcacacbcbbcbacbbbbcaacbabcbcacacbcabbbb",
            "caccaacababbaabbbbcabcaaaaaaacabbbaacabababccaacaaabbbaabaababcacbcaacbaacacaacb",
            "bcccaabcbccacacabaabcacbbaaaacababcaacaacbcaabbacbbbcaabbccaaabbcbcbbcacabcaccba",
            "caababcacabbcccacbbbacccccccbacbccccccbbbbbbccaacbccccccacbbaacbccaaabababbcccab",
            "cabbabccbbaacaacbbaccaaabcababaccccbaccbbcaaccbacbaacacbaccbabaaccacacbbbbaabbcc",
            "abaacaaaaacabccbababcaabaabbbcbabbbcaacacbbcabcbabcaccccbbbcabbabcacbcabbaaaabbc",
            "abcacaaacccbaaaaabcbacbbcccaabaccacbabcacabaccbbbccbabcbacbcababcbabccbacaccaabc",
            "baabccacabcccbbcaaccbccbcccccccaabbcbaabbbbabbaccbacccacbbaabbbabcccacacbacbaabb",
            "acbcbbacabbbbcbcbabccababbcabbbbcccbbaacacbbcaabcbbacbccbcaacbbcaabbbbbababbaccc",
            "abbccbacababbbcbabbbababcacaacbbaaccccaaacccbbaacaaaccaabbbabbaaaccaacaabcaaaacc",
            "aaccccbbcbabaccbcbbaacbacbabcbbcaaacaabbbbaacbacccbbbaabcbcabcccbcbcaccbcbccaabb",
            "bcbbabbccbacacabbaabbccabcbccbaccaabcacccaaccabacabcacccaacbbaccbccbaaccabbabbbb",
            "abcaaccaacbacbacbbcbcbabcabcbbacbacaaaabccaacbcabacbbabacbbacabcbbacccacccacacba",
            "aababbcccbcccaaaabcbccbccbcbcabcbaaabcbbbabbacccbabacaabbbccbbccbccbaacbcccaacac",
            "aaabcbcacbcccacbabcccbbbaabcbaaacaaabbacccccbccacccaabbabcabbbcbaccaabbbcacbbabb",
            "ccccaaabbacbabaaaababcbccaacbbacbbccbcbbabacaabcabbbccbaabcbaabbabacbbbaaaabacab",
            "acccbacbaabcbbbcabccabccaacaaabbbcacbbcbabcacccbccbcacabcbbabcbabcbcabbaaaacabcb",
            "ccabaccbbccacbccababbcaaacccbbcbabbabaabbabbbabbacaacbabaaabccbacbccbcaaaacacaaa",
            "cbbbcaabacbbaaabcaabcbbaabcbaaacacbbbbabbcacbcabcaccbcacbcbccacaacabcbcaacaccbca",
            "baacccaccacbacbbabbaabccbcbaacbccbbabcacbbcaacbacacbcbbcabbcbaccbbabcbcbccabbaab",
            "aaaabcbabbacbaabaabaacccbccaababcaacaacbaacaaabbacbbaacaabcbbabaabcccaaacbacccbb",
            "bcbacccaaabbbcaccacacaacccbcbabacccacacaacacaacbccccaabcbaacbabaccabbaabcacaabca",
            "ccbbbbbabbbcbacabcaabcaaabcbbcbababacacbcabcacbabacacabcacabababcccbabccaaaacaca",
            "bcbaabccbccbbcbcbcabcabcbbbabbbbccacabbcabaaaabbbbaaabcbcaabcbbaaabccacccbcbcabb",
            "abaaaabcaaabbbbbcacacbcbbbbbcbabbbbabaaccbbbbcabcbcbbcabbcacababcabbabcbcacbccaa",
            "aaacabbbaacabababccaacaaaacbbacbccaccaacbbcbbaabaacbbabbcaaabbbabaaccbccccbaccab",
            "aaacababcaacaacbcaabbacbccbaacccccbaabcccababccccbabcacbbcaaabccbaccbbaccbbbacca",
            "ccbacbccccccbbbbbbccaacbccabbcbbacbcccacaaaabbabacabbabccbcccaabccaababccccaaaba",
            "ababaccccbaccbbcaaccbacbbbccabbcaaabbaaacccacbcccbccaacabccaaaacbcabbbabbcabccaa",
            "bbbcbabbbcaacacbbcabcbababbcbcabcbaabcbabccccaccacabbaacbacbaccaaaccbbbcbbaabacb",
            "caabaccacbabcacabaccbbbcaabcabbbccbbcaababacbccccbbacaabaaacacaaccbcbbbbcbcaacab",
            "cccccaabbcbaabbbbabbaccbaabbbcababcaaacabbacbbbabcbaabbabbcbaaaabccabbccbacacbbc",
        ],
    },
    md: {
        pitch: 16,
        rows: [
            "bbaacaabcbbabaabcccaaacbacbcbcabbbbabbabacabaabbaaccbbcacabb",
            "cccaabcbaacbabaccabbaabcaacbbabcababcbccbbcbcbbcbcbabcacaaac",
            "cacacabcacabababcccbabccacababbaccaabcbcabbabcbbcbabcacabbcb",
            "aaaaaabcbcaabcbbaaabccacccacacbaacabacaacabcaaaaabaaacabbbcb",
            "cbcbcbbcabbcacababcabbabcaaacbccacabaccbcbbacaaaacacbcccaabb",
            "bcacbcbbabbcaaabbbabaaccbcacbaaacaccaacababbaabbbbabbccccaba",
            "ccccbaabcacbbcaaabccbaccbcabcaaccbcccaabcbccacacabbcabbbacca",
            "baccbbbabbabccbcccaabccaaaabcacbcccaababcacabbcccacabccbaaab",
            "babccccaccaacabccaaaacbcacbbbaccccbcabbabccbbaacaaabbcbcbccc",
            "bbbabbcababbaacbacbaccaaacbbaccaaabcabaacaaaaacabcbacbacbcbb",
            "ccbbbcbbaabacaabaaacacaaccbababcaabbcabcacaaacccbabcbccbbaba",
            "cbcbbbbcbcabaabbabbcbaaaaaaaabcbacbbabbaabccacabccbbcaabbcac",
            "bccabbccbacacaaabcccccbabcbbcaaccbccbabacbcbbacabbccabcbacba",
            "abcabcbcabcccbbbcbcacacbabbcbcbabccabacbabbccbacababcbccaaba",
            "cababcbbbabacbbcaccaabbbaabbbcbabbbababbbaaccccbbcaacabcacba",
            "accbabcbbcbbaaabaaccabacababaccbcbbaacbaabbcbbabbcacbbacaaaa",
            "cbbbbabbbccaababcbbcabcbbcbacacabbaabbccacaabcaaccaabacacbbb",
            "cbccbcbbccbaaabbcbcbaaabcaacbacbacbbcbcbabcbaababbccbcbacccb",
            "ccabcccbcbcacacaacbacaccbcccbcccaaaabcbccbcabaaabcabcbbcbcab",
            "babcabcaacabbccccbcccbbcabcacbcccacbabcccbbbbccccccbccccbacc",
            "aaccbbaaccbcabaacabcbaaacaaabbacbabaaaababcbccaacccabcacbbaa",
            "ababbcacbcbcccbcacbcababbcbacbaabcbbbcabccabccccccbbbcabacca",
            "cbcccccaaaaaaccabbacbabcbabaccbbccacbccababbcaacccbcaacccbbb",
            "aaacacbbaaaacacacaaacbccbbbbcaabacbbaaabcaabcbbacccbaaabccbb",
            "baccbbccbbbbbbcbaabbaacccbaacccaccacbacbbabbaabcccaccbabaacb",
            "acaabcbbcbbaaaaabcccbbbbbcaaaaabcbabbacbaabaabaaccacaabcbbcb",
            "acaaaaaaaccaacbccaaabbcabcbbbcbacccaaabbbcaccacacaacaaaaaaac",
            "baaaaaaccaccabbcbaaacccabaccbccbbbbbabbbcbacabcaabbaaaaaacca",
            "ccacabbabbcabccaccbbcabbacaababcbaabccbccbbcbcbcabccacabbabb",
            "babcbcbacbbbbcaacbabcbcaccabcccabaaaabcaaabbbbbcacbabcbcbacb",
            "acbcaabbbaabaababcacbcaacacbcbaaaaacabbbaacabababcacbcaabbba",
            "baacacbbcaabbccaaabbcbcbbcaacaabaaaacababcaacaacbcbaacacbbca",
            "cacabcaccccccacbbaacbccaaaabbacbccccbacbccccccbbbbcacabcaccc",
            "abababbcaacacbaccbabaaccabbccaacbbcababaccccbaccbbabababbcaa",
            "cacbbbbaacaccccbbbcabbabccaaccbacbaabbbcbabbbcaacacacbbbbaac",
            "acbcabbaaacbabcbacbcababccbbcabcbabcccaabaccacbabcacbcabbaaa",
            "babccbacaccacccacbbaabbbaacabaccbbbccccccccaabbcbababccbacac",
            "bcccacacbacbbacbccbcaacbbabbbbabbaccbbbcabbbbcccbbbcccacacba",
            "caabbbbbababbaaccaabbbabbaacacbbcaabcbcacaacbbaacccaabbbbbab",
            "aaaccaacaabcaabbbaabcbcabccaaacccbbaacacbabcbbcaaaaaaccaacaa",
            "cccbcbcaccbcbccbcacccaacbcaabbbbaacbacccbcbccbaccacccbcbcacc",
            "baccbccbaaccabbacbbabacbbabcacccaaccabacacabcbbacbbaccbccbaa",
            "acabcbbacccacccacbacaabbbacaaaabccaacbcabacbcbcabcacabcbbacc",
            "ccbbccbccbaacbcccacaabbabbaaabcbbbabbacccbaaabcbaaccbbccbccb",
            "cabbbcbaccaabbbcacbbbccbaacaaabbacccccbccacccaacbbcabbbcbacc",
        ],
    },
};

/** Builds one path per colour. A zero-length segment with a round cap draws a dot, so a tile is three paths instead of thousands of circles. */
const getTilePaths = ({ pitch, rows }: (typeof tiles)[TechGridSize]) => {
    const paths: Record<DotColor, string> = { a: "", b: "", c: "" };

    rows.forEach((row, rowIndex) => {
        for (let columnIndex = 0; columnIndex < row.length; columnIndex++) {
            paths[row[columnIndex] as DotColor] += `M${pitch / 2 + columnIndex * pitch} ${pitch / 2 + rowIndex * pitch}h0`;
        }
    });

    return paths;
};

const tilePaths: Record<TechGridSize, Record<DotColor, string>> = {
    sm: getTilePaths(tiles.sm),
    md: getTilePaths(tiles.md),
};

/**
 * A grid of dots in three shades of gray that fades out towards the bottom and the sides.
 * Pass a `[mask-image:…]` class to replace the fade.
 */
export const TechGrid = (props: Omit<SVGProps<SVGSVGElement>, "size"> & { size?: TechGridSize }) => {
    const { size = "md", className } = props;
    const tileId = useId();

    return (
        <svg
            width="1920"
            height="1440"
            viewBox="0 0 1920 1440"
            fill="none"
            className={cx(
                "[mask-image:radial-gradient(52.08%_100%_at_50%_0%,black,transparent_95.3%)] [mask-size:75%_100%] [mask-position:center] [mask-repeat:no-repeat]",
                className,
            )}
        >
            <defs>
                <g id={tileId} strokeWidth="6" strokeLinecap="round">
                    {(Object.keys(dotColors) as DotColor[]).map((color) => (
                        <path key={color} d={tilePaths[size][color]} className={dotColors[color]} />
                    ))}
                </g>
            </defs>
            <use href={`#${tileId}`} />
            <use href={`#${tileId}`} x="960" />
            <use href={`#${tileId}`} y="720" />
            <use href={`#${tileId}`} x="960" y="720" />
        </svg>
    );
};
