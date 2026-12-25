import React from "react";
import { WaitStsIcon84 } from "@sberbusiness/icons-next";
import {
    Amount,
    EFontType,
    EFontWeightTitle,
    EStatusType,
    ETextSize,
    ETitleSize,
    Gap,
    IslandStatus,
    Text,
    Title,
} from "@sberbusiness/triplex-next";

export const Default = () => (
    <IslandStatus
        type={EStatusType.WAITING}
        style={{
            boxSizing: "border-box",
            width: "100%",
            maxWidth: 800,
            marginInline: "auto",
            textAlign: "center",
        }}
    >
        <IslandStatus.Header>
            <Gap size={24} />
            <WaitStsIcon84 style={{ display: "block", marginInline: "auto" }} aria-hidden="true" />
            <Gap size={24} />
            <Title tag="div" size={ETitleSize.H3} weight={EFontWeightTitle.BOLD}>
                Title text
            </Title>
            <Gap size={4} />
            <Title tag="div" size={ETitleSize.H1} weight={EFontWeightTitle.SEMIBOLD}>
                <Amount value="123747.23" currency="₽" />
            </Title>
        </IslandStatus.Header>
        <IslandStatus.Body>
            <Text tag="div" size={ETextSize.B3}>
                This message provides additional context or highlights important information to note.
            </Text>
            <Gap size={8} />
            <Text tag="div" size={ETextSize.B3} type={EFontType.SECONDARY}>
                Description
            </Text>
        </IslandStatus.Body>
    </IslandStatus>
);
