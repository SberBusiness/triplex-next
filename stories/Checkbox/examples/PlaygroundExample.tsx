import React from "react";
import { Checkbox } from "@sberbusiness/triplex-next";
import { useArgs } from "storybook/preview-api";

export const PlaygroundExample = ({ error, errorText, onChange, ...args }: React.ComponentProps<typeof Checkbox>) => {
    const [, updateArgs] = useArgs<React.ComponentProps<typeof Checkbox>>();
    const showError = error && !args.checked;

    return (
        <Checkbox
            {...args}
            error={showError}
            errorText={showError ? errorText : undefined}
            onChange={(event) => {
                updateArgs({ checked: event.target.checked });
                onChange?.(event);
            }}
        />
    );
};
