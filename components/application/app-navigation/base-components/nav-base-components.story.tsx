"use client";

import { withOverlayAware } from "@/components/internal/decorators";
import * as Demos from "./nav-base-components.demo";

export default {
    title: "Application/Application navigation/Base components",
    decorators: [
        withOverlayAware((Story) => (
            <div className="flex min-h-screen w-full items-start bg-primary p-8">
                <Story />
            </div>
        )),
    ],
};

export const NavItem = () => <Demos.NavItemDemo />;
NavItem.storyName = "Nav item";
NavItem.parameters = {
    design: {
        desktop: "1152-89220",
    },
};

export const NavItemDot = () => <Demos.NavItemDotDemo />;
NavItemDot.storyName = "Nav item with dot";
NavItemDot.parameters = {
    design: {
        desktop: "1152-89220",
    },
};

export const NavItemDropdown = () => <Demos.NavItemDropdownDemo />;
NavItemDropdown.storyName = "Nav item dropdown";
NavItemDropdown.parameters = {
    design: {
        desktop: "1152-90366",
    },
};

export const NavButton = () => <Demos.NavButtonDemo />;
NavButton.storyName = "Nav button";
NavButton.parameters = {
    design: {
        desktop: "1165-736",
    },
};

export const NavAccountCard = () => <Demos.NavAccountCardDemo />;
NavAccountCard.storyName = "Nav account card";
NavAccountCard.parameters = {
    design: {
        desktop: "7891-87631",
    },
};

export const NavAccountCardSimple = () => <Demos.NavAccountCardSimpleDemo />;
NavAccountCardSimple.storyName = "Nav account card simple";
NavAccountCardSimple.parameters = {
    design: {
        desktop: "7887-496747",
    },
};

export const NavAccountMenuItem = () => <Demos.NavAccountMenuItemDemo />;
NavAccountMenuItem.storyName = "Nav account menu item";
NavAccountMenuItem.parameters = {
    design: {
        desktop: "7891-71338",
    },
};

export const NavAccountMenu = () => <Demos.NavAccountMenuDemo />;
NavAccountMenu.storyName = "Nav account menu";
NavAccountMenu.parameters = {
    design: {
        desktop: "7891-88080",
    },
};
