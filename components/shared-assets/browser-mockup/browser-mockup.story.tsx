import type { FC } from "react";
import * as BrowserMockupComponents from "./browser-mockup.demo";

export default {
    title: "Shared Assets/Browser mockups",
    decorators: [
        (Story: FC) => (
            <div className="flex min-h-screen items-start bg-secondary p-8">
                <Story />
            </div>
        ),
    ],
};

export const BrowserMockupDefault = () => <BrowserMockupComponents.BrowserMockupDefault />;
BrowserMockupDefault.storyName = "Browser mockup default";

export const BrowserMockupSlim = () => <BrowserMockupComponents.BrowserMockupSlim />;
BrowserMockupSlim.storyName = "Browser mockup slim";

export const BrowserMockupMobile = () => <BrowserMockupComponents.BrowserMockupMobile />;
BrowserMockupMobile.storyName = "Browser mockup mobile";

export const BrowserMockupCustomAddress = () => <BrowserMockupComponents.BrowserMockupCustomAddress />;
BrowserMockupCustomAddress.storyName = "Browser mockup with a custom address";

export const BrowserMockupLiveContent = () => <BrowserMockupComponents.BrowserMockupLiveContent />;
BrowserMockupLiveContent.storyName = "Browser mockup with live content";

export const BrowserMenuBars = () => <BrowserMockupComponents.BrowserMenuBars />;
BrowserMenuBars.storyName = "Browser menu bar";
