import React from "react";
import { DesignTokensCore, ESmartSpotAnimation, ESmartSpotShape, SmartSpot } from "@sberbusiness/triplex-next";

export const Example = () => (
    <div
        style={{
            position: "relative",
            width: "100%",
            maxWidth: 560,
            height: 280,
            overflow: "hidden",
            borderRadius: 16,
            backgroundColor: DesignTokensCore.ColorSuccess[100].value,
        }}
    >
        {/* Все пятна размываются на общем слое. */}
        <div style={{ position: "absolute", inset: 0, filter: "blur(40px)" }}>
            <div style={{ position: "absolute", top: "-15%", left: "6%", width: "44%" }}>
                <SmartSpot
                    blur={0}
                    color={DesignTokensCore.ColorSuccess[60].value}
                    driftDistance={28}
                    duration={9000}
                />
            </div>
            <div style={{ position: "absolute", top: "10%", right: "7%", width: "42%" }}>
                <SmartSpot
                    animation={ESmartSpotAnimation.BREATHING}
                    shape={ESmartSpotShape.OVAL}
                    blur={0}
                    color={DesignTokensCore.ColorBrand[60].value}
                    duration={7000}
                />
            </div>
            <div style={{ position: "absolute", bottom: "-18%", left: "31%", width: "42%" }}>
                <SmartSpot
                    blur={0}
                    color={DesignTokensCore.ColorSuccess[80].value}
                    driftDistance={20}
                    duration={11000}
                />
            </div>
        </div>
    </div>
);
