import React from "react";
import { Badge, BadgeGroup, EComponentSize, EFontType, ETextSize, Text } from "@sberbusiness/triplex-next";

export const Default = () => (
    <BadgeGroup size={EComponentSize.MD} aria-label="Статусы">
        <Badge size={EComponentSize.MD}>
            <Text size={ETextSize.B4} type={EFontType.PRIMARY_INVERT}>
                Badge text
            </Text>
        </Badge>
        <Badge size={EComponentSize.MD}>
            <Text size={ETextSize.B4} type={EFontType.PRIMARY_INVERT}>
                Badge text
            </Text>
        </Badge>
    </BadgeGroup>
);
