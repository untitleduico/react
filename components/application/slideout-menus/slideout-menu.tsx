"use client";

import { type ComponentPropsWithRef, type ReactNode, type RefAttributes } from "react";
import type {
    DialogProps as AriaDialogProps,
    ModalOverlayProps as AriaModalOverlayProps,
    ModalRenderProps as AriaModalRenderProps,
} from "react-aria-components";
import { Dialog as AriaDialog, DialogTrigger as AriaDialogTrigger, Modal as AriaModal, ModalOverlay as AriaModalOverlay } from "react-aria-components";
import { CloseButton } from "@/components/base/buttons/close-button";
import { cx } from "@/utils/cx";
import { IN_HOST_LAYER, useFocusedHostLayer, useForeignOverlaysOnTop, withHostLayerOffset } from "@/utils/overlay-host";

interface ModalOverlayProps extends AriaModalOverlayProps, RefAttributes<HTMLDivElement> {}

export const ModalOverlay = (props: ModalOverlayProps) => {
    // Inside another library's modal layer (e.g. a shadcn/ui Sheet), render into it.
    const host = useFocusedHostLayer();

    return (
        <AriaModalOverlay
            {...props}
            {...(host && !props.UNSTABLE_portalContainer
                ? { UNSTABLE_portalContainer: host, style: withHostLayerOffset(host, props.style), [IN_HOST_LAYER]: "" }
                : {})}
            className={(state) =>
                cx(
                    // Figma's overlay has a background blur of 16, which is blur(8px) in CSS
                    "fixed inset-0 flex min-h-dvh w-full items-center justify-end bg-primary-solid/70 pl-6 outline-hidden backdrop-blur-sm ease-linear md:pl-10",
                    state.isEntering && "duration-300 animate-in fade-in",
                    state.isExiting && "duration-500 animate-out fade-out",
                    typeof props.className === "function" ? props.className(state) : props.className,
                )
            }
        />
    );
};
ModalOverlay.displayName = "ModalOverlay";

interface ModalProps extends AriaModalOverlayProps, RefAttributes<HTMLDivElement> {}

export const Modal = (props: ModalProps) => {
    // Keeps menus and popovers of other libraries opened from inside the slideout usable.
    useForeignOverlaysOnTop();

    return (
        <AriaModal
            {...props}
            className={(state) =>
                cx(
                    "inset-y-0 right-0 h-full w-full max-w-100 shadow-xl transition",
                    state.isEntering && "duration-300 animate-in slide-in-from-right",
                    state.isExiting && "duration-500 animate-out slide-out-to-right",
                    typeof props.className === "function" ? props.className(state) : props.className,
                )
            }
        />
    );
};
Modal.displayName = "Modal";

interface DialogProps extends AriaDialogProps, RefAttributes<HTMLElement> {}

export const Dialog = (props: DialogProps) => (
    <AriaDialog
        role="dialog"
        aria-label="Slideout menu"
        {...props}
        className={cx("relative flex size-full flex-col items-start overflow-y-auto bg-primary ring-1 ring-secondary outline-hidden", props.className)}
    />
);
Dialog.displayName = "Dialog";

interface SlideoutMenuProps extends Omit<AriaModalOverlayProps, "children">, RefAttributes<HTMLDivElement> {
    /** The content of the menu. Can be a render prop that receives the modal state along with a `close` function. */
    children: ReactNode | ((children: AriaModalRenderProps & { close: () => void }) => ReactNode);
    /** The class name applied to the inner dialog, while `className` styles the sliding panel. */
    dialogClassName?: string;
}

const Menu = ({ children, dialogClassName, ...props }: SlideoutMenuProps) => {
    return (
        <ModalOverlay {...props}>
            <Modal className={(state) => cx(typeof props.className === "function" ? props.className(state) : props.className)}>
                {(state) => (
                    <Dialog className={dialogClassName}>
                        {({ close }) => {
                            return typeof children === "function" ? children({ ...state, close }) : children;
                        }}
                    </Dialog>
                )}
            </Modal>
        </ModalOverlay>
    );
};
Menu.displayName = "SlideoutMenu";

const Content = ({ role = "main", ...props }: ComponentPropsWithRef<"div">) => {
    return <div role={role} {...props} className={cx("flex size-full flex-col gap-6 overflow-y-auto overscroll-auto px-4 pb-6 md:px-6", props.className)} />;
};
Content.displayName = "SlideoutContent";

interface SlideoutHeaderProps extends ComponentPropsWithRef<"header"> {
    /** Handler called when the close button in the top right corner is pressed. */
    onClose?: () => void;
    /**
     * The size of the close button in the top right corner.
     * @default "sm"
     */
    closeButtonSize?: "sm" | "md";
}

const Header = ({ className, children, onClose, closeButtonSize = "sm", ...props }: SlideoutHeaderProps) => {
    return (
        <header {...props} className={cx("relative z-1 w-full px-4 pt-5 pb-6 md:px-6 md:pt-6", className)}>
            {children}
            <CloseButton size={closeButtonSize} className="absolute top-3 right-3 shrink-0" onClick={onClose} />
        </header>
    );
};
Header.displayName = "SlideoutHeader";

const Footer = (props: ComponentPropsWithRef<"footer">) => {
    // The top border sits outside the footer, so it is drawn over the content that scrolls under it.
    return (
        <footer {...props} className={cx("relative z-1 w-full bg-primary p-4 shadow-[0px_-1px_0px_0px] shadow-border-secondary md:px-6", props.className)} />
    );
};
Footer.displayName = "SlideoutFooter";

const SlideoutMenu = Menu as typeof Menu & {
    Trigger: typeof AriaDialogTrigger;
    Content: typeof Content;
    Header: typeof Header;
    Footer: typeof Footer;
};
SlideoutMenu.displayName = "SlideoutMenu";

SlideoutMenu.Trigger = AriaDialogTrigger;
SlideoutMenu.Content = Content;
SlideoutMenu.Header = Header;
SlideoutMenu.Footer = Footer;

export { SlideoutMenu };
