import React from "react";
import { ErrorStsIcon84, SuccessStsIcon84, WaitStsIcon84, WarningStsIcon84 } from "@sberbusiness/icons-next";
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
    type IIslandStatusProps,
} from "@sberbusiness/triplex-next";

export const STATUS_TYPES = [
    EStatusType.DRAFT,
    EStatusType.REJECTED,
    EStatusType.WAITING,
    EStatusType.WARNING,
    EStatusType.APPROVED,
];

const STATUS_CONTENT = {
    [EStatusType.DRAFT]: { icon: WaitStsIcon84, label: "Черновик" },
    [EStatusType.REJECTED]: { icon: ErrorStsIcon84, label: "Отклонён банком" },
    [EStatusType.WAITING]: { icon: WaitStsIcon84, label: "В обработке" },
    [EStatusType.WARNING]: { icon: WarningStsIcon84, label: "Требуется исправление" },
    [EStatusType.APPROVED]: { icon: SuccessStsIcon84, label: "Исполнен" },
};

export const StatusExample = (props: IIslandStatusProps) => {
    const { icon: Icon, label } = STATUS_CONTENT[props.type];

    return (
        <IslandStatus
            {...props}
            role="group"
            aria-label={label}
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
                <Icon style={{ display: "block", marginInline: "auto" }} aria-hidden="true" />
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
};

export const Types = () => (
    <div style={{ display: "grid", gap: 24, maxWidth: 800, marginInline: "auto" }}>
        {STATUS_TYPES.map((type) => (
            <div key={type}>
                <div style={{ marginBottom: "8px", fontSize: "16px", fontWeight: "700" }}>{type.toUpperCase()}</div>
                <StatusExample type={type} />
            </div>
        ))}
    </div>
);
