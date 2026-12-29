import React from "react";
import { DesignTokensCore, Display, EDisplaySize, EFontType } from "@sberbusiness/triplex-next";

const FONT_TYPES = [
    { label: "Primary", type: EFontType.PRIMARY, invertType: EFontType.PRIMARY_INVERT },
    { label: "Complementary", type: EFontType.COMPLEMENTARY, invertType: EFontType.COMPLEMENTARY_INVERT },
    { label: "Secondary", type: EFontType.SECONDARY, invertType: EFontType.SECONDARY_INVERT },
    { label: "Tertiary", type: EFontType.TERTIARY, invertType: EFontType.TERTIARY_INVERT },
    { label: "Brand", type: EFontType.BRAND, invertType: EFontType.BRAND_INVERT },
    { label: "Info", type: EFontType.INFO, invertType: EFontType.INFO_INVERT },
    { label: "Success", type: EFontType.SUCCESS, invertType: EFontType.SUCCESS_INVERT },
    { label: "Warning", type: EFontType.WARNING, invertType: EFontType.WARNING_INVERT },
    { label: "Error", type: EFontType.ERROR, invertType: EFontType.ERROR_INVERT },
    { label: "Disabled", type: EFontType.DISABLED, invertType: EFontType.DISABLED_INVERT },
    { label: "System", type: EFontType.SYSTEM, invertType: EFontType.SYSTEM_INVERT },
];

export const Types = () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {FONT_TYPES.map(({ label, type }) => (
                <Display key={type} size={EDisplaySize.D1} type={type}>
                    {label}
                </Display>
            ))}
        </div>
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                backgroundColor: DesignTokensCore.ColorDarkNeutral[30].value,
            }}
        >
            {FONT_TYPES.map(({ label, invertType }) => (
                <Display key={invertType} size={EDisplaySize.D1} type={invertType}>
                    {label} Invert
                </Display>
            ))}
        </div>
    </div>
);
