import React from "react";
import { WaitStsIcon84 } from "@sberbusiness/icons-next";
import {
    Amount,
    EFontWeightTitle,
    EStatusType,
    ETextSize,
    ETitleSize,
    Gap,
    IslandStatus,
    Text,
    Title,
} from "@sberbusiness/triplex-next";

export const WithDifferentSizeContent = () => (
    <div
        style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 2fr) minmax(0, 3fr)",
            alignItems: "start",
            gap: 16,
            maxWidth: 800,
            marginInline: "auto",
        }}
    >
        <IslandStatus type={EStatusType.WAITING}>
            <IslandStatus.Header>
                <IslandStatus.Header.Title>Title text</IslandStatus.Header.Title>
            </IslandStatus.Header>
            <IslandStatus.Body>
                <Text size={ETextSize.B3} tag="div">
                    <Amount value="12500" currency="₽" />
                </Text>
            </IslandStatus.Body>
        </IslandStatus>
        <IslandStatus type={EStatusType.WAITING} style={{ textAlign: "center" }}>
            <IslandStatus.Header>
                <WaitStsIcon84 style={{ display: "block", marginInline: "auto" }} aria-hidden="true" />
                <Gap size={16} />
                <IslandStatus.Header.Title>Title text</IslandStatus.Header.Title>
                <IslandStatus.Header.Description>Description</IslandStatus.Header.Description>
            </IslandStatus.Header>
            <IslandStatus.Body>
                <Title size={ETitleSize.H2} weight={EFontWeightTitle.SEMIBOLD} tag="div">
                    <Amount value="48200" currency="₽" />
                </Title>
                <Gap size={8} />
                <Text size={ETextSize.B3} tag="div">
                    This message provides additional context or highlights important information to note.
                </Text>
            </IslandStatus.Body>
        </IslandStatus>
    </div>
);
