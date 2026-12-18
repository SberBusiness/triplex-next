import React from "react";
import { action } from "storybook/actions";
import { Radio, RadioXGroup, EComponentSize, IRadioXGroupProps } from "@sberbusiness/triplex-next";

export const Playground = ({
    indent,
    error,
    errorText,
    radioSize,
    disabled,
}: Pick<IRadioXGroupProps, "indent" | "errorText"> & {
    error: boolean;
    radioSize: EComponentSize;
    disabled: boolean;
}) => {
    const [value, setValue] = React.useState("");
    const showError = error && !value;
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setValue(event.target.value);
        action("onChange")(event);
    };

    return (
        <RadioXGroup indent={indent} aria-label="Способ доставки" errorText={showError ? errorText : undefined}>
            {["courier", "pickup", "post"].map((option) => (
                <Radio
                    key={option}
                    name="radio-x-group-playground"
                    value={option}
                    size={radioSize}
                    disabled={disabled}
                    checked={value === option}
                    error={showError}
                    onChange={handleChange}
                >
                    Radio text
                </Radio>
            ))}
        </RadioXGroup>
    );
};
