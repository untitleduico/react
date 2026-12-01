"use client";

import type { HTMLAttributes } from "react";
import { BoxIllustration } from "./box";
import { CalendarIllustration } from "./calendar";
import { ChartIllustration } from "./chart";
import { CloudIllustration } from "./cloud";
import { CreditCardIllustration } from "./credit-card";
import { DocumentsIllustration } from "./documents";
import { ImageIllustration } from "./image";
import { MessagesIllustration } from "./messages";
import { StackedCardsDownIllustration } from "./stacked-cards-down";
import { StackedCardsUpIllustration } from "./stacked-cards-up";

const types = {
    box: BoxIllustration,
    cloud: CloudIllustration,
    documents: DocumentsIllustration,
    "credit-card": CreditCardIllustration,
    "stacked-cards-up": StackedCardsUpIllustration,
    "stacked-cards-down": StackedCardsDownIllustration,
    messages: MessagesIllustration,
    calendar: CalendarIllustration,
    chart: ChartIllustration,
    image: ImageIllustration,
};

export interface IllustrationProps extends HTMLAttributes<HTMLDivElement> {
    /**
     * The size of the illustration.
     * @default "md"
     */
    size?: "sm" | "md";
    /** Classes applied to the inline `svg` itself, for overriding its stroke or fill. */
    svgClassName?: string;
    /** Classes applied to the badge that holds `children`, the icon floating over the illustration. */
    childrenClassName?: string;
}

export const Illustration = (
    props: IllustrationProps & {
        /** Which illustration to draw. */
        type: keyof typeof types;
    },
) => {
    const { type } = props;

    const Component = types[type];

    return <Component {...props} />;
};
