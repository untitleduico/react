"use client";

import { TextArea } from "@/components/base/textarea/textarea";

export const DefaultDemo = () => {
    return (
        <TextArea
            isRequired
            placeholder="Enter a description"
            label="Description"
            tooltip="This is a tooltip"
            hint="This is a hint text to help user."
            rows={5}
        />
    );
};

export const DisabledDemo = () => {
    return (
        <TextArea
            isRequired
            isDisabled
            placeholder="Enter a description"
            label="Description"
            tooltip="This is a tooltip"
            hint="This is a hint text to help user."
            rows={5}
        />
    );
};

export const InvalidDemo = () => {
    return (
        <TextArea
            isRequired
            isInvalid
            placeholder="Enter a description"
            label="Description"
            tooltip="This is a tooltip"
            hint="This is an error message."
            rows={5}
        />
    );
};

export const Textarea = () => {
    return (
        <div className="flex w-full max-w-md flex-col gap-8">
            <div className="flex flex-col gap-4">
                <TextArea
                    isRequired
                    size="sm"
                    placeholder="Enter a description"
                    label="Description"
                    tooltip="This is a tooltip"
                    hint="This is a hint text to help user."
                    rows={5}
                />
                <TextArea
                    isRequired
                    isDisabled
                    size="sm"
                    placeholder="Enter a description"
                    label="Description"
                    tooltip="This is a tooltip"
                    hint="This is a hint text to help user."
                    rows={5}
                />
                <TextArea
                    isRequired
                    isInvalid
                    size="sm"
                    placeholder="Enter a description"
                    label="Description"
                    tooltip="This is a tooltip"
                    hint="This is an error message."
                    rows={5}
                />
            </div>
            <div className="flex flex-col gap-4">
                <TextArea
                    isRequired
                    size="md"
                    placeholder="Enter a description"
                    label="Description"
                    tooltip="This is a tooltip"
                    hint="This is a hint text to help user."
                    rows={5}
                />
                <TextArea
                    isRequired
                    isDisabled
                    size="md"
                    placeholder="Enter a description"
                    label="Description"
                    tooltip="This is a tooltip"
                    hint="This is a hint text to help user."
                    rows={5}
                />
                <TextArea
                    isRequired
                    isInvalid
                    size="md"
                    placeholder="Enter a description"
                    label="Description"
                    tooltip="This is a tooltip"
                    hint="This is an error message."
                    rows={5}
                />
            </div>
        </div>
    );
};
