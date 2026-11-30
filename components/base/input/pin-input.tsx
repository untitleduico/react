"use client";

import type { ComponentPropsWithRef } from "react";
import { createContext, useContext, useId } from "react";
import { OTPInput, OTPInputContext } from "input-otp";
import { HintText } from "@/components/base/input/hint-text";
import { Label as LabelBase } from "@/components/base/input/label";
import { cx } from "@/utils/cx";

type PinInputSize = "xxxs" | "xxs" | "xs" | "sm" | "md" | "lg";

type PinInputContextType = {
    /** The size the root was rendered with, used by the slots and the caret to pick their dimensions and type scale. */
    size: PinInputSize;
    /** Whether the root marked the input as disabled. */
    disabled: boolean;
    /** Generated id shared by the input, its label and its description so they stay wired together. */
    id: string;
    /** Whether the root marked the entered code as invalid. */
    invalid: boolean;
};

const PinInputContext = createContext<PinInputContextType>({
    size: "sm",
    id: "",
    disabled: false,
    invalid: false,
});

export const usePinInputContext = () => {
    const context = useContext(PinInputContext);

    if (!context) {
        throw new Error("The 'usePinInputContext' hook must be used within a '<PinInput />'");
    }

    return context;
};

interface RootProps extends ComponentPropsWithRef<"div"> {
    /** Sets the dimensions, corner radius and type scale of every slot, plus the gap between them. Shared with the sub-components through context. */
    size?: PinInputSize;
    /** Whether the pin cannot be edited. Disables the underlying input and dims the slots. */
    disabled?: boolean;
    /** Whether the entered pin failed validation. Renders the slots in the error style and marks each one `aria-invalid`. */
    invalid?: boolean;
}

const Root = ({ className, size = "md", disabled = false, invalid = false, ...props }: RootProps) => {
    const id = useId();

    return (
        <PinInputContext.Provider value={{ size, disabled, id, invalid }}>
            <div role="group" className={cx("flex h-max flex-col gap-1.5", className)} {...props} />
        </PinInputContext.Provider>
    );
};
Root.displayName = "Root";

// States of the input-sized slots (`xxxs`, `xxs` and `xs`).
const inputStates = {
    filled: "text-primary",
    focused: "ring-2 ring-brand",
    invalid: "ring-error_subtle",
    invalidFocused: "ring-2 ring-error",
};

// States of the large verification code slots (`sm`, `md` and `lg`).
const megaStates = {
    filled: "text-brand-tertiary_alt ring-2 ring-brand",
    focused: "ring-2 ring-brand outline-2 outline-offset-2 outline-focus-ring",
    invalid: "text-error-primary ring-1 ring-error_subtle",
    invalidFocused: "text-error-primary ring-error_subtle",
};

const styles = {
    xxxs: {
        group: "gap-1.5 h-9",
        slot: "size-9 px-3 py-2 text-sm rounded-lg font-medium text-placeholder/50",
        caret: "text-sm font-medium",
        separator: "h-9 text-sm text-fg-quaternary",
        states: inputStates,
    },
    xxs: {
        group: "gap-2 h-10",
        slot: "size-10 px-3 py-2 text-md rounded-lg font-medium text-placeholder/50",
        caret: "text-md font-medium",
        separator: "h-10 text-md text-placeholder/50",
        states: inputStates,
    },
    xs: {
        group: "gap-2 h-11",
        slot: "size-11 px-3.5 py-2.5 text-md rounded-lg font-medium text-placeholder/50",
        caret: "text-md font-medium",
        separator: "h-11 text-md text-placeholder/50",
        states: inputStates,
    },
    sm: {
        group: "gap-2 h-16",
        slot: "size-16 px-2 py-0.5 text-display-lg rounded-[10px] font-medium",
        caret: "text-display-lg font-medium",
        separator: "h-16 text-display-lg text-placeholder/50",
        states: megaStates,
    },
    md: {
        group: "gap-3 h-20",
        slot: "size-20 px-2 py-2.5 text-display-lg font-medium",
        caret: "text-display-lg font-medium",
        separator: "h-20 text-display-lg text-placeholder/50",
        states: megaStates,
    },
    lg: {
        group: "gap-3 h-24",
        slot: "size-24 px-2 py-3 text-display-xl font-medium",
        caret: "text-display-xl font-medium",
        separator: "h-24 text-display-xl text-placeholder/50",
        states: megaStates,
    },
};

type GroupProps = ComponentPropsWithRef<typeof OTPInput> & {
    /** Character width forwarded to the hidden input as its `size` attribute. Named `width` so it does not clash with the pin input's own `size`. */
    width?: number;
    /** Additional classes for the hidden text input that sits behind the slots and receives the typing. */
    inputClassName?: string;
};

const Group = ({ inputClassName, containerClassName, width, maxLength = 4, ...props }: GroupProps) => {
    const { id, size, disabled } = usePinInputContext();

    return (
        <OTPInput
            {...props}
            size={width}
            maxLength={maxLength}
            disabled={disabled}
            id={"pin-input-" + id}
            aria-label="Enter your pin"
            aria-labelledby={"pin-input-label-" + id}
            aria-describedby={"pin-input-description-" + id}
            containerClassName={cx("flex flex-row", styles[size].group, containerClassName)}
            className={cx("disabled:cursor-not-allowed", inputClassName)}
        />
    );
};
Group.displayName = "Group";

const Slot = ({
    index,
    className,
    ...props
}: ComponentPropsWithRef<"div"> & {
    /** Zero-based position of the slot in the group. Selects which character of the entered value it displays, whether it shows the caret, and what its `aria-label` announces. */
    index: number;
}) => {
    const { size, disabled, invalid } = usePinInputContext();
    const { slots, isFocused } = useContext(OTPInputContext);

    const slot = slots[index];
    const states = styles[size].states;
    const isActive = isFocused && slot?.isActive;

    return (
        <div
            {...props}
            aria-invalid={invalid}
            aria-label={"Enter digit " + (index + 1) + " of " + slots.length}
            className={cx(
                "relative flex items-center justify-center rounded-xl bg-primary text-center text-placeholder/40 shadow-xs ring-1 ring-primary transition-[box-shadow,background-color] duration-100 ease-linear ring-inset",
                styles[size].slot,
                slot?.char && states.filled,
                isActive && states.focused,
                disabled && "opacity-50",
                invalid && (isActive ? states.invalidFocused : states.invalid),
                className,
            )}
        >
            {slot?.char ? slot.char : slot?.hasFakeCaret ? <FakeCaret size={size} /> : 0}
        </div>
    );
};
Slot.displayName = "Slot";

const FakeCaret = ({ size = "md" }: { size?: PinInputSize }) => {
    return <div className={cx("pointer-events-none h-[1em] w-0.5 animate-caret-blink bg-fg-brand-primary", styles[size].caret)} />;
};

const Separator = (props: ComponentPropsWithRef<"div">) => {
    const { size, disabled } = usePinInputContext();

    return (
        // The dash uses the text size of the slots and is centered on them.
        <div
            role="separator"
            {...props}
            className={cx("flex items-center justify-center font-medium", styles[size].separator, disabled && "opacity-50", props.className)}
        >
            -
        </div>
    );
};
Separator.displayName = "Separator";

const Label = (props: ComponentPropsWithRef<typeof LabelBase>) => {
    const { id } = usePinInputContext();

    return <LabelBase {...props} htmlFor={"pin-input-" + id} id={"pin-input-label-" + id} />;
};
Label.displayName = "Label";

const Description = (props: ComponentPropsWithRef<typeof HintText>) => {
    const { id, size } = usePinInputContext();

    return <HintText {...props} id={"pin-input-description-" + id} role="description" className={cx(size === "xxxs" && "text-xs")} />;
};
Description.displayName = "Description";

const PinInput = Root as typeof Root & {
    Slot: typeof Slot;
    Label: typeof Label;
    Group: typeof Group;
    Separator: typeof Separator;
    Description: typeof Description;
};
PinInput.Slot = Slot;
PinInput.Label = Label;
PinInput.Group = Group;
PinInput.Separator = Separator;
PinInput.Description = Description;

export { PinInput };
