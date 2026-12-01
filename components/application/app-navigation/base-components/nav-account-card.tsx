"use client";

import type { FC, HTMLAttributes } from "react";
import { useCallback, useEffect, useRef } from "react";
import { BookOpen01, ChevronSelectorVertical, LogOut01, Plus, Settings01, User01 } from "@untitledui/icons";
import { useFocusManager } from "react-aria";
import type { DialogProps as AriaDialogProps, Placement as AriaPlacement } from "react-aria-components";
import { Button as AriaButton, Dialog as AriaDialog, DialogTrigger as AriaDialogTrigger } from "react-aria-components";
import { AvatarLabelGroup } from "@/components/base/avatar/avatar-label-group";
import { Button } from "@/components/base/buttons/button";
import { ButtonUtility } from "@/components/base/buttons/button-utility";
import { RadioButtonBase } from "@/components/base/radio-buttons/radio-buttons";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import { cx } from "@/utils/cx";
import { OverlayPopover } from "@/utils/overlay-popover";

export type NavAccountType = {
    /** Unique identifier for the nav item. */
    id: string;
    /** Name of the account holder. */
    name: string;
    /** Email address of the account holder. */
    email: string;
    /** Avatar image URL. */
    avatar: string;
    /** Online status of the account holder. This is used to display the online status indicator. */
    status: "online" | "offline";
};

const placeholderAccounts: NavAccountType[] = [
    {
        id: "caitlyn",
        name: "Caitlyn King",
        email: "caitlyn@untitledui.com",
        avatar: "https://www.untitledui.com/images/avatars/caitlyn-king?fm=webp&q=80",
        status: "online",
    },
    {
        id: "sienna",
        name: "Sienna Hewitt",
        email: "sienna@untitledui.com",
        avatar: "https://www.untitledui.com/images/avatars/transparent/sienna-hewitt?bg=%23E0E0E0",
        status: "offline",
    },
];

export const NavAccountMenu = ({
    className,
    selectedAccountId = "olivia",
    ...dialogProps
}: AriaDialogProps & {
    /** Additional classes for the popover dialog that wraps the menu. */
    className?: string;
    /** The accounts offered in the "Switch account" section. Accepted for parity with `NavAccountCard`, which passes its own list down; the menu itself always renders the built-in demo accounts. */
    accounts?: NavAccountType[];
    /** The `id` of the account to present as the current one — its row is highlighted and its radio button is selected. */
    selectedAccountId?: string;
}) => {
    const focusManager = useFocusManager();
    const dialogRef = useRef<HTMLDivElement>(null);

    const onKeyDown = useCallback(
        (e: KeyboardEvent) => {
            switch (e.key) {
                case "ArrowDown":
                    focusManager?.focusNext({ tabbable: true, wrap: true });
                    break;
                case "ArrowUp":
                    focusManager?.focusPrevious({ tabbable: true, wrap: true });
                    break;
            }
        },
        [focusManager],
    );

    useEffect(() => {
        const element = dialogRef.current;
        if (element) {
            element.addEventListener("keydown", onKeyDown);
        }

        return () => {
            if (element) {
                element.removeEventListener("keydown", onKeyDown);
            }
        };
    }, [onKeyDown]);

    return (
        <AriaDialog {...dialogProps} ref={dialogRef} className={cx("w-66 rounded-xl bg-secondary_alt shadow-lg ring ring-secondary outline-hidden", className)}>
            <div className="rounded-t-xl rounded-b-2xl bg-primary ring-1 ring-secondary">
                <div className="flex flex-col gap-0.5 py-1.5">
                    <NavAccountCardMenuItem label="View profile" icon={User01} shortcut="⌘K->P" />
                    <NavAccountCardMenuItem label="Account settings" icon={Settings01} shortcut="⌘S" />
                    <NavAccountCardMenuItem label="Documentation" icon={BookOpen01} />
                </div>
                {/* The border takes 1px out of the 6px top padding. */}
                <div className="flex flex-col gap-0.5 border-t border-secondary pt-1.25 pb-1.5">
                    <div className="px-3 pt-1.5 pb-1 text-xs font-semibold text-tertiary">Switch account</div>

                    <div className="flex flex-col gap-0.5 px-1.5">
                        {placeholderAccounts.map((account) => (
                            <button
                                key={account.id}
                                className={cx(
                                    "relative w-full cursor-pointer rounded-md px-2 py-1.5 text-left outline-focus-ring transition duration-100 ease-linear hover:bg-primary_hover focus:z-10 focus-visible:outline-2 focus-visible:outline-offset-2",
                                    account.id === selectedAccountId && "bg-primary_hover",
                                )}
                            >
                                <AvatarLabelGroup status={account.status} size="md" src={account.avatar} title={account.name} subtitle={account.email} />

                                <RadioButtonBase isSelected={account.id === selectedAccountId} className="absolute top-2 right-2" />
                            </button>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col gap-2 px-2 pt-0.5 pb-2">
                    <Button iconLeading={Plus} color="secondary" size="sm">
                        Add account
                    </Button>
                </div>
            </div>

            <div className="pt-1 pb-1.5">
                <NavAccountCardMenuItem label="Sign out" icon={LogOut01} shortcut="⌥⇧Q" />
            </div>
        </AriaDialog>
    );
};

export const NavAccountCardMenuItem = ({
    icon: Icon,
    label,
    shortcut,
    current,
    ...buttonProps
}: {
    /** Icon rendered at the leading edge of the item, before the label. */
    icon?: FC<{ className?: string }>;
    /** Text of the menu item. */
    label: string;
    /** Keyboard shortcut shown as a `kbd` badge at the trailing edge. Display only — the item does not bind the key combination. */
    shortcut?: string;
    /** Whether the item is the current one. It gets the hover fill and colours at rest. */
    current?: boolean;
} & HTMLAttributes<HTMLButtonElement>) => {
    return (
        <button
            aria-current={current ? "true" : undefined}
            {...buttonProps}
            className={cx("group/item w-full cursor-pointer px-1.5 focus:outline-hidden", buttonProps.className)}
        >
            <div
                className={cx(
                    "flex w-full items-center justify-between gap-3 rounded-md p-2 group-hover/item:bg-primary_hover",
                    current && "bg-primary_hover",
                    // Focus styles.
                    "outline-focus-ring group-focus-visible/item:outline-2 group-focus-visible/item:outline-offset-2",
                )}
            >
                <div className={cx("flex gap-2 text-sm font-semibold text-secondary group-hover/item:text-secondary_hover", current && "text-secondary_hover")}>
                    {Icon && (
                        <Icon className={cx("size-5 text-fg-quaternary group-hover/item:text-fg-quaternary_hover", current && "text-fg-quaternary_hover")} />
                    )}{" "}
                    {label}
                </div>

                {shortcut && (
                    <kbd className="flex rounded px-1 py-px font-body text-xs font-medium text-tertiary ring-1 ring-secondary ring-inset">{shortcut}</kbd>
                )}
            </div>
        </button>
    );
};

export const NavAccountCard = ({
    type = "card",
    popoverPlacement,
    selectedAccountId = "caitlyn",
    items = placeholderAccounts,
    avatarRounded,
    onLogOut,
}: {
    /**
     * The look of the account row. `"card"` is a bordered card whose button opens the account menu. `"simple"` is a plain row with a top divider and a log out button, with no menu.
     * @default "card"
     */
    type?: "card" | "simple";
    /**
     * Where the account menu opens relative to the card.
     * @default "right bottom" from the `lg` breakpoint up, "top right" below it
     */
    popoverPlacement?: AriaPlacement;
    /** The `id` of the account from `items` to show in the card. Nothing is rendered if no item matches, and a warning is logged. */
    selectedAccountId?: string;
    /** The accounts the card can display. The one matching `selectedAccountId` fills the card, and the list is handed to the account menu. */
    items?: NavAccountType[];
    /** Whether the account avatar is a circle. Pass `false` for a rounded square. */
    avatarRounded?: boolean;
    /** Handler called when the log out button of the `"simple"` type is pressed. */
    onLogOut?: () => void;
}) => {
    const triggerRef = useRef<HTMLDivElement>(null);
    const isDesktop = useBreakpoint("lg");

    const selectedAccount = items.find((account) => account.id === selectedAccountId);

    if (!selectedAccount) {
        console.warn(`Account with ID ${selectedAccountId} not found in <NavAccountCard />`);
        return null;
    }

    if (type === "simple") {
        return (
            // The border takes 1px out of the top padding (16px, 20px from the `lg` breakpoint up).
            <div className="relative flex items-center gap-3 border-t border-secondary pt-3.75 lg:px-2 lg:pt-4.75">
                <AvatarLabelGroup
                    size="md"
                    src={selectedAccount.avatar}
                    title={selectedAccount.name}
                    subtitle={selectedAccount.email}
                    status={selectedAccount.status}
                    rounded={avatarRounded}
                />

                <div className="absolute top-2.75 right-0 lg:top-3.75">
                    <ButtonUtility size="xs" color="tertiary" tooltip="Log out" icon={LogOut01} onPress={onLogOut} />
                </div>
            </div>
        );
    }

    return (
        <div ref={triggerRef} className="relative flex items-center gap-3 rounded-xl bg-primary_alt p-3 ring-1 ring-secondary ring-inset">
            <AvatarLabelGroup
                size="md"
                src={selectedAccount.avatar}
                title={selectedAccount.name}
                subtitle={selectedAccount.email}
                status={selectedAccount.status}
                rounded={avatarRounded}
            />

            <AriaDialogTrigger>
                <AriaButton className="absolute top-2 right-2 flex cursor-pointer items-center justify-center rounded-md p-1.5 text-fg-quaternary outline-focus-ring transition duration-100 ease-linear hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:outline-2 focus-visible:outline-offset-2 pressed:bg-primary_hover pressed:text-fg-quaternary_hover">
                    <ChevronSelectorVertical className="size-4 shrink-0 stroke-[2.25px]" />
                </AriaButton>
                <OverlayPopover
                    placement={popoverPlacement ?? (isDesktop ? "right bottom" : "top right")}
                    triggerRef={triggerRef}
                    offset={8}
                    className={({ isEntering, isExiting }) =>
                        cx(
                            "origin-(--trigger-anchor-point) will-change-transform",
                            isEntering &&
                                "duration-150 ease-out animate-in fade-in placement-right:slide-in-from-left-0.5 placement-top:slide-in-from-bottom-0.5 placement-bottom:slide-in-from-top-0.5",
                            isExiting &&
                                "duration-100 ease-in animate-out fade-out placement-right:slide-out-to-left-0.5 placement-top:slide-out-to-bottom-0.5 placement-bottom:slide-out-to-top-0.5",
                        )
                    }
                >
                    <NavAccountMenu selectedAccountId={selectedAccountId} accounts={items} />
                </OverlayPopover>
            </AriaDialogTrigger>
        </div>
    );
};
