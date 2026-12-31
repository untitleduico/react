import type { ReactNode } from "react";
import type { BrowserMockupProps } from "./browser-mockup";
import { BrowserMenuBar, BrowserMockup } from "./browser-mockup";

/** Room around a mockup for its shadow. */
const Stage = ({ children }: { children: ReactNode }) => <div className="w-full max-w-240 px-6 pt-6 pb-24 md:px-12 md:pt-12 md:pb-40">{children}</div>;

/** A screenshot of a dashboard, in the light or the dark theme of the page. */
const DashboardScreenshot = () => (
    <>
        <img
            alt="Dashboard mockup showing application interface"
            src="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-light-01.webp"
            className="w-full dark:hidden"
        />
        <img
            alt="Dashboard mockup showing application interface"
            src="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-dark-01.webp"
            className="w-full not-dark:hidden"
        />
    </>
);

const MobileScreenshot = () => (
    <>
        <img
            alt="Mobile dashboard mockup showing application interface"
            src="https://www.untitledui.com/marketing/screen-mockups/dashboard-mobile-mockup-light-01.webp"
            className="w-full dark:hidden"
        />
        <img
            alt="Mobile dashboard mockup showing application interface"
            src="https://www.untitledui.com/marketing/screen-mockups/dashboard-mobile-mockup-dark-01.webp"
            className="w-full not-dark:hidden"
        />
    </>
);

export const BrowserMockupExample = (props: BrowserMockupProps) => (
    <Stage>
        <BrowserMockup {...props}>
            <DashboardScreenshot />
        </BrowserMockup>
    </Stage>
);

export const BrowserMockupDefault = () => <BrowserMockupExample type="default" />;

export const BrowserMockupSlim = () => <BrowserMockupExample type="slim" />;

export const BrowserMockupMobile = () => (
    <div className="flex flex-wrap items-start gap-12 px-6 pt-6 pb-40">
        <BrowserMockup type="default" className="w-100 max-w-full">
            <MobileScreenshot />
        </BrowserMockup>
        <BrowserMockup type="slim" className="w-100 max-w-full">
            <MobileScreenshot />
        </BrowserMockup>
    </div>
);

export const BrowserMockupCustomAddress = () => (
    <BrowserMockupExample url="app.untitledui.com/dashboard" avatarUrl="https://www.untitledui.com/images/avatars/phoenix-baker" />
);

export const BrowserMockupLiveContent = () => (
    <Stage>
        <BrowserMockup type="slim">
            <div className="flex flex-col items-center gap-2 bg-primary px-8 py-24 text-center">
                <p className="text-lg font-semibold text-primary">Any content works</p>
                <p className="max-w-120 text-md text-tertiary">
                    The browser window takes its height from what you put inside it: an image, a video or live components.
                </p>
            </div>
        </BrowserMockup>
    </Stage>
);

export const BrowserMenuBars = () => (
    <div className="flex w-full max-w-240 flex-col gap-6">
        <BrowserMenuBar type="default" className="rounded-lg" />
        <BrowserMenuBar type="slim" className="rounded-lg" />
    </div>
);
