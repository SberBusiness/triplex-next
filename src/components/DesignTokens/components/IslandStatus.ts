import { TDesignTokenValue, TDesignTokenValues } from "../types/DesignTokenTypes";

// Названия токенов компонента IslandStatus.
export const designTokensComponentsIslandStatusKeys = [
    "Background",
    "Border_Color",
    "Draft_Overlay_Background",
    "Draft_Spot_Color",
    "Waiting_Overlay_Background",
    "Waiting_Spot_Color",
    "Warning_Overlay_Background",
    "Warning_Spot_Color",
    "Rejected_Overlay_Background",
    "Rejected_Spot_Gradient_Center_Color",
    "Rejected_Spot_Gradient_Edge_Color",
    "Approved_Overlay_Background",
    "Approved_Spot_Color",
] as const;

export type TDesignTokensComponentsIslandStatusKeys = (typeof designTokensComponentsIslandStatusKeys)[number];
export type TDesignTokensComponentsIslandStatusValue = Record<
    TDesignTokensComponentsIslandStatusKeys,
    TDesignTokenValue
>;
export type TDesignTokensComponentsIslandStatusValues = Record<
    TDesignTokensComponentsIslandStatusKeys,
    TDesignTokenValues
>;
export type TDesignTokensComponentsIslandStatus = { IslandStatus: TDesignTokensComponentsIslandStatusValue };

// Токены компонента IslandStatus в светлой и тёмной темах.
export const IslandStatus_Tokens: TDesignTokensComponentsIslandStatusValues = {
    Background: [{ value: "transparent" }, { value: "transparent" }], // var(--triplex-next-IslandStatus-Background)
    Border_Color: [{ ref: "ColorNeutral.100" }, { ref: "ColorNeutralAlpha.80" }], // var(--triplex-next-IslandStatus-Border_Color)

    Draft_Overlay_Background: [{ ref: "ColorSystem.95" }, { value: "transparent" }], // var(--triplex-next-IslandStatus-Draft_Overlay_Background)
    Draft_Spot_Color: [{ ref: "ColorSystem.70" }, { ref: "ColorNeutralAlpha.60" }], // var(--triplex-next-IslandStatus-Draft_Spot_Color)

    Waiting_Overlay_Background: [{ ref: "ColorSystem.95" }, { value: "transparent" }], // var(--triplex-next-IslandStatus-Waiting_Overlay_Background)
    Waiting_Spot_Color: [{ ref: "ColorSystem.70" }, { ref: "ColorNeutralAlpha.60" }], // var(--triplex-next-IslandStatus-Waiting_Spot_Color)

    Warning_Overlay_Background: [{ ref: "ColorWarning.90" }, { value: "transparent" }], // var(--triplex-next-IslandStatus-Warning_Overlay_Background)
    Warning_Spot_Color: [{ ref: "ColorWarning.60" }, { ref: "ColorWarning.40" }], // var(--triplex-next-IslandStatus-Warning_Spot_Color)

    Rejected_Overlay_Background: [{ ref: "ColorError.100" }, { value: "transparent" }], // var(--triplex-next-IslandStatus-Rejected_Overlay_Background)
    Rejected_Spot_Gradient_Center_Color: [{ ref: "ColorWarning.50" }, { ref: "ColorWarning.50" }], // var(--triplex-next-IslandStatus-Rejected_Spot_Gradient_Center_Color)
    Rejected_Spot_Gradient_Edge_Color: [{ ref: "ColorError.70" }, { ref: "ColorError.30" }], // var(--triplex-next-IslandStatus-Rejected_Spot_Gradient_Edge_Color)

    Approved_Overlay_Background: [{ ref: "ColorSuccess.100" }, { value: "transparent" }], // var(--triplex-next-IslandStatus-Approved_Overlay_Background)
    Approved_Spot_Color: [{ ref: "ColorSuccess.60" }, { ref: "ColorSuccess.50" }], // var(--triplex-next-IslandStatus-Approved_Spot_Color)
};
