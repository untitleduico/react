import type { FC } from "react";
import * as Demos from "./illustrations.demo";

export default {
    title: "Shared Assets/Illustrations",
    decorators: [
        (Story: FC) => (
            <div className="flex min-h-screen items-start bg-primary p-8">
                <Story />
            </div>
        ),
    ],
};

export const Box = () => <Demos.BoxIllustrationDemo />;

export const Cloud = () => <Demos.CloudIllustrationDemo />;

export const Documents = () => <Demos.DocumentsIllustrationDemo />;

export const CreditCard = () => <Demos.CreditCardIllustrationDemo />;
CreditCard.storyName = "Credit card";

export const StackedCardsUp = () => <Demos.StackedCardsUpIllustrationDemo />;
StackedCardsUp.storyName = "Stacked cards up";

export const StackedCardsDown = () => <Demos.StackedCardsDownIllustrationDemo />;
StackedCardsDown.storyName = "Stacked cards down";

export const Messages = () => <Demos.MessagesIllustrationDemo />;

export const Calendar = () => <Demos.CalendarIllustrationDemo />;

export const Chart = () => <Demos.ChartIllustrationDemo />;

export const Image = () => <Demos.ImageIllustrationDemo />;
