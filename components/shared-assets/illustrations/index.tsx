import { BoxIllustration } from "./box";
import { CalendarIllustration } from "./calendar";
import { ChartIllustration } from "./chart";
import { CloudIllustration } from "./cloud";
import { CreditCardIllustration } from "./credit-card";
import { DocumentsIllustration } from "./documents";
import type { IllustrationProps } from "./illustration-frame";
import { ImageIllustration } from "./image";
import { MessagesIllustration } from "./messages";
import { StackedCardsDownIllustration } from "./stacked-cards-down";
import { StackedCardsUpIllustration } from "./stacked-cards-up";

export type { IllustrationProps };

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

export const Illustration = ({
    type,
    ...props
}: IllustrationProps & {
    /** Which illustration to draw. */
    type: keyof typeof types;
}) => {
    const Component = types[type];

    return <Component {...props} />;
};
