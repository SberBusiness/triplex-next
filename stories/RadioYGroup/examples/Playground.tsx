import React from "react";
import { EComponentSize, Radio, RadioYGroup } from "@sberbusiness/triplex-next";

export const Playground = ({
    size,
    error,
    errorText,
}: {
    size: EComponentSize;
    error: boolean;
    errorText?: string;
}) => {
    const [value, setValue] = React.useState("");
    const showError = error && !value;
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => setValue(event.target.value);

    return (
        <RadioYGroup aria-label="Способ доставки" errorText={showError ? errorText : undefined}>
            {["Курьером", "Самовывоз", "Почтой"].map((option) => (
                <Radio
                    key={option}
                    name="radio-y-group-playground"
                    value={option}
                    size={size}
                    checked={value === option}
                    error={showError}
                    onChange={handleChange}
                >
                    {option}
                </Radio>
            ))}
        </RadioYGroup>
    );
};
