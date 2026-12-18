import React from "react";
import { Checkbox, CheckboxYGroup } from "@sberbusiness/triplex-next";

export const ErrorExample = () => {
    const [firstChecked, setFirstChecked] = React.useState(false);
    const [secondChecked, setSecondChecked] = React.useState(false);
    const [thirdChecked, setThirdChecked] = React.useState(false);

    const oneChecked = firstChecked || secondChecked || thirdChecked;

    return (
        <CheckboxYGroup errorText={oneChecked ? undefined : "Error text."}>
            <Checkbox
                error={!oneChecked}
                name="checkbox-y-group"
                checked={firstChecked}
                onChange={() => setFirstChecked(!firstChecked)}
            >
                Checkbox text
            </Checkbox>
            <Checkbox
                error={!oneChecked}
                name="checkbox-y-group"
                checked={secondChecked}
                onChange={() => setSecondChecked(!secondChecked)}
            >
                Checkbox text
            </Checkbox>
            <Checkbox
                error={!oneChecked}
                name="checkbox-y-group"
                checked={thirdChecked}
                onChange={() => setThirdChecked(!thirdChecked)}
            >
                Checkbox text
            </Checkbox>
        </CheckboxYGroup>
    );
};
