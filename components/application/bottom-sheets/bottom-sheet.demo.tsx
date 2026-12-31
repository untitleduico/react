"use client";

import { useState } from "react";
import { HelpCircle, Moon01, Placeholder, Plus, Settings01, User01 } from "@untitledui/icons";
import type { Selection } from "react-aria-components";
import { BottomSheet } from "@/components/application/bottom-sheets/bottom-sheet";
import { ClaudeIcon } from "@/components/foundations/integration-icons";

export const BottomSheetMenuItems = () => {
    return (
        <div className="w-60">
            <BottomSheet.Menu aria-label="Menu items" disabledKeys={["disabled"]}>
                <BottomSheet.MenuItem id="default" icon={Placeholder} showChevron>
                    Placeholder
                </BottomSheet.MenuItem>
                <BottomSheet.MenuItem id="disabled" icon={Placeholder} showChevron>
                    Placeholder
                </BottomSheet.MenuItem>
                <BottomSheet.MenuSeparator />
                <BottomSheet.MenuItem id="no-icon">Placeholder</BottomSheet.MenuItem>
            </BottomSheet.Menu>
        </div>
    );
};

export const BottomSheetMenuItemIcons = () => {
    const [selected, setSelected] = useState<Selection>(new Set(["check"]));
    const [checked, setChecked] = useState<Selection>(new Set(["checkbox"]));

    return (
        <div className="w-60">
            <BottomSheet.Menu aria-label="Menu item icons">
                <BottomSheet.MenuItem id="icon" icon={Settings01}>
                    Icon
                </BottomSheet.MenuItem>
                <BottomSheet.MenuSection aria-label="Checkmark" selectionMode="single" selectedKeys={selected} onSelectionChange={setSelected}>
                    <BottomSheet.MenuItem id="check">Check</BottomSheet.MenuItem>
                    <BottomSheet.MenuItem id="spacer">Spacer</BottomSheet.MenuItem>
                </BottomSheet.MenuSection>
                <BottomSheet.MenuSection aria-label="Checkbox" selectionMode="multiple" selectedKeys={checked} onSelectionChange={setChecked}>
                    <BottomSheet.MenuItem id="checkbox" selectionIndicator="checkbox">
                        Checkbox
                    </BottomSheet.MenuItem>
                </BottomSheet.MenuSection>
                <BottomSheet.MenuItem id="dot" icon={<span className="size-2 rounded-full bg-fg-success-secondary" />}>
                    Dot
                </BottomSheet.MenuItem>
                <BottomSheet.MenuItem id="avatar" avatarUrl="https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80">
                    Avatar
                </BottomSheet.MenuItem>
                <BottomSheet.MenuItem id="integration" icon={<ClaudeIcon className="size-6 shrink-0" />} showChevron>
                    Integration icon
                </BottomSheet.MenuItem>
            </BottomSheet.Menu>
        </div>
    );
};

export const BottomSheetMenu = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [settings, setSettings] = useState<Selection>(new Set());

    return (
        <>
            <button type="button" className="text-sm font-semibold text-brand-secondary" onClick={() => setIsOpen(true)}>
                Open menu
            </button>
            <BottomSheet isOpen={isOpen} onOpenChange={setIsOpen}>
                <BottomSheet.Handle />
                <BottomSheet.Header hideCloseButton>
                    <BottomSheet.Title>Manage account</BottomSheet.Title>
                </BottomSheet.Header>
                <BottomSheet.Content className="px-0">
                    <BottomSheet.Menu aria-label="Account" onAction={() => setIsOpen(false)}>
                        <BottomSheet.MenuItem id="profile" icon={User01}>
                            View profile
                        </BottomSheet.MenuItem>
                        <BottomSheet.MenuItem id="settings" icon={Settings01}>
                            Settings
                        </BottomSheet.MenuItem>
                        <BottomSheet.MenuSection aria-label="Preferences" selectionMode="multiple" selectedKeys={settings} onSelectionChange={setSettings}>
                            <BottomSheet.MenuItem id="dark-mode" icon={Moon01} selectionIndicator="toggle">
                                Dark mode
                            </BottomSheet.MenuItem>
                        </BottomSheet.MenuSection>
                        <BottomSheet.MenuItem id="support" icon={HelpCircle} showChevron>
                            Support
                        </BottomSheet.MenuItem>
                        <BottomSheet.MenuSeparator />
                        <BottomSheet.MenuItem id="new-company" icon={Plus}>
                            New company
                        </BottomSheet.MenuItem>
                    </BottomSheet.Menu>
                </BottomSheet.Content>
            </BottomSheet>
        </>
    );
};

const teamMembers = [
    { id: "olivia-rhye", name: "Olivia Rhye" },
    { id: "phoenix-baker", name: "Phoenix Baker" },
    { id: "lana-steiner", name: "Lana Steiner" },
    { id: "demi-wilkinson", name: "Demi Wilkinson" },
    { id: "candice-wu", name: "Candice Wu" },
    { id: "natali-craig", name: "Natali Craig" },
    { id: "drew-cano", name: "Drew Cano" },
    { id: "orlando-diggs", name: "Orlando Diggs" },
    { id: "andi-lane", name: "Andi Lane" },
    { id: "kate-morrison", name: "Kate Morrison" },
    { id: "koray-okumus", name: "Koray Okumus" },
    { id: "ava-wright", name: "Ava Wright" },
];

export const BottomSheetSnapPoints = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [assignee, setAssignee] = useState<Selection>(new Set(["olivia-rhye"]));

    return (
        <>
            <button type="button" className="text-sm font-semibold text-brand-secondary" onClick={() => setIsOpen(true)}>
                Assign task
            </button>
            <BottomSheet isOpen={isOpen} onOpenChange={setIsOpen} snapPoints={[320]}>
                <BottomSheet.Handle />
                <BottomSheet.Header hideCloseButton showDivider>
                    <BottomSheet.Title>Assign to</BottomSheet.Title>
                </BottomSheet.Header>
                <BottomSheet.Content className="px-0">
                    <BottomSheet.Menu
                        aria-label="Team members"
                        selectionMode="single"
                        selectedKeys={assignee}
                        onSelectionChange={setAssignee}
                        onAction={() => setIsOpen(false)}
                    >
                        {teamMembers.map((member) => (
                            <BottomSheet.MenuItem
                                key={member.id}
                                id={member.id}
                                avatarUrl={`https://www.untitledui.com/images/avatars/${member.id}?fm=webp&q=80`}
                            >
                                {member.name}
                            </BottomSheet.MenuItem>
                        ))}
                    </BottomSheet.Menu>
                </BottomSheet.Content>
            </BottomSheet>
        </>
    );
};
