import type { ReactNode } from "react";
import { CreditCard } from "./credit-card";

/** The glass themes are translucent, so their demos sit on a dark backdrop. */
const DarkBackdrop = ({ children }: { children: ReactNode }) => (
    <div className="flex items-center justify-center rounded-2xl bg-neutral-950 p-8">{children}</div>
);

export const CreditCardExample = () => (
    <div className="flex items-center justify-center">
        <CreditCard type="credit-card" theme="default" company="Untitled UI" cardNumber="8106 5064 2240 8248" cardHolder="Olivia Rhye" cardExpiration="06/28" />
    </div>
);

export const CreditCards = () => (
    <div className="flex w-174 shrink-0 flex-col">
        <div className="grid grid-cols-2 gap-x-8 gap-y-4 p-4">
            <CreditCard theme="default" />
            <CreditCard type="balance-card" theme="default" />
            <CreditCard theme="gray-light" />
            <CreditCard type="balance-card" theme="gray-light" />
            <CreditCard theme="gray-dark" />
            <CreditCard type="balance-card" theme="gray-dark" />
            <CreditCard theme="brand" />
            <CreditCard type="balance-card" theme="brand" />
            <CreditCard theme="gold" />
            <CreditCard type="balance-card" theme="gold" />
            <CreditCard theme="silver" />
            <CreditCard type="balance-card" theme="silver" />
            <CreditCard theme="metal" />
            <CreditCard type="balance-card" theme="metal" />
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-4 bg-neutral-950 p-4">
            <CreditCard theme="glass" />
            <CreditCard type="balance-card" theme="glass" />
            <CreditCard theme="liquid-glass" />
            <CreditCard type="balance-card" theme="liquid-glass" />
        </div>
    </div>
);

// Credit cards
export const CreditCardDefault = () => (
    <div className="flex items-center justify-center">
        <CreditCard theme="default" />
    </div>
);

export const CreditCardGrayLight = () => (
    <div className="flex items-center justify-center">
        <CreditCard theme="gray-light" />
    </div>
);

export const CreditCardGrayDark = () => (
    <div className="flex items-center justify-center">
        <CreditCard theme="gray-dark" />
    </div>
);

export const CreditCardBrand = () => (
    <div className="flex items-center justify-center">
        <CreditCard theme="brand" />
    </div>
);

export const CreditCardGold = () => (
    <div className="flex items-center justify-center">
        <CreditCard theme="gold" />
    </div>
);

export const CreditCardSilver = () => (
    <div className="flex items-center justify-center">
        <CreditCard theme="silver" />
    </div>
);

export const CreditCardMetal = () => (
    <div className="flex items-center justify-center">
        <CreditCard theme="metal" />
    </div>
);

export const CreditCardTitanium = () => (
    <div className="flex items-center justify-center">
        <CreditCard theme="titanium" />
    </div>
);

export const CreditCardWatermark = () => (
    <div className="flex items-center justify-center">
        <CreditCard theme="watermark" />
    </div>
);

export const CreditCardHolographic = () => (
    <div className="flex items-center justify-center">
        <CreditCard theme="holographic" />
    </div>
);

export const CreditCardHologram = () => (
    <div className="flex items-center justify-center">
        <CreditCard theme="hologram" />
    </div>
);

export const CreditCardGlow = () => (
    <div className="flex items-center justify-center">
        <CreditCard theme="glow" />
    </div>
);

/** The themes with a light that follows the pointer, next to each other at a larger size. */
export const CreditCardLightEffects = () => (
    <div className="grid grid-cols-1 gap-10 p-4 md:grid-cols-2">
        <CreditCard theme="titanium" width={400} />
        <CreditCard theme="watermark" width={400} />
        <CreditCard theme="holographic" width={400} />
        <CreditCard theme="hologram" width={400} />
        <CreditCard theme="glow" width={400} />
        <CreditCard theme="hologram" logo="visa" width={400} />
        <CreditCard type="balance-card" theme="titanium" width={400} />
        <CreditCard type="balance-card" theme="watermark" width={400} />
        <CreditCard type="balance-card" theme="holographic" width={400} />
        <CreditCard type="balance-card" theme="glow" width={400} />
    </div>
);

export const CreditCardGlass = () => (
    <DarkBackdrop>
        <CreditCard theme="glass" />
    </DarkBackdrop>
);

export const CreditCardLiquidGlass = () => (
    <DarkBackdrop>
        <CreditCard theme="liquid-glass" />
    </DarkBackdrop>
);

// Balance cards
export const BalanceCardDefault = () => (
    <div className="flex items-center justify-center">
        <CreditCard type="balance-card" theme="default" />
    </div>
);

export const BalanceCardGrayLight = () => (
    <div className="flex items-center justify-center">
        <CreditCard type="balance-card" theme="gray-light" />
    </div>
);

export const BalanceCardGrayDark = () => (
    <div className="flex items-center justify-center">
        <CreditCard type="balance-card" theme="gray-dark" />
    </div>
);

export const BalanceCardBrand = () => (
    <div className="flex items-center justify-center">
        <CreditCard type="balance-card" theme="brand" />
    </div>
);

export const BalanceCardGold = () => (
    <div className="flex items-center justify-center">
        <CreditCard type="balance-card" theme="gold" />
    </div>
);

export const BalanceCardSilver = () => (
    <div className="flex items-center justify-center">
        <CreditCard type="balance-card" theme="silver" />
    </div>
);

export const BalanceCardMetal = () => (
    <div className="flex items-center justify-center">
        <CreditCard type="balance-card" theme="metal" />
    </div>
);

export const BalanceCardGlass = () => (
    <DarkBackdrop>
        <CreditCard type="balance-card" theme="glass" />
    </DarkBackdrop>
);

export const BalanceCardLiquidGlass = () => (
    <DarkBackdrop>
        <CreditCard type="balance-card" theme="liquid-glass" />
    </DarkBackdrop>
);

export const CreditCardCustomization = () => (
    <div className="flex flex-col gap-8">
        <div className="flex items-center justify-center">
            <CreditCard theme="brand" company="Brex" cardNumber="5678 9012 3456 7890" cardHolder="Pedro Franceschi" cardExpiration="12/28" />
        </div>
        <div className="flex items-center justify-center">
            <CreditCard type="balance-card" theme="gray-dark" cardHolder="Tim Cook" heading="Available credit" amount="$12,480.00" />
        </div>
    </div>
);

export const CreditCardLogos = () => (
    <div className="flex flex-col items-center gap-8">
        <CreditCard theme="default" logo="mastercard" />
        <CreditCard theme="default" logo="visa" />
    </div>
);

export const CreditCardDetails = () => (
    <div className="flex flex-col items-center gap-8">
        <CreditCard theme="gold" />
        <CreditCard theme="gold" chip={false} paypassIcon={false} noise={false} />
    </div>
);

export const CreditCardSizes = () => (
    <div className="flex flex-col items-center gap-8">
        <CreditCard theme="brand" width={240} />
        <CreditCard theme="brand" width={316} />
        <CreditCard theme="brand" width={400} />
    </div>
);
