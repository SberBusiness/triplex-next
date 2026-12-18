import React from "react";
import { Checkbox, CheckboxYGroup, EComponentSize } from "@sberbusiness/triplex-next";

export const Playground = ({
    size,
    error,
    errorText,
}: {
    size: EComponentSize;
    error: boolean;
    errorText?: string;
}) => {
    const [checkedByValue, setCheckedByValue] = React.useState<Partial<Record<number, boolean>>>({});
    const showError = error && !Object.values(checkedByValue).some((checked) => checked);

    return (
        <CheckboxYGroup errorText={showError ? errorText : undefined}>
            {[1, 2, 3].map((value) => {
                const checked = checkedByValue[value] ?? false;

                return (
                    <Checkbox
                        key={value}
                        name="checkbox-y-group-playground"
                        value={value}
                        size={size}
                        checked={checked}
                        error={showError && !checked}
                        onChange={(event) => {
                            const nextChecked = event.currentTarget.checked;
                            setCheckedByValue((previous) => ({ ...previous, [value]: nextChecked }));
                        }}
                    >
                        Checkbox text
                    </Checkbox>
                );
            })}
        </CheckboxYGroup>
    );
};
