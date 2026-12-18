import React from "react";
import { Badge, BadgeGroup, EComponentSize, EFontType, ETextSize, Text } from "@sberbusiness/triplex-next";

const BADGE_SIZES = [EComponentSize.SM, EComponentSize.LG, EComponentSize.MD, EComponentSize.LG];

export const Sizes = () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
        {Object.values(EComponentSize).map((size) => (
            <div key={size} style={{ width: 172 }}>
                <div style={{ marginBottom: 8, fontWeight: 700 }}>{size.toUpperCase()}</div>
                <BadgeGroup size={size} aria-label={`Статусы, размер ${size.toUpperCase()}`}>
                    {BADGE_SIZES.map((badgeSize, index) => (
                        <Badge key={index} size={badgeSize}>
                            <Text size={ETextSize.B4} type={EFontType.PRIMARY_INVERT}>
                                Badge text
                            </Text>
                        </Badge>
                    ))}
                </BadgeGroup>
            </div>
        ))}
    </div>
);
