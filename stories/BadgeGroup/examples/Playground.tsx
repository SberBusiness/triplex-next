import React from "react";
import { Badge, BadgeGroup, EComponentSize, EFontType, ETextSize, Text } from "@sberbusiness/triplex-next";

interface IPlaygroundArgs {
    size: EComponentSize;
}

export const Playground = ({ size }: IPlaygroundArgs) => (
    <BadgeGroup size={size} aria-label="Статусы">
        <Badge size={EComponentSize.SM}>
            <Text size={ETextSize.B4} type={EFontType.PRIMARY_INVERT}>
                Badge text
            </Text>
        </Badge>
        <Badge size={EComponentSize.MD}>
            <Text size={ETextSize.B4} type={EFontType.PRIMARY_INVERT}>
                Badge text
            </Text>
        </Badge>
        <Badge size={EComponentSize.LG}>
            <Text size={ETextSize.B4} type={EFontType.PRIMARY_INVERT}>
                Badge text
            </Text>
        </Badge>
    </BadgeGroup>
);
