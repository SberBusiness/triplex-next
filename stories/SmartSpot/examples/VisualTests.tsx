import React from "react";
import { SmartSpot, ESmartSpotAnimation, ESmartSpotShape } from "@sberbusiness/triplex-next";

const SHAPES = Object.values(ESmartSpotShape);

export const VisualTests = () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 32, padding: 24 }}>
        {SHAPES.map((shape) => (
            <div key={shape} style={{ width: 160 }}>
                <div style={{ marginBottom: 16, fontWeight: 700 }}>{shape.toUpperCase()}</div>
                <SmartSpot shape={shape} animation={ESmartSpotAnimation.NONE} blur={8} />
            </div>
        ))}
    </div>
);
