import type { FC } from "react";
import * as CreditCardComponents from "./credit-card.demo";

export default {
    title: "Shared Assets/Miscellaneous assets/Credit Card",
    decorators: [
        (Story: FC) => (
            <div className="flex min-h-screen items-start bg-secondary p-8">
                <Story />
            </div>
        ),
    ],
};

export const CreditCardStory = () => <CreditCardComponents.CreditCards />;
CreditCardStory.storyName = "Credit card";

export const CreditCardDefault = () => <CreditCardComponents.CreditCardDefault />;
CreditCardDefault.storyName = "Credit card default";

export const CreditCardGrayLight = () => <CreditCardComponents.CreditCardGrayLight />;
CreditCardGrayLight.storyName = "Credit card gray light";

export const CreditCardGrayDark = () => <CreditCardComponents.CreditCardGrayDark />;
CreditCardGrayDark.storyName = "Credit card gray dark";

export const CreditCardBrand = () => <CreditCardComponents.CreditCardBrand />;
CreditCardBrand.storyName = "Credit card brand";

export const CreditCardGold = () => <CreditCardComponents.CreditCardGold />;
CreditCardGold.storyName = "Credit card gold";

export const CreditCardSilver = () => <CreditCardComponents.CreditCardSilver />;
CreditCardSilver.storyName = "Credit card silver";

export const CreditCardMetal = () => <CreditCardComponents.CreditCardMetal />;
CreditCardMetal.storyName = "Credit card metal";

export const CreditCardTitanium = () => <CreditCardComponents.CreditCardTitanium />;
CreditCardTitanium.storyName = "Credit card titanium";

export const CreditCardWatermark = () => <CreditCardComponents.CreditCardWatermark />;
CreditCardWatermark.storyName = "Credit card watermark";

export const CreditCardHolographic = () => <CreditCardComponents.CreditCardHolographic />;
CreditCardHolographic.storyName = "Credit card holographic";

export const CreditCardHologram = () => <CreditCardComponents.CreditCardHologram />;
CreditCardHologram.storyName = "Credit card hologram";

export const CreditCardGlow = () => <CreditCardComponents.CreditCardGlow />;
CreditCardGlow.storyName = "Credit card glow";

export const CreditCardLightEffects = () => <CreditCardComponents.CreditCardLightEffects />;
CreditCardLightEffects.storyName = "Credit cards with light effects";

export const CreditCardGlass = () => <CreditCardComponents.CreditCardGlass />;
CreditCardGlass.storyName = "Credit card glass";

export const CreditCardLiquidGlass = () => <CreditCardComponents.CreditCardLiquidGlass />;
CreditCardLiquidGlass.storyName = "Credit card liquid glass";

export const BalanceCardDefault = () => <CreditCardComponents.BalanceCardDefault />;
BalanceCardDefault.storyName = "Balance card default";

export const BalanceCardGrayLight = () => <CreditCardComponents.BalanceCardGrayLight />;
BalanceCardGrayLight.storyName = "Balance card gray light";

export const BalanceCardGrayDark = () => <CreditCardComponents.BalanceCardGrayDark />;
BalanceCardGrayDark.storyName = "Balance card gray dark";

export const BalanceCardBrand = () => <CreditCardComponents.BalanceCardBrand />;
BalanceCardBrand.storyName = "Balance card brand";

export const BalanceCardGold = () => <CreditCardComponents.BalanceCardGold />;
BalanceCardGold.storyName = "Balance card gold";

export const BalanceCardSilver = () => <CreditCardComponents.BalanceCardSilver />;
BalanceCardSilver.storyName = "Balance card silver";

export const BalanceCardMetal = () => <CreditCardComponents.BalanceCardMetal />;
BalanceCardMetal.storyName = "Balance card metal";

export const BalanceCardGlass = () => <CreditCardComponents.BalanceCardGlass />;
BalanceCardGlass.storyName = "Balance card glass";

export const BalanceCardLiquidGlass = () => <CreditCardComponents.BalanceCardLiquidGlass />;
BalanceCardLiquidGlass.storyName = "Balance card liquid glass";

export const CreditCardCustomization = () => <CreditCardComponents.CreditCardCustomization />;
CreditCardCustomization.storyName = "Customization";

export const CreditCardLogos = () => <CreditCardComponents.CreditCardLogos />;
CreditCardLogos.storyName = "Logos";

export const CreditCardDetails = () => <CreditCardComponents.CreditCardDetails />;
CreditCardDetails.storyName = "Details";

export const CreditCardSizes = () => <CreditCardComponents.CreditCardSizes />;
CreditCardSizes.storyName = "Sizes";
