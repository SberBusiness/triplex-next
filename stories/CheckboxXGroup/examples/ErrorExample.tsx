import React from "react";
import { Checkbox, CheckboxXGroup } from "@sberbusiness/triplex-next";

export const ErrorExample = () => {
    const [firstChecked, setFirstChecked] = React.useState(false);
    const [secondChecked, setSecondChecked] = React.useState(false);
    const [thirdChecked, setThirdChecked] = React.useState(false);

    const oneChecked = firstChecked || secondChecked || thirdChecked;

    return (
        <CheckboxXGroup errorText={oneChecked ? undefined : "Error text."}>
            <Checkbox
                error={!oneChecked}
                name="checkbox-x-group"
                checked={firstChecked}
                onChange={() => setFirstChecked(!firstChecked)}
            >
                Checkbox text
            </Checkbox>
            <Checkbox
                error={!oneChecked}
                name="checkbox-x-group"
                checked={secondChecked}
                onChange={() => setSecondChecked(!secondChecked)}
            >
                Checkbox text
            </Checkbox>
            <Checkbox
                error={!oneChecked}
                name="checkbox-x-group"
                checked={thirdChecked}
                onChange={() => setThirdChecked(!thirdChecked)}
            >
                Checkbox text
            </Checkbox>
        </CheckboxXGroup>
    );
};
