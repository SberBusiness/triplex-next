import React from "react";
import { DesignTokensCore, SmartSpot, type ISmartSpotProps } from "@sberbusiness/triplex-next";

export const PLAYGROUND_COLORS = {
    "ColorSuccess.50": DesignTokensCore.ColorSuccess[50].value,
    "ColorWarning.50": DesignTokensCore.ColorWarning[50].value,
    "ColorError.70": DesignTokensCore.ColorError[70].value,
    "ColorSystem.90": DesignTokensCore.ColorSystem[90].value,
};

export type PlaygroundArgs = Pick<
    ISmartSpotProps,
    "animation" | "blur" | "breathingAmplitude" | "driftDistance" | "duration" | "shape"
> & {
    color: keyof typeof PLAYGROUND_COLORS;
};

export const Playground = ({ color, ...args }: PlaygroundArgs) => (
    <div
        style={{
            width: 200,
        }}
    >
        <SmartSpot {...args} color={PLAYGROUND_COLORS[color]} />
    </div>
);
