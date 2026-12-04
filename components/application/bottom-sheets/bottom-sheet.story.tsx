import type { FC } from "react";
import * as BottomSheetComponents from "./bottom-sheet.demo";

export default {
    title: "Application/Bottom sheet",
    decorators: [
        (Story: FC) => (
            <div className="flex min-h-screen items-start p-8">
                <Story />
            </div>
        ),
    ],
};

export const BottomSheetMenuItems = () => <BottomSheetComponents.BottomSheetMenuItems />;
BottomSheetMenuItems.storyName = "Bottom sheet menu items";

export const BottomSheetMenuItemIcons = () => <BottomSheetComponents.BottomSheetMenuItemIcons />;
BottomSheetMenuItemIcons.storyName = "Bottom sheet menu item icons";

export const BottomSheetMenu = () => <BottomSheetComponents.BottomSheetMenu />;
BottomSheetMenu.storyName = "Bottom sheet menu";

export const BottomSheetSnapPoints = () => <BottomSheetComponents.BottomSheetSnapPoints />;
BottomSheetSnapPoints.storyName = "Bottom sheet snap points";
