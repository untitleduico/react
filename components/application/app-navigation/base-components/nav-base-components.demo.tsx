"use client";

import { BarChartSquare02, Placeholder } from "@untitledui/icons";
import {
    NavAccountCard,
    NavAccountCardMenuItem,
    NavAccountMenu,
    type NavAccountType,
} from "@/components/application/app-navigation/base-components/nav-account-card";
import { NavButton } from "@/components/application/app-navigation/base-components/nav-button";
import { NavItemBase } from "@/components/application/app-navigation/base-components/nav-item";
import { NavList } from "@/components/application/app-navigation/base-components/nav-list";
import type { NavItemType } from "@/components/application/app-navigation/config";

const accounts: NavAccountType[] = [
    {
        id: "olivia",
        name: "Olivia Rhye",
        email: "olivia@untitledui.com",
        avatar: "https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80",
        status: "online",
    },
];

const dropdownItems: NavItemType[] = [
    {
        label: "Dashboard",
        href: "/dashboard",
        icon: BarChartSquare02,
        items: [
            { label: "Overview", href: "/dashboard/overview" },
            { label: "Notifications", href: "/dashboard/notifications" },
            { label: "Analytics", href: "/dashboard/analytics" },
            { label: "Reports", href: "/dashboard/reports" },
        ],
    },
];

export const NavItemDemo = () => (
    <div className="flex w-68 flex-col gap-4">
        <NavItemBase type="link" href="#" icon={BarChartSquare02} badge={10}>
            Dashboard
        </NavItemBase>
        <NavItemBase type="link" href="#" icon={BarChartSquare02} badge={10} current>
            Dashboard
        </NavItemBase>
    </div>
);

export const NavItemDotDemo = () => (
    <div className="flex w-68 flex-col gap-4">
        <details className="appearance-none">
            <NavItemBase type="collapsible" dot icon={BarChartSquare02} badge={10}>
                Dashboard
            </NavItemBase>
        </details>
        <details className="appearance-none">
            <NavItemBase type="collapsible" dot icon={BarChartSquare02} badge={10} current>
                Dashboard
            </NavItemBase>
        </details>
    </div>
);

export const NavItemDropdownDemo = () => (
    <div className="w-68">
        <NavList activeUrl="/dashboard" items={dropdownItems} className="p-0" />
    </div>
);

export const NavButtonDemo = () => (
    <div className="flex flex-col items-start gap-4">
        <div className="flex items-start gap-4">
            <div>
                <NavButton href="#" icon={Placeholder}>
                    Button CTA
                </NavButton>
            </div>
            <div>
                <NavButton href="#" icon={Placeholder} current>
                    Button CTA
                </NavButton>
            </div>
        </div>
        <div className="flex items-start gap-4">
            <NavButton href="#" icon={Placeholder} label="Button CTA" tooltipPlacement="bottom" />
            <NavButton href="#" icon={Placeholder} label="Button CTA" tooltipPlacement="bottom" current />
        </div>
    </div>
);

export const NavAccountCardDemo = () => (
    <div className="w-70">
        <NavAccountCard items={accounts} selectedAccountId="olivia" />
    </div>
);

export const NavAccountCardSimpleDemo = () => (
    <div className="w-70">
        <NavAccountCard type="simple" items={accounts} selectedAccountId="olivia" />
    </div>
);

export const NavAccountMenuItemDemo = () => (
    <div className="flex w-60 flex-col gap-4">
        <NavAccountCardMenuItem label="Placeholder" icon={Placeholder} shortcut="⌘C" />
        <NavAccountCardMenuItem label="Placeholder" icon={Placeholder} shortcut="⌘C" current />
    </div>
);

export const NavAccountMenuDemo = () => <NavAccountMenu selectedAccountId="caitlyn" />;
