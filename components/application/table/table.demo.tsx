"use client";

import { useMemo, useState } from "react";
import { CalendarDate } from "@internationalized/date";
import { FileIcon } from "@untitledui/file-icons";
import {
    AlertCircle,
    Check,
    ChevronDown,
    ChevronSelectorVertical,
    DownloadCloud02,
    Edit01,
    FilterLines,
    Link03,
    Plus,
    RefreshCw02,
    ReverseLeft,
    SearchLg,
    Trash01,
    UploadCloud02,
    UsersPlus,
    WifiOff,
    X,
} from "@untitledui/icons";
import type { Key, Selection, SortDescriptor } from "react-aria-components";
import { EmptyState } from "@/components/application/empty-state/empty-state";
import { PaginationCardAdvanced, PaginationCardDefault, PaginationCardMinimal } from "@/components/application/pagination/pagination";
import customers from "@/components/application/table/customers.json";
import invoices from "@/components/application/table/invoices.json";
import { Table, TableCard } from "@/components/application/table/table";
import teamMembers from "@/components/application/table/team-members.json";
import uploadedFiles from "@/components/application/table/uploaded-files.json";
import { Avatar } from "@/components/base/avatar/avatar";
import type { BadgeTypes } from "@/components/base/badges/badge-types";
import { Badge, type BadgeColor, BadgeWithDot, BadgeWithIcon } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { ButtonUtility } from "@/components/base/buttons/button-utility";
import { CloseButton } from "@/components/base/buttons/close-button";
import { DropdownIconSimple } from "@/components/base/dropdown/dropdown-icon-simple";
import { Input } from "@/components/base/input/input";
import { ProgressBar } from "@/components/base/progress-indicators/progress-indicators";
import { MultiSelect } from "@/components/base/select/multi-select";
import { Select } from "@/components/base/select/select";
import { DateRangePicker } from "../date-picker/date-range-picker";
import { TabList, Tabs } from "../tabs/tabs";

/** Initials shown when a team member has no avatar image. */
const getInitials = (name: string) =>
    name
        .split(" ")
        .map((part) => part[0])
        .join("");

const sortItems = [
    { id: "descending", label: "Descending" },
    { id: "ascending", label: "Ascending" },
];

const statusItems = [
    { id: "active", label: "Active" },
    { id: "inactive", label: "Inactive" },
    { id: "invited", label: "Invited" },
    { id: "suspended", label: "Suspended" },
];

const teams = [
    { id: "engineering", label: "Engineering", users: 12 },
    { id: "design", label: "Design", users: 10 },
    { id: "product", label: "Product", users: 6 },
    { id: "marketing", label: "Marketing", users: 8 },
    { id: "sales", label: "Sales", users: 12 },
    { id: "customer-success", label: "Customer Success", users: 4 },
    { id: "operations", label: "Operations", users: 2 },
    { id: "finance", label: "Finance", users: 2 },
];

const teamItems = teams.map(({ id, label, users }) => ({ id, label, supportingText: `${users} users` }));

const periodItems = [
    { id: "7-days", label: "Last 7 days" },
    { id: "14-days", label: "Last 14 days" },
    { id: "30-days", label: "Last 30 days" },
    { id: "90-days", label: "Last 90 days" },
];

const filterFieldItems = [
    { id: "status", label: "Status" },
    { id: "email", label: "Email" },
    { id: "team", label: "Team" },
    { id: "name", label: "Name" },
];

const operatorItems = [
    { id: "equals", label: "Equals" },
    { id: "contains", label: "Contains" },
    { id: "does-not-contain", label: "Does not contain" },
    { id: "starts-with", label: "Starts with" },
];

const filterDateRange = {
    start: new CalendarDate(2027, 1, 8),
    end: new CalendarDate(2027, 1, 14),
};

/** Whether any of the values contains the search query, ignoring case. */
const matchesSearch = (query: string, ...values: string[]) => {
    const normalizedQuery = query.trim().toLowerCase();

    return values.some((value) => value.toLowerCase().includes(normalizedQuery));
};

interface NoSearchResultsProps {
    /** The search query that matched no rows. */
    query: string;
    /** What the table lists, such as "users". */
    itemsLabel: string;
    /** Handler called when the "Clear search" button is pressed. */
    onClearSearch: () => void;
}

const NoSearchResults = ({ query, itemsLabel, onClearSearch }: NoSearchResultsProps) => (
    <EmptyState size="sm" className="px-8 py-20">
        <EmptyState.Header pattern="none">
            <EmptyState.FeaturedIcon color="gray" theme="modern-neue" />
        </EmptyState.Header>

        <EmptyState.Content>
            <EmptyState.Title>No {itemsLabel} found</EmptyState.Title>
            <EmptyState.Description>
                Your search “{query.trim()}” did not match any {itemsLabel}. Please try again.
            </EmptyState.Description>
        </EmptyState.Content>

        <EmptyState.Footer>
            <Button size="sm" color="secondary" onClick={onClearSearch}>
                Clear search
            </Button>
        </EmptyState.Footer>
    </EmptyState>
);

export const Table01DividerLine = () => {
    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
        column: "status",
        direction: "descending",
    });
    const [search, setSearch] = useState("");

    const sortedItems = useMemo(() => {
        const matchingItems = teamMembers.items.filter((item) => matchesSearch(search, item.name, item.username, item.email, item.role));

        return matchingItems.sort((a, b) => {
            const first = a[sortDescriptor.column as keyof typeof a];
            const second = b[sortDescriptor.column as keyof typeof b];

            // Compare numbers or booleans
            if ((typeof first === "number" && typeof second === "number") || (typeof first === "boolean" && typeof second === "boolean")) {
                return sortDescriptor.direction === "descending" ? second - first : first - second;
            }

            // Compare strings
            if (typeof first === "string" && typeof second === "string") {
                let cmp = first.localeCompare(second);
                if (sortDescriptor.direction === "descending") {
                    cmp *= -1;
                }
                return cmp;
            }

            return 0;
        });
    }, [sortDescriptor, search]);

    return (
        <TableCard.Root>
            <TableCard.Header
                title="Team members"
                badge="100 users"
                contentTrailing={
                    <div className="absolute top-4 right-4 md:right-5">
                        <DropdownIconSimple />
                    </div>
                }
            />

            <div className="flex flex-wrap gap-3 border-b border-secondary px-4 pt-3 pb-2.75 md:px-6">
                <div className="flex min-w-0 flex-1 flex-wrap gap-3">
                    <Input
                        shortcut
                        className="min-w-0 flex-1 sm:max-w-70"
                        size="sm"
                        aria-label="Search"
                        placeholder="Search"
                        icon={SearchLg}
                        value={search}
                        onChange={setSearch}
                    />
                </div>
                <div className="flex shrink-0 items-center gap-3">
                    <DateRangePicker aria-label="Select dates" size="sm" className="max-md:hidden" />
                    <Button color="secondary" size="sm" iconLeading={FilterLines} iconTrailing={<ChevronDown data-icon className="max-md:hidden" />}>
                        Filters
                    </Button>
                </div>
            </div>

            <Table aria-label="Team members" selectionMode="multiple" sortDescriptor={sortDescriptor} onSortChange={setSortDescriptor}>
                <Table.Header>
                    <Table.Head id="name" label="Name" isRowHeader className="w-full max-w-1/4" />
                    <Table.Head id="status" label="Status" allowsSorting className="min-w-27.25" />
                    <Table.Head id="role" label="Role" tooltip="This is a tooltip" className="min-w-44.75" />
                    <Table.Head id="email" label="Email address" className="md:hidden xl:table-cell xl:min-w-52" />
                    <Table.Head id="teams" label="Teams" className="min-w-71" />
                    <Table.Head id="actions" />
                </Table.Header>

                <Table.Body
                    items={sortedItems}
                    renderEmptyState={() => <NoSearchResults query={search} itemsLabel="users" onClearSearch={() => setSearch("")} />}
                >
                    {(item) => (
                        <Table.Row id={item.username}>
                            <Table.Cell>
                                <div className="flex items-center gap-3">
                                    <Avatar src={item.avatarUrl} alt={item.name} initials={getInitials(item.name)} size="md" />
                                    <div className="whitespace-nowrap">
                                        <p className="text-sm font-medium text-primary">{item.name}</p>
                                        <p className="text-sm text-tertiary">{item.username}</p>
                                    </div>
                                </div>
                            </Table.Cell>
                            <Table.Cell>
                                <BadgeWithDot size="sm" color={item.status === "active" ? "success" : "gray"} type="modern">
                                    {item.status === "active" ? "Active" : "Inactive"}
                                </BadgeWithDot>
                            </Table.Cell>
                            <Table.Cell className="whitespace-nowrap">{item.role}</Table.Cell>
                            <Table.Cell className="whitespace-nowrap md:hidden xl:table-cell">{item.email}</Table.Cell>
                            <Table.Cell>
                                <div className="flex gap-1">
                                    {item.teams.slice(0, 3).map((team) => (
                                        <Badge key={team.name} color={team.color as BadgeColor<BadgeTypes>} size="sm">
                                            {team.name}
                                        </Badge>
                                    ))}

                                    {item.teams.length > 3 && (
                                        <Badge color="gray" size="sm">
                                            +{item.teams.length - 3}
                                        </Badge>
                                    )}
                                </div>
                            </Table.Cell>
                            <Table.Cell className="px-4">
                                <div className="flex justify-end gap-0.5">
                                    <ButtonUtility size="xs" color="tertiary" tooltip="Delete" icon={Trash01} />
                                    <ButtonUtility size="xs" color="tertiary" tooltip="Edit" icon={Edit01} />
                                </div>
                            </Table.Cell>
                        </Table.Row>
                    )}
                </Table.Body>
            </Table>

            <PaginationCardAdvanced page={1} total={10} />
        </TableCard.Root>
    );
};

export const Table01AlternatingFills = () => {
    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
        column: "status",
        direction: "descending",
    });

    const sortedItems = useMemo(() => {
        return teamMembers.items.sort((a, b) => {
            const first = a[sortDescriptor.column as keyof typeof a];
            const second = b[sortDescriptor.column as keyof typeof b];

            // Compare numbers or booleans
            if ((typeof first === "number" && typeof second === "number") || (typeof first === "boolean" && typeof second === "boolean")) {
                return sortDescriptor.direction === "descending" ? second - first : first - second;
            }

            // Compare strings
            if (typeof first === "string" && typeof second === "string") {
                let cmp = first.localeCompare(second);
                if (sortDescriptor.direction === "descending") {
                    cmp *= -1;
                }
                return cmp;
            }

            return 0;
        });
    }, [sortDescriptor]);

    return (
        <TableCard.Root>
            <TableCard.Header
                title="Team members"
                badge="100 users"
                contentTrailing={
                    <div className="absolute top-4 right-4 md:right-5">
                        <DropdownIconSimple />
                    </div>
                }
            />

            <div className="flex flex-wrap items-end gap-3 border-b border-secondary px-4 pt-3 pb-2.75 md:px-6">
                <div className="hidden min-w-0 flex-1 items-end gap-3 lg:flex">
                    <Select
                        className="w-full max-w-40"
                        size="sm"
                        label="Sort by"
                        placeholder="Select"
                        icon={ChevronSelectorVertical}
                        items={sortItems}
                        defaultValue="descending"
                    >
                        {(item) => <Select.Item id={item.id}>{item.label}</Select.Item>}
                    </Select>
                    <MultiSelect
                        className="w-full max-w-40"
                        size="sm"
                        label="Status"
                        placeholder="Select"
                        items={statusItems}
                        defaultSelectedKeys={new Set(["active", "invited"])}
                    >
                        {(item) => (
                            <MultiSelect.Item id={item.id} selectionIndicator="checkbox" selectionIndicatorAlign="left">
                                {item.label}
                            </MultiSelect.Item>
                        )}
                    </MultiSelect>
                    <MultiSelect className="w-full max-w-40" size="sm" label="Teams" placeholder="Select teams" items={teamItems}>
                        {(item) => (
                            <MultiSelect.Item id={item.id} supportingText={item.supportingText} selectionIndicator="checkbox" selectionIndicatorAlign="left">
                                {item.label}
                            </MultiSelect.Item>
                        )}
                    </MultiSelect>
                    <Button color="secondary" size="sm">
                        Clear all
                    </Button>
                </div>
                <div className="flex shrink-0 items-center gap-3 max-lg:w-full">
                    <DateRangePicker size="sm" aria-label="Date range" defaultValue={filterDateRange} className="max-lg:mr-auto" />
                    <Button aria-label="More filters" color="secondary" size="sm" iconLeading={FilterLines} className="md:hidden" />
                    <Button color="secondary" size="sm" iconLeading={FilterLines} className="max-md:hidden">
                        More filters
                    </Button>
                    <Button aria-label="Search" color="secondary" size="sm" iconLeading={SearchLg} />
                </div>
            </div>

            <Table aria-label="Team members" selectionMode="multiple" sortDescriptor={sortDescriptor} onSortChange={setSortDescriptor}>
                <Table.Header className="bg-primary">
                    <Table.Head id="name" label="Name" isRowHeader className="w-full max-w-1/4" />
                    <Table.Head id="status" label="Status" allowsSorting className="min-w-27.25" />
                    <Table.Head id="role" label="Role" tooltip="This is a tooltip" className="min-w-44.75" />
                    <Table.Head id="email" label="Email address" className="md:hidden xl:table-cell xl:min-w-52" />
                    <Table.Head id="teams" label="Teams" className="min-w-71" />
                    <Table.Head id="actions" />
                </Table.Header>
                <Table.Body items={sortedItems}>
                    {(item) => (
                        <Table.Row id={item.username} className="odd:bg-secondary">
                            <Table.Cell>
                                <div className="flex items-center gap-3">
                                    <Avatar src={item.avatarUrl} alt={item.name} initials={getInitials(item.name)} size="md" />
                                    <div className="whitespace-nowrap">
                                        <p className="text-sm font-medium text-primary">{item.name}</p>
                                        <p className="text-sm text-tertiary">{item.username}</p>
                                    </div>
                                </div>
                            </Table.Cell>
                            <Table.Cell>
                                <BadgeWithDot size="sm" color={item.status === "active" ? "success" : "gray"} type="modern">
                                    {item.status === "active" ? "Active" : "Inactive"}
                                </BadgeWithDot>
                            </Table.Cell>
                            <Table.Cell className="whitespace-nowrap">{item.role}</Table.Cell>
                            <Table.Cell className="whitespace-nowrap md:hidden xl:table-cell">{item.email}</Table.Cell>
                            <Table.Cell>
                                <div className="flex gap-1">
                                    {item.teams.slice(0, 3).map((team) => (
                                        <Badge key={team.name} color={team.color as BadgeColor<BadgeTypes>} size="sm">
                                            {team.name}
                                        </Badge>
                                    ))}

                                    {item.teams.length > 3 && (
                                        <Badge color="gray" size="sm">
                                            +{item.teams.length - 3}
                                        </Badge>
                                    )}
                                </div>
                            </Table.Cell>
                            <Table.Cell className="px-4">
                                <div className="flex justify-end gap-0.5">
                                    <ButtonUtility size="xs" color="tertiary" tooltip="Delete" icon={Trash01} />
                                    <ButtonUtility size="xs" color="tertiary" tooltip="Edit" icon={Edit01} />
                                </div>
                            </Table.Cell>
                        </Table.Row>
                    )}
                </Table.Body>
            </Table>

            <PaginationCardDefault page={1} total={10} />
        </TableCard.Root>
    );
};

export const Table01DividerLineSm = () => {
    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
        column: "status",
        direction: "descending",
    });

    const sortedItems = useMemo(() => {
        return teamMembers.items.sort((a, b) => {
            const first = a[sortDescriptor.column as keyof typeof a];
            const second = b[sortDescriptor.column as keyof typeof b];

            // Compare numbers or booleans
            if ((typeof first === "number" && typeof second === "number") || (typeof first === "boolean" && typeof second === "boolean")) {
                return sortDescriptor.direction === "descending" ? second - first : first - second;
            }

            // Compare strings
            if (typeof first === "string" && typeof second === "string") {
                let cmp = first.localeCompare(second);
                if (sortDescriptor.direction === "descending") {
                    cmp *= -1;
                }
                return cmp;
            }

            return 0;
        });
    }, [sortDescriptor]);

    return (
        <TableCard.Root size="sm">
            <TableCard.Header
                title="Team members"
                badge="100 users"
                contentTrailing={
                    <div className="absolute top-4 right-4 md:right-5">
                        <DropdownIconSimple />
                    </div>
                }
            />
            <Table aria-label="Team members" selectionMode="multiple" sortDescriptor={sortDescriptor} onSortChange={setSortDescriptor}>
                <Table.Header>
                    <Table.Head id="name" label="Name" isRowHeader className="w-full max-w-1/4" />
                    <Table.Head id="status" label="Status" allowsSorting />
                    <Table.Head id="role" label="Role" tooltip="This is a tooltip" />
                    <Table.Head id="email" label="Email address" className="md:hidden xl:table-cell" />
                    <Table.Head id="teams" label="Teams" />
                    <Table.Head id="actions" />
                </Table.Header>

                <Table.Body items={sortedItems}>
                    {(item) => (
                        <Table.Row id={item.username}>
                            <Table.Cell>
                                <div className="flex items-center gap-2">
                                    <Avatar src={item.avatarUrl} alt={item.name} initials={getInitials(item.name)} size="sm" />
                                    <p className="text-sm font-medium whitespace-nowrap text-primary">{item.name}</p>
                                </div>
                            </Table.Cell>
                            <Table.Cell>
                                <BadgeWithDot size="sm" color={item.status === "active" ? "success" : "gray"} type="modern">
                                    {item.status === "active" ? "Active" : "Inactive"}
                                </BadgeWithDot>
                            </Table.Cell>
                            <Table.Cell className="whitespace-nowrap">{item.role}</Table.Cell>
                            <Table.Cell className="whitespace-nowrap md:hidden xl:table-cell">{item.email}</Table.Cell>
                            <Table.Cell>
                                <div className="flex gap-1">
                                    {item.teams.slice(0, 3).map((team) => (
                                        <Badge key={team.name} color={team.color as BadgeColor<BadgeTypes>} size="sm">
                                            {team.name}
                                        </Badge>
                                    ))}

                                    {item.teams.length > 3 && (
                                        <Badge color="gray" size="sm">
                                            +{item.teams.length - 3}
                                        </Badge>
                                    )}
                                </div>
                            </Table.Cell>
                            <Table.Cell className="px-3">
                                <div className="flex justify-end gap-0.5">
                                    <ButtonUtility size="xs" color="tertiary" tooltip="Delete" icon={Trash01} />
                                    <ButtonUtility size="xs" color="tertiary" tooltip="Edit" icon={Edit01} />
                                </div>
                            </Table.Cell>
                        </Table.Row>
                    )}
                </Table.Body>
            </Table>

            <PaginationCardMinimal align="right" page={1} total={10} />
        </TableCard.Root>
    );
};

export const Table02DividerLine = () => {
    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>();
    const [search, setSearch] = useState("");

    const sortedItems = useMemo(() => {
        const matchingItems = customers.items.filter((item) => matchesSearch(search, item.name, item.website, item.aboutTitle, item.aboutDescription));

        if (!sortDescriptor) return matchingItems;

        return matchingItems.sort((a, b) => {
            const first = a[sortDescriptor.column as keyof typeof a];
            const second = b[sortDescriptor.column as keyof typeof b];

            // Compare numbers or booleans
            if ((typeof first === "number" && typeof second === "number") || (typeof first === "boolean" && typeof second === "boolean")) {
                return sortDescriptor.direction === "descending" ? second - first : first - second;
            }

            // Compare strings
            if (typeof first === "string" && typeof second === "string") {
                let cmp = first.localeCompare(second);
                if (sortDescriptor.direction === "descending") {
                    cmp *= -1;
                }
                return cmp;
            }

            return 0;
        });
    }, [sortDescriptor, search]);

    return (
        <TableCard.Root>
            <TableCard.Header
                title="Customers"
                description="These companies have purchased in the last 12 months."
                contentTrailing={
                    <div className="absolute top-4 right-4 md:right-5">
                        <DropdownIconSimple />
                    </div>
                }
            />

            <div className="flex flex-wrap gap-3 border-b border-secondary px-4 pt-3 pb-2.75 max-md:flex-col md:px-6">
                <div className="flex min-w-0 flex-1 flex-wrap gap-3">
                    <Button color="secondary" size="sm" className="max-lg:hidden">
                        Today
                    </Button>
                    <Select className="w-32 max-lg:hidden" size="sm" aria-label="Period" placeholder="Select period" items={periodItems} defaultValue="7-days">
                        {(item) => <Select.Item id={item.id}>{item.label}</Select.Item>}
                    </Select>
                    <DateRangePicker size="sm" aria-label="Date range" defaultValue={filterDateRange} />
                </div>
                <div className="flex shrink-0 items-center gap-3 max-md:w-full">
                    <Input
                        shortcut
                        className="min-w-0 max-md:flex-1 md:w-70"
                        size="sm"
                        aria-label="Search"
                        placeholder="Search"
                        icon={SearchLg}
                        value={search}
                        onChange={setSearch}
                    />
                    <Button aria-label="Filters" color="secondary" size="sm" iconLeading={FilterLines} className="md:hidden" />
                    <Button color="secondary" size="sm" iconLeading={FilterLines} iconTrailing={ChevronDown} className="max-md:hidden">
                        Filters
                    </Button>
                </div>
            </div>

            <Table aria-label="Team members" selectionMode="none" sortDescriptor={sortDescriptor} onSortChange={setSortDescriptor}>
                <Table.Header>
                    <Table.Head id="name" label="Company" isRowHeader allowsSorting className="w-full" />
                    <Table.Head id="status" label="Status" allowsSorting className="min-w-32.75 md:min-w-38" />
                    <Table.Head id="aboutTitle" label="About" allowsSorting className="min-w-80" />
                    <Table.Head id="users" label="Users" allowsSorting className="min-w-40 md:hidden xl:table-cell" />
                    <Table.Head id="licenseUse" label="License use" allowsSorting className="w-55 min-w-55" />
                    <Table.Head id="actions" />
                </Table.Header>
                <Table.Body
                    items={sortedItems}
                    renderEmptyState={() => <NoSearchResults query={search} itemsLabel="customers" onClearSearch={() => setSearch("")} />}
                >
                    {(item) => (
                        <Table.Row id={item.name}>
                            <Table.Cell>
                                <div className="flex items-center gap-3">
                                    <Avatar src={item.logoUrl} alt={item.name} size="md" />
                                    <div className="whitespace-nowrap">
                                        <p className="text-sm font-medium text-primary">{item.name}</p>
                                        <p className="text-sm text-tertiary">{item.website}</p>
                                    </div>
                                </div>
                            </Table.Cell>
                            <Table.Cell>
                                <BadgeWithDot size="sm" color={item.status === "Customer" ? "success" : "gray"}>
                                    {item.status}
                                </BadgeWithDot>
                            </Table.Cell>
                            <Table.Cell className="whitespace-nowrap">
                                <p className="text-sm font-medium text-primary">{item.aboutTitle}</p>
                                <p className="text-sm text-tertiary">{item.aboutDescription}</p>
                            </Table.Cell>
                            <Table.Cell className="pr-0 md:hidden xl:table-cell">
                                <div className="flex -space-x-1">
                                    <Avatar
                                        className="ring-[1.5px] ring-bg-primary"
                                        size="xs"
                                        src="https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80"
                                        alt="Olivia Rhye"
                                    />
                                    <Avatar
                                        className="ring-[1.5px] ring-bg-primary"
                                        size="xs"
                                        src="https://www.untitledui.com/images/avatars/phoenix-baker?fm=webp&q=80"
                                        alt="Phoenix Baker"
                                    />
                                    <Avatar
                                        className="ring-[1.5px] ring-bg-primary"
                                        size="xs"
                                        src="https://www.untitledui.com/images/avatars/lana-steiner?fm=webp&q=80"
                                        alt="Lana Steiner"
                                    />
                                    <Avatar
                                        className="ring-[1.5px] ring-bg-primary"
                                        size="xs"
                                        src="https://www.untitledui.com/images/avatars/demi-wilkinson?fm=webp&q=80"
                                        alt="Demi Wilkinson"
                                    />
                                    <Avatar
                                        className="ring-[1.5px] ring-bg-primary"
                                        size="xs"
                                        src="https://www.untitledui.com/images/avatars/candice-wu?fm=webp&q=80"
                                        alt="Candice Wu"
                                    />
                                    <Avatar
                                        size="xs"
                                        className="ring-[1.5px] ring-bg-primary"
                                        placeholder={<span className="text-xs font-semibold text-quaternary">+5</span>}
                                    />
                                </div>
                            </Table.Cell>
                            <Table.Cell>
                                <ProgressBar labelPosition="right" value={item.licenseUse} />
                            </Table.Cell>
                            <Table.Cell className="px-4">
                                <div className="flex items-center justify-end">
                                    <DropdownIconSimple />
                                </div>
                            </Table.Cell>
                        </Table.Row>
                    )}
                </Table.Body>
            </Table>
        </TableCard.Root>
    );
};

export const Table02AlternatingFills = () => {
    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>();

    const sortedItems = useMemo(() => {
        if (!sortDescriptor) return customers.items;

        return [...customers.items].sort((a, b) => {
            const first = a[sortDescriptor.column as keyof typeof a];
            const second = b[sortDescriptor.column as keyof typeof b];

            // Compare numbers or booleans
            if ((typeof first === "number" && typeof second === "number") || (typeof first === "boolean" && typeof second === "boolean")) {
                return sortDescriptor.direction === "descending" ? second - first : first - second;
            }

            // Compare strings
            if (typeof first === "string" && typeof second === "string") {
                let cmp = first.localeCompare(second);
                if (sortDescriptor.direction === "descending") {
                    cmp *= -1;
                }
                return cmp;
            }

            return 0;
        });
    }, [sortDescriptor]);

    const [selectedTeams, setSelectedTeams] = useState<Selection>(new Set(["design", "product"]));
    const selectedTeamUsers = teams.filter((team) => selectedTeams === "all" || selectedTeams.has(team.id)).reduce((sum, team) => sum + team.users, 0);

    return (
        <TableCard.Root>
            <TableCard.Header
                title="Customers"
                description="These companies have purchased in the last 12 months."
                contentTrailing={
                    <div className="absolute top-4 right-4 md:right-5">
                        <DropdownIconSimple />
                    </div>
                }
            />

            <div className="flex flex-wrap gap-3 border-b border-secondary px-4 pt-3 pb-2.75 md:px-6">
                <div className="hidden min-w-0 flex-1 flex-wrap gap-3 md:flex">
                    <Button aria-label="Filters" color="secondary" size="sm" iconLeading={FilterLines} />

                    <div className="flex items-center gap-1">
                        <div className="flex items-center gap-3">
                            <Select className="w-28" size="sm" aria-label="Filter field" placeholder="Filter" items={filterFieldItems} defaultValue="team">
                                {(item) => <Select.Item id={item.id}>{item.label}</Select.Item>}
                            </Select>
                            <Select
                                className="w-40"
                                size="sm"
                                aria-label="Operator"
                                placeholder="Operator"
                                items={operatorItems}
                                defaultValue="does-not-contain"
                            >
                                {(item) => <Select.Item id={item.id}>{item.label}</Select.Item>}
                            </Select>
                            <MultiSelect
                                className="w-52"
                                size="sm"
                                aria-label="Value"
                                placeholder="Select teams"
                                items={teamItems}
                                selectedKeys={selectedTeams}
                                onSelectionChange={setSelectedTeams}
                                supportingText={selectedTeamUsers > 0 ? `${selectedTeamUsers} users` : undefined}
                            >
                                {(item) => (
                                    <MultiSelect.Item
                                        id={item.id}
                                        supportingText={item.supportingText}
                                        selectionIndicator="checkbox"
                                        selectionIndicatorAlign="left"
                                    >
                                        {item.label}
                                    </MultiSelect.Item>
                                )}
                            </MultiSelect>
                        </div>
                        <CloseButton label="Remove filter" size="sm" />
                    </div>
                </div>
                <div className="flex shrink-0 items-start gap-3 max-md:w-full">
                    <Button color="secondary" size="sm" className="max-md:hidden">
                        Clear all
                    </Button>
                    <Button
                        color="secondary"
                        size="sm"
                        iconLeading={FilterLines}
                        className="w-full bg-[linear-gradient(var(--color-bg-primary_hover),var(--color-bg-primary_hover))] md:hidden"
                    >
                        <span className="flex items-center gap-1.5">
                            Edit filters
                            <Badge size="sm" type="modern" color="gray" className="-my-px">
                                1
                            </Badge>
                        </span>
                    </Button>
                </div>
            </div>

            <Table aria-label="Team members" selectionMode="none" sortDescriptor={sortDescriptor} onSortChange={setSortDescriptor}>
                <Table.Header className="bg-primary">
                    <Table.Head id="name" label="Company" isRowHeader allowsSorting className="w-full" />
                    <Table.Head id="status" label="Status" allowsSorting />
                    <Table.Head id="aboutTitle" label="About" allowsSorting className="md:min-w-80" />
                    <Table.Head id="users" label="Users" allowsSorting className="min-w-40 md:hidden xl:table-cell" />
                    <Table.Head id="licenseUse" label="License use" allowsSorting className="w-55 min-w-55" />
                    <Table.Head id="actions" />
                </Table.Header>
                <Table.Body items={sortedItems}>
                    {(item) => (
                        <Table.Row id={item.name} className="odd:bg-secondary">
                            <Table.Cell>
                                <div className="flex items-center gap-3">
                                    <Avatar src={item.logoUrl} alt={item.name} size="md" />
                                    <div className="whitespace-nowrap">
                                        <p className="text-sm font-medium text-primary">{item.name}</p>
                                        <p className="text-sm text-tertiary">{item.website}</p>
                                    </div>
                                </div>
                            </Table.Cell>
                            <Table.Cell>
                                <BadgeWithDot size="sm" color={item.status === "Customer" ? "success" : "gray"} type="modern">
                                    {item.status}
                                </BadgeWithDot>
                            </Table.Cell>
                            <Table.Cell className="whitespace-nowrap">
                                <p className="text-sm font-medium text-primary">{item.aboutTitle}</p>
                                <p className="text-sm text-tertiary">{item.aboutDescription}</p>
                            </Table.Cell>
                            <Table.Cell className="pr-0 md:hidden xl:table-cell">
                                <div className="flex -space-x-1">
                                    <Avatar
                                        className="ring-[1.5px] ring-bg-primary"
                                        size="xs"
                                        src="https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80&w=100"
                                        alt="Olivia Rhye"
                                    />
                                    <Avatar
                                        className="ring-[1.5px] ring-bg-primary"
                                        size="xs"
                                        src="https://www.untitledui.com/images/avatars/phoenix-baker?fm=webp&q=80&w=100"
                                        alt="Phoenix Baker"
                                    />
                                    <Avatar
                                        className="ring-[1.5px] ring-bg-primary"
                                        size="xs"
                                        src="https://www.untitledui.com/images/avatars/lana-steiner?fm=webp&q=80&w=100"
                                        alt="Lana Steiner"
                                    />
                                    <Avatar
                                        className="ring-[1.5px] ring-bg-primary"
                                        size="xs"
                                        src="https://www.untitledui.com/images/avatars/demi-wilkinson?fm=webp&q=80&w=100"
                                        alt="Demi Wilkinson"
                                    />
                                    <Avatar
                                        className="ring-[1.5px] ring-bg-primary"
                                        size="xs"
                                        src="https://www.untitledui.com/images/avatars/candice-wu?fm=webp&q=80&w=100"
                                        alt="Candice Wu"
                                    />
                                    <Avatar
                                        size="xs"
                                        className="ring-[1.5px] ring-bg-primary"
                                        placeholder={<span className="text-xs font-semibold text-quaternary">+5</span>}
                                    />
                                </div>
                            </Table.Cell>
                            <Table.Cell>
                                <ProgressBar labelPosition="right" value={item.licenseUse} />
                            </Table.Cell>
                            <Table.Cell className="px-4">
                                <div className="flex items-center justify-end">
                                    <DropdownIconSimple />
                                </div>
                            </Table.Cell>
                        </Table.Row>
                    )}
                </Table.Body>
            </Table>
        </TableCard.Root>
    );
};

export const Table03DividerLine = () => {
    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
        column: "id",
        direction: "descending",
    });

    const sortedItems = useMemo(() => {
        return invoices.items.sort((a, b) => {
            const first = a[sortDescriptor.column as keyof typeof a];
            const second = b[sortDescriptor.column as keyof typeof b];

            // Compare numbers or booleans
            if ((typeof first === "number" && typeof second === "number") || (typeof first === "boolean" && typeof second === "boolean")) {
                return sortDescriptor.direction === "descending" ? second - first : first - second;
            }

            // Compare strings
            if (typeof first === "string" && typeof second === "string") {
                let cmp = first.localeCompare(second);
                if (sortDescriptor.direction === "descending") {
                    cmp *= -1;
                }
                return cmp;
            }

            return 0;
        });
    }, [sortDescriptor]);

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("");
    };

    return (
        <TableCard.Root>
            <Table aria-label="Team members" selectionMode="multiple" sortDescriptor={sortDescriptor} onSortChange={setSortDescriptor}>
                <Table.Header>
                    <Table.Head id="id" label="Invoice" isRowHeader allowsSorting className="md:min-w-33" />
                    <Table.Head id="date" label="Date" className="md:min-w-44" />
                    <Table.Head id="status" label="Status" className="md:min-w-44" />
                    <Table.Head id="customer" label="Customer" className="w-full" />
                    <Table.Head id="purchase" label="Purchase" className="md:hidden xl:table-cell xl:min-w-55" />
                    <Table.Head id="actions" className="min-w-32.75" />
                </Table.Header>
                <Table.Body items={sortedItems}>
                    {(item) => (
                        <Table.Row id={item.id}>
                            <Table.Cell className="font-medium text-primary">#{item.id}</Table.Cell>
                            <Table.Cell className="whitespace-nowrap">
                                {new Date(item.date).toLocaleString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                            </Table.Cell>
                            <Table.Cell>
                                {item.status === "paid" ? (
                                    <BadgeWithIcon size="sm" color="success" iconLeading={Check} className="capitalize">
                                        {item.status}
                                    </BadgeWithIcon>
                                ) : item.status === "refunded" ? (
                                    <BadgeWithIcon size="sm" color="gray" iconLeading={ReverseLeft} className="capitalize">
                                        {item.status}
                                    </BadgeWithIcon>
                                ) : (
                                    <BadgeWithIcon size="sm" color="error" iconLeading={X} className="capitalize">
                                        {item.status}
                                    </BadgeWithIcon>
                                )}
                            </Table.Cell>
                            <Table.Cell>
                                <div className="flex items-center gap-3">
                                    <Avatar initials={getInitials(item.customer.name)} src={item.customer.avatarUrl} alt={item.customer.name} size="md" />
                                    <div className="whitespace-nowrap">
                                        <p className="text-sm font-medium text-primary">{item.customer.name}</p>
                                        <p className="text-sm text-tertiary">{item.customer.email}</p>
                                    </div>
                                </div>
                            </Table.Cell>
                            <Table.Cell className="whitespace-nowrap md:hidden xl:table-cell">{item.purchase}</Table.Cell>
                            <Table.Cell>
                                <div className="flex items-center gap-3">
                                    <Button size="sm" color="link-gray">
                                        Delete
                                    </Button>
                                    <Button size="sm" color="link-color">
                                        Edit
                                    </Button>
                                </div>
                            </Table.Cell>
                        </Table.Row>
                    )}
                </Table.Body>
            </Table>
            <PaginationCardDefault page={1} total={10} />
        </TableCard.Root>
    );
};

export const Table03AlternatingFills = () => {
    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
        column: "id",
        direction: "descending",
    });

    const sortedItems = useMemo(() => {
        return invoices.items.sort((a, b) => {
            const first = a[sortDescriptor.column as keyof typeof a];
            const second = b[sortDescriptor.column as keyof typeof b];

            // Compare numbers or booleans
            if ((typeof first === "number" && typeof second === "number") || (typeof first === "boolean" && typeof second === "boolean")) {
                return sortDescriptor.direction === "descending" ? second - first : first - second;
            }

            // Compare strings
            if (typeof first === "string" && typeof second === "string") {
                let cmp = first.localeCompare(second);
                if (sortDescriptor.direction === "descending") {
                    cmp *= -1;
                }
                return cmp;
            }

            return 0;
        });
    }, [sortDescriptor]);

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("");
    };

    return (
        <TableCard.Root>
            <Table aria-label="Team members" selectionMode="multiple" sortDescriptor={sortDescriptor} onSortChange={setSortDescriptor}>
                <Table.Header className="bg-primary">
                    <Table.Head id="id" label="Invoice" isRowHeader allowsSorting className="md:min-w-33" />
                    <Table.Head id="date" label="Date" className="md:min-w-44" />
                    <Table.Head id="status" label="Status" className="md:min-w-44" />
                    <Table.Head id="customer" label="Customer" className="w-full" />
                    <Table.Head id="purchase" label="Purchase" className="md:hidden xl:table-cell xl:min-w-55" />
                    <Table.Head id="actions" className="min-w-32.75" />
                </Table.Header>
                <Table.Body items={sortedItems}>
                    {(item) => (
                        <Table.Row id={item.id} className="odd:bg-secondary">
                            <Table.Cell className="font-medium text-primary">#{item.id}</Table.Cell>
                            <Table.Cell className="whitespace-nowrap">
                                {new Date(item.date).toLocaleString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                            </Table.Cell>
                            <Table.Cell>
                                {item.status === "paid" ? (
                                    <BadgeWithIcon size="sm" color="success" iconLeading={Check} className="capitalize">
                                        {item.status}
                                    </BadgeWithIcon>
                                ) : item.status === "refunded" ? (
                                    <BadgeWithIcon size="sm" color="gray" iconLeading={ReverseLeft} className="capitalize">
                                        {item.status}
                                    </BadgeWithIcon>
                                ) : (
                                    <BadgeWithIcon size="sm" color="error" iconLeading={X} className="capitalize">
                                        {item.status}
                                    </BadgeWithIcon>
                                )}
                            </Table.Cell>
                            <Table.Cell>
                                <div className="flex items-center gap-3">
                                    <Avatar initials={getInitials(item.customer.name)} src={item.customer.avatarUrl} alt={item.customer.name} size="md" />
                                    <div className="whitespace-nowrap">
                                        <p className="text-sm font-medium text-primary">{item.customer.name}</p>
                                        <p className="text-sm text-tertiary">{item.customer.email}</p>
                                    </div>
                                </div>
                            </Table.Cell>
                            <Table.Cell className="whitespace-nowrap md:hidden xl:table-cell">{item.purchase}</Table.Cell>
                            <Table.Cell>
                                <div className="flex items-center gap-3">
                                    <Button size="sm" color="link-gray">
                                        Delete
                                    </Button>
                                    <Button size="sm" color="link-color">
                                        Edit
                                    </Button>
                                </div>
                            </Table.Cell>
                        </Table.Row>
                    )}
                </Table.Body>
            </Table>
            <PaginationCardDefault page={1} total={10} />
        </TableCard.Root>
    );
};

export const Table04DividerLine = () => {
    return (
        <TableCard.Root>
            <TableCard.Header
                title="Files uploaded"
                contentTrailing={
                    <div className="flex items-center gap-3">
                        <Button size="sm" color="secondary">
                            Download all
                        </Button>
                        <Button size="sm" iconLeading={UploadCloud02}>
                            Upload
                        </Button>
                    </div>
                }
            />
            <Table aria-label="Team members" selectionMode="multiple">
                <Table.Header>
                    <Table.Head id="name" label="File name" isRowHeader className="w-full" />
                    <Table.Head id="size" label="File size" className="min-w-44" />
                    <Table.Head id="uploadedAt" label="Date uploaded" className="md:min-w-44" />
                    <Table.Head id="updatedAt" label="Last updated" className="md:hidden xl:table-cell xl:min-w-44" />
                    <Table.Head id="uploadedBy" label="Uploaded by" className="md:min-w-44" />
                    <Table.Head id="actions" />
                </Table.Header>
                <Table.Body items={uploadedFiles.items}>
                    {(item) => (
                        <Table.Row id={item.name}>
                            <Table.Cell>
                                <div className="flex items-center gap-3">
                                    <FileIcon type={item.name.split(".")[1] ?? ""} theme="light" className="size-10 dark:hidden" />
                                    <FileIcon type={item.name.split(".")[1] ?? ""} theme="dark" className="size-10 not-dark:hidden" />

                                    <div className="whitespace-nowrap">
                                        <p className="text-sm font-medium text-primary">{item.name}</p>
                                        <p className="text-sm text-tertiary">{item.size}</p>
                                    </div>
                                </div>
                            </Table.Cell>
                            <Table.Cell className="whitespace-nowrap">{item.size}</Table.Cell>
                            <Table.Cell className="whitespace-nowrap">{item.uploadedAt}</Table.Cell>
                            <Table.Cell className="whitespace-nowrap md:hidden xl:table-cell">{item.updatedAt}</Table.Cell>
                            <Table.Cell className="whitespace-nowrap">{item.uploadedBy}</Table.Cell>
                            <Table.Cell className="px-4">
                                <div className="flex items-center justify-end">
                                    <DropdownIconSimple />
                                </div>
                            </Table.Cell>
                        </Table.Row>
                    )}
                </Table.Body>
            </Table>
        </TableCard.Root>
    );
};

export const Table04AlternatingFills = () => {
    return (
        <TableCard.Root>
            <TableCard.Header
                title="Files uploaded"
                contentTrailing={
                    <div className="flex items-center gap-3">
                        <Button size="sm" color="secondary">
                            Download all
                        </Button>
                        <Button size="sm" iconLeading={UploadCloud02}>
                            Upload
                        </Button>
                    </div>
                }
            />
            <Table aria-label="Team members" selectionMode="multiple">
                <Table.Header className="bg-primary">
                    <Table.Head id="name" label="File name" isRowHeader className="w-full" />
                    <Table.Head id="size" label="File size" className="md:min-w-44" />
                    <Table.Head id="uploadedAt" label="Date uploaded" className="md:min-w-44" />
                    <Table.Head id="updatedAt" label="Last updated" className="md:hidden xl:table-cell xl:min-w-44" />
                    <Table.Head id="uploadedBy" label="Uploaded by" className="md:min-w-44" />
                    <Table.Head id="actions" />
                </Table.Header>
                <Table.Body items={uploadedFiles.items}>
                    {(item) => (
                        <Table.Row id={item.name} className="odd:bg-secondary">
                            <Table.Cell>
                                <div className="flex items-center gap-3">
                                    <FileIcon type={item.name.split(".")[1] ?? ""} theme="light" className="size-10 dark:hidden" />
                                    <FileIcon type={item.name.split(".")[1] ?? ""} theme="dark" className="size-10 not-dark:hidden" />

                                    <div className="whitespace-nowrap">
                                        <p className="text-sm font-medium text-primary">{item.name}</p>
                                        <p className="text-sm text-tertiary">{item.size}</p>
                                    </div>
                                </div>
                            </Table.Cell>
                            <Table.Cell className="whitespace-nowrap">{item.size}</Table.Cell>
                            <Table.Cell className="whitespace-nowrap">{item.uploadedAt}</Table.Cell>
                            <Table.Cell className="whitespace-nowrap md:hidden xl:table-cell">{item.updatedAt}</Table.Cell>
                            <Table.Cell className="whitespace-nowrap">{item.uploadedBy}</Table.Cell>
                            <Table.Cell className="px-4">
                                <div className="flex items-center justify-end">
                                    <DropdownIconSimple />
                                </div>
                            </Table.Cell>
                        </Table.Row>
                    )}
                </Table.Body>
            </Table>
        </TableCard.Root>
    );
};

const viewTabs = [
    { id: "all", label: "View all" },
    { id: "active", label: "Active" },
    { id: "archived", label: "Archived" },
];

export const TableNoVendorsFound = () => {
    const [selectedTab, setSelectedTab] = useState<Key>("all");

    return (
        <TableCard.Root>
            <TableCard.Header
                title="Vendor movements"
                badge="240 vendors"
                description="Keep track of vendor and their security ratings."
                contentTrailing={
                    <>
                        <div className="flex gap-3 md:pr-8">
                            <Button color="secondary" size="sm" iconLeading={UploadCloud02}>
                                Import
                            </Button>
                            <Button size="sm" iconLeading={Plus}>
                                Add vendor
                            </Button>
                        </div>
                        <div className="absolute top-4 right-4 md:right-5">
                            <DropdownIconSimple />
                        </div>
                    </>
                }
            />

            <div className="flex flex-wrap gap-3 border-b border-secondary px-4 pt-3 pb-2.75 max-md:flex-col md:px-6">
                <div className="flex min-w-0 flex-1 flex-wrap gap-3">
                    <Tabs selectedKey={selectedTab} onSelectionChange={setSelectedTab} className="w-auto">
                        <TabList size="sm" type="button-minimal" items={viewTabs} />
                    </Tabs>
                </div>
                <div className="flex shrink-0 items-center gap-3 max-md:w-full">
                    <Input
                        shortcut
                        className="min-w-0 max-md:flex-1 md:w-70"
                        size="sm"
                        aria-label="Search"
                        placeholder="Search"
                        defaultValue="Stripe"
                        icon={SearchLg}
                    />
                    <Button color="secondary" size="sm" iconLeading={FilterLines} className="max-md:hidden">
                        Filters
                    </Button>
                    <Button aria-label="Filters" color="secondary" size="sm" iconLeading={FilterLines} className="md:hidden" />
                </div>
            </div>

            <div className="flex items-center justify-center overflow-hidden px-8 py-20">
                <EmptyState size="sm">
                    <EmptyState.Header pattern="none">
                        <EmptyState.FeaturedIcon color="gray" theme="modern-neue" />
                    </EmptyState.Header>

                    <EmptyState.Content>
                        <EmptyState.Title>No vendors found</EmptyState.Title>
                        <EmptyState.Description>
                            Your search “Stripe” did not match any vendors. Please try again or create add a new vendor.
                        </EmptyState.Description>
                    </EmptyState.Content>

                    <EmptyState.Footer>
                        <Button size="sm" color="secondary">
                            Clear search
                        </Button>
                        <Button size="sm" iconLeading={Plus}>
                            New project
                        </Button>
                    </EmptyState.Footer>
                </EmptyState>
            </div>

            <PaginationCardMinimal align="right" />
        </TableCard.Root>
    );
};

export const TableSomethingWentWrong = () => {
    return (
        <TableCard.Root>
            <TableCard.Header
                title="Team members"
                badge="100 users"
                contentTrailing={
                    <div className="absolute top-4 right-4 md:right-5">
                        <DropdownIconSimple />
                    </div>
                }
            />

            <div className="flex items-center justify-center overflow-hidden px-8 py-20">
                <EmptyState size="sm">
                    <EmptyState.Header pattern="none">
                        <EmptyState.FeaturedIcon color="error" theme="light" icon={AlertCircle} />
                    </EmptyState.Header>

                    <EmptyState.Content>
                        <EmptyState.Title>Something went wrong...</EmptyState.Title>
                        <EmptyState.Description>
                            We had some trouble loading this page. Please refresh the page or{" "}
                            <a
                                href="#"
                                className="rounded-xs underline decoration-utility-neutral-300 underline-offset-3 outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                            >
                                get in touch
                            </a>{" "}
                            for support.
                        </EmptyState.Description>
                    </EmptyState.Content>

                    <EmptyState.Footer>
                        <Button size="sm">Try again</Button>
                    </EmptyState.Footer>
                </EmptyState>
            </div>
        </TableCard.Root>
    );
};

const avatarRadiusData = [
    { src: "https://www.untitledui.com/images/avatars/sienna-hewitt?fm=webp&q=80" },
    { src: "https://www.untitledui.com/images/avatars/ammar-foley?fm=webp&q=80" },
    { src: "https://www.untitledui.com/images/avatars/mathilde-lewis?fm=webp&q=80" },
    { src: "https://www.untitledui.com/images/avatars/caitlyn-king?fm=webp&q=80" },
    { src: "https://www.untitledui.com/images/avatars/lily-rose-chedjou?fm=webp&q=80" },
    { src: "https://www.untitledui.com/images/avatars/olly-schroeder?fm=webp&q=80" },
    { src: "https://www.untitledui.com/images/avatars/fleur-cook?fm=webp&q=80" },
    { src: "https://www.untitledui.com/images/avatars/julius-vaughan?fm=webp&q=80" },
    { src: "https://www.untitledui.com/images/avatars/amelie-laurent?fm=webp&q=80" },
];

export const TableNoUsersFound = () => {
    return (
        <TableCard.Root>
            <TableCard.Header
                title="Users"
                badge={
                    <BadgeWithDot color="success" size="sm" type="modern">
                        128 online
                    </BadgeWithDot>
                }
                description="Keep track of vendor and their security ratings."
                contentTrailing={
                    <>
                        <div className="flex gap-3 md:pr-8">
                            <Button color="secondary" size="sm" iconLeading={UploadCloud02}>
                                Import
                            </Button>
                            <Button size="sm" iconLeading={Plus}>
                                Add vendor
                            </Button>
                        </div>
                        <div className="absolute top-4 right-4 md:right-5">
                            <DropdownIconSimple />
                        </div>
                    </>
                }
            />

            <div className="flex flex-wrap gap-3 border-b border-secondary px-4 pt-3 pb-2.75 md:px-6">
                <div className="flex min-w-0 flex-1 flex-wrap gap-3">
                    <Input
                        shortcut
                        className="min-w-0 flex-1 sm:max-w-70"
                        size="sm"
                        aria-label="Search"
                        placeholder="Search"
                        defaultValue="Ava Green"
                        icon={SearchLg}
                    />
                </div>
                <div className="flex shrink-0 items-center gap-3">
                    <DateRangePicker aria-label="Select dates" size="sm" className="max-md:hidden" />
                    <Button color="secondary" size="sm" iconLeading={FilterLines} iconTrailing={ChevronDown}>
                        Filters
                    </Button>
                </div>
            </div>

            <div className="flex items-center justify-center overflow-hidden px-8 py-20">
                <EmptyState size="sm">
                    <EmptyState.Header pattern="none" className="my-16">
                        <EmptyState.AvatarRadius avatars={avatarRadiusData} />
                        <EmptyState.FeaturedIcon icon={SearchLg} color="gray" theme="modern" size="md" className="text-fg-quaternary" />
                    </EmptyState.Header>

                    <EmptyState.Content>
                        <EmptyState.Title>No users found</EmptyState.Title>
                        <EmptyState.Description>Your search did not match any users.</EmptyState.Description>
                    </EmptyState.Content>

                    <EmptyState.Footer>
                        <Button size="sm" color="secondary">
                            Clear search
                        </Button>
                        <Button size="sm" iconLeading={Plus}>
                            Add user
                        </Button>
                    </EmptyState.Footer>
                </EmptyState>
            </div>

            <PaginationCardMinimal />
        </TableCard.Root>
    );
};

const avatarGridData = [
    { src: "https://www.untitledui.com/logos/app-icons/nextjs.png" },
    { src: "https://www.untitledui.com/logos/app-icons/figma.png" },
    { src: "https://www.untitledui.com/logos/app-icons/anthropic.png" },
    { src: "https://www.untitledui.com/logos/app-icons/gmail.png" },
    { src: "https://www.untitledui.com/logos/app-icons/vite.png" },
    { src: "https://www.untitledui.com/logos/app-icons/square.png" },
    { src: "https://www.untitledui.com/logos/app-icons/prisma.png" },
    { src: "https://www.untitledui.com/logos/app-icons/firebase.png" },
    { src: "https://www.untitledui.com/logos/app-icons/github.png" },
    { src: "https://www.untitledui.com/logos/app-icons/zapier.png" },
    { src: "https://www.untitledui.com/logos/app-icons/framer.png" },
    { src: "https://www.untitledui.com/logos/app-icons/webflow.png" },
    { src: "https://www.untitledui.com/logos/app-icons/nuxt.png" },
    { src: "https://www.untitledui.com/logos/app-icons/netlify.png" },
    { src: "https://www.untitledui.com/logos/app-icons/bolt.png" },
    { src: "https://www.untitledui.com/logos/app-icons/notion.png" },
    { src: "https://www.untitledui.com/logos/app-icons/tailwind-css.png" },
    { src: "https://www.untitledui.com/logos/app-icons/slanted-square.png" },
    { src: "https://www.untitledui.com/logos/app-icons/vercel.png" },
    { src: "https://www.untitledui.com/logos/app-icons/replit.png" },
    { src: "https://www.untitledui.com/logos/app-icons/airtable.png" },
    { src: "https://www.untitledui.com/logos/app-icons/supabase.png" },
    { src: "https://www.untitledui.com/logos/app-icons/cursor.png" },
    { src: "https://www.untitledui.com/logos/app-icons/linear.png" },
    { src: "https://www.untitledui.com/logos/app-icons/react.png" },
];

export const TableAddFirstIntegration = () => {
    return (
        <TableCard.Root>
            <TableCard.Header
                title="Integrations"
                description="Manage custom integrations and workflows."
                contentTrailing={
                    <div className="flex items-center">
                        <Button color="secondary" size="sm" iconLeading={Plus}>
                            New integration
                        </Button>
                    </div>
                }
            />

            <div className="flex items-center justify-center overflow-hidden px-8 py-20">
                <EmptyState size="sm">
                    <EmptyState.Header pattern="none" className="mb-6">
                        <EmptyState.AvatarGrid avatars={avatarGridData} />
                    </EmptyState.Header>

                    <EmptyState.Content>
                        <EmptyState.Title>Add your first integration</EmptyState.Title>
                        <EmptyState.Description>Connect the tools you use every day to automate workflows and keep your data in sync.</EmptyState.Description>
                    </EmptyState.Content>

                    <EmptyState.Footer>
                        <Button size="sm" color="secondary" iconLeading={Plus}>
                            New integration
                        </Button>
                    </EmptyState.Footer>
                </EmptyState>
            </div>
        </TableCard.Root>
    );
};

const avatarRowData = [
    { src: "https://www.untitledui.com/images/avatars/marco-kelly?fm=webp&q=80" },
    { src: "https://www.untitledui.com/images/avatars/lily-rose-chedjou?fm=webp&q=80" },
    { src: "https://www.untitledui.com/images/avatars/ammar-foley?fm=webp&q=80" },
    { src: "https://www.untitledui.com/images/avatars/sienna-hewitt?fm=webp&q=80" },
    { src: "https://www.untitledui.com/images/avatars/caitlyn-king?fm=webp&q=80" },
    { src: "https://www.untitledui.com/images/avatars/mathilde-lewis?fm=webp&q=80" },
    { src: "https://www.untitledui.com/images/avatars/zahra-christensen?fm=webp&q=80" },
    { src: "https://www.untitledui.com/images/avatars/olly-schroeder?fm=webp&q=80" },
];

export const TableInviteFirstUser = () => {
    return (
        <TableCard.Root>
            <TableCard.Header
                title="Users"
                description="Manage team members, external users, and their access."
                contentTrailing={
                    <div className="flex gap-3">
                        <Button color="secondary" size="sm" iconLeading={DownloadCloud02}>
                            Export CSV
                        </Button>
                        <Button size="sm" iconLeading={Plus}>
                            Add user
                        </Button>
                    </div>
                }
            />

            <div className="flex items-center justify-center overflow-hidden px-8 py-20">
                <EmptyState size="sm">
                    <EmptyState.Header pattern="none" className="mb-6">
                        <EmptyState.AvatarRow avatars={avatarRowData}>
                            <EmptyState.FeaturedIcon icon={UsersPlus} color="gray" theme="modern" className="text-fg-quaternary" />
                        </EmptyState.AvatarRow>
                    </EmptyState.Header>

                    <EmptyState.Content>
                        <EmptyState.Title>Invite your first user</EmptyState.Title>
                        <EmptyState.Description>Add your team members and external users.</EmptyState.Description>
                    </EmptyState.Content>

                    <EmptyState.Footer>
                        <Button size="sm" color="secondary" iconLeading={Link03}>
                            Create link
                        </Button>
                        <Button size="sm" iconLeading={Plus}>
                            Add user
                        </Button>
                    </EmptyState.Footer>
                </EmptyState>
            </div>
        </TableCard.Root>
    );
};

export const TableOffline = () => {
    return (
        <TableCard.Root>
            <TableCard.Header
                title="My orders"
                contentTrailing={
                    <div className="absolute top-4 right-4 md:right-5">
                        <DropdownIconSimple />
                    </div>
                }
            />

            <div className="flex items-center justify-center overflow-hidden px-8 py-20">
                <EmptyState size="sm">
                    <EmptyState.Header pattern="none">
                        <EmptyState.FeaturedIcon icon={WifiOff} color="gray" theme="modern" />
                    </EmptyState.Header>

                    <EmptyState.Content>
                        <EmptyState.Title>You’re offline</EmptyState.Title>
                        <EmptyState.Description>
                            Please check your internet connection and try again. If the issue continues,{" "}
                            <a
                                href="#"
                                className="rounded-xs underline decoration-utility-neutral-300 underline-offset-3 outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                            >
                                contact support
                            </a>
                            .
                        </EmptyState.Description>
                    </EmptyState.Content>

                    <EmptyState.Footer>
                        <Button size="sm" iconLeading={RefreshCw02}>
                            Try again
                        </Button>
                    </EmptyState.Footer>

                    <p className="mt-5 text-xs text-quaternary">ERR_INTERNET_DISCONNECTED · Last synced 2 minutes ago</p>
                </EmptyState>
            </div>
        </TableCard.Root>
    );
};
