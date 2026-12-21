import React from "react";
import { Checkbox } from "@sberbusiness/triplex-next";

export const StatesExample = () => {
    const [checked, setChecked] = React.useState(false);

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div>
                <div style={{ marginBottom: 8, fontSize: 16, fontWeight: 700 }}>Selected</div>
                <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                    <Checkbox>Checkbox label</Checkbox>
                    <Checkbox defaultChecked>Checkbox label</Checkbox>
                </div>
            </div>
            <div>
                <div style={{ marginBottom: 8, fontSize: 16, fontWeight: 700 }}>Disabled</div>
                <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                    <Checkbox disabled>Checkbox label</Checkbox>
                    <Checkbox disabled defaultChecked>
                        Checkbox label
                    </Checkbox>
                </div>
            </div>
            <div>
                <div style={{ marginBottom: 8, fontSize: 16, fontWeight: 700 }}>Error</div>
                <Checkbox
                    checked={checked}
                    errorText={checked ? undefined : "Error text."}
                    onChange={(event) => setChecked(event.target.checked)}
                >
                    Checkbox label
                </Checkbox>
            </div>
        </div>
    );
};
