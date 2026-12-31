"use client";

import {
    BarChartSquare02,
    Bell01,
    Calendar,
    CheckDone01,
    ChevronRight,
    File05,
    PieChart03,
    Rows01,
    SearchLg,
    Settings01,
    Users01,
    Zap,
} from "@untitledui/icons";
import { NavButton } from "@/components/application/app-navigation/base-components/nav-button";
import { HeaderNavigationBase } from "@/components/application/app-navigation/header-navigation";
import { Avatar } from "@/components/base/avatar/avatar";
import { Badge } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { DropdownAccountCardSM } from "@/components/base/dropdown/dropdown-account-card-sm";
import { DropdownAvatar } from "@/components/base/dropdown/dropdown-avatar";

const subItems = [
    { label: "Overview", href: "/dashboard/overview" },
    { label: "Notifications", href: "/dashboard/notifications" },
    { label: "Analytics", href: "/dashboard/analytics" },
    { label: "Saved reports", href: "/dashboard/saved-reports" },
    { label: "Scheduled reports", href: "/dashboard/scheduled-reports" },
    { label: "User reports", href: "/dashboard/user-reports" },
];

const items = [
    { label: "Home", href: "/" },
    { label: "Dashboard", href: "/dashboard", items: subItems },
    { label: "Projects", href: "/projects" },
    { label: "Tasks", href: "/tasks" },
    { label: "Reporting", href: "/reporting" },
    { label: "Users", href: "/users" },
];

const simpleItems = [
    { label: "Home", href: "/" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "Projects", href: "/projects" },
    { label: "Tasks", href: "/tasks" },
    { label: "Reporting", href: "/reporting" },
    { label: "Users", href: "/users" },
];

const teamItem = (label: string, shortcut: string) => ({
    label,
    href: "#",
    icon: () => <Avatar src={`https://www.untitledui.com/logos/images/${label}.jpg`} className="mr-2 size-5" />,
    badge: (
        <div className="flex items-center gap-3">
            <Badge size="sm" type="modern">
                {shortcut}
            </Badge>
            <ChevronRight size={16} className="text-fg-quaternary" />
        </div>
    ),
});

const mobileSections = [
    {
        label: "General",
        items: [
            { label: "Dashboard", href: "/dashboard", icon: BarChartSquare02 },
            { label: "Projects", href: "/projects", icon: Rows01 },
            { label: "Documents", href: "/documents", icon: File05 },
            { label: "Calendar", href: "/calendar", icon: Calendar },
        ],
    },
    {
        label: "Untitled UI",
        items: [
            { label: "Reporting", href: "/reporting", icon: PieChart03 },
            {
                label: "Tasks",
                href: "/tasks",
                icon: CheckDone01,
                badge: (
                    <Badge size="sm" type="modern">
                        8
                    </Badge>
                ),
            },
            { label: "Users", href: "/users", icon: Users01 },
        ],
    },
    {
        label: "Your teams",
        items: [teamItem("Catalog", "⌘1"), teamItem("Warpspeed", "⌘2"), teamItem("Boltshift", "⌘3"), teamItem("Sisyphus", "⌘4")],
    },
];

export const HeaderNavigationSimpleDemo = () => <HeaderNavigationBase activeUrl="/dashboard" items={simpleItems} />;

export const HeaderNavigationDualTierDemo = () => (
    <HeaderNavigationBase
        activeUrl="/dashboard"
        items={items}
        actions={
            <>
                <Button iconLeading={Zap} color="secondary" size="sm">
                    Upgrade now
                </Button>
                <div className="flex gap-0.5">
                    <NavButton icon={Settings01} label="Settings" href="/settings-01" tooltipPlacement="bottom" />
                    <div className="relative">
                        <NavButton icon={Bell01} label="Notifications" href="/notifications-01" tooltipPlacement="bottom" />
                        <div className="absolute -top-0.25 -right-0.25 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-fg-error-primary px-0.5 text-[10px] font-bold text-white">
                            8
                        </div>
                    </div>
                </div>
                <DropdownAvatar />
            </>
        }
    />
);

export const HeaderNavigationTabsDemo = () => (
    <HeaderNavigationBase
        activeUrl="/dashboard"
        items={items}
        secondaryType="tabs"
        mobileSections={mobileSections}
        actions={
            <>
                <div className="flex gap-0.5">
                    <NavButton icon={SearchLg} label="Search" href="/search" tooltipPlacement="bottom" />
                    <div className="relative">
                        <NavButton icon={Bell01} label="Notifications" href="/notifications-01" tooltipPlacement="bottom" />
                        <div className="absolute -top-0.25 -right-0.25 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-fg-error-primary px-0.5 text-[10px] font-bold text-white">
                            8
                        </div>
                    </div>
                </div>
                <DropdownAccountCardSM />
            </>
        }
    />
);

export const HeaderNavigationCenteredDemo = () => (
    <HeaderNavigationBase
        activeUrl="/dashboard"
        items={items}
        subItems={subItems}
        centered
        actions={
            <div className="flex items-center gap-3">
                <Button color="secondary" size="sm">
                    Sign in
                </Button>
                <Button size="sm">Get PRO</Button>
            </div>
        }
    />
);
