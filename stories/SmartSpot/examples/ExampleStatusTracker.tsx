import React from "react";
import clsx from "clsx";
import {
    EBodyPageType,
    EBodyPageVerticalMargin,
    EIslandType,
    ESmartSpotAnimation,
    EStatusTrackerType,
    Island,
    Page,
    SmartSpot,
    StatusTracker,
} from "@sberbusiness/triplex-next";
import { EXAMPLE_VARIANTS, type IExampleArgs } from "./Example";
import { ExamplePageHeader } from "./ExamplePageHeader";
import { getSpotBreathingStyle, getSpotMovementStyle } from "./spots";
import { STATUS_TRACKER_BLUR, STATUS_TRACKER_SPOTS } from "./statusTrackerSpots";
import styles from "./ExampleStatusTracker.module.less";
import spotStyles from "./Spots.module.less";

const PAYMENT_STATUSES = {
    gray: {
        type: EStatusTrackerType.WAITING,
        title: "Платёж обрабатывается",
        description: "Документ отправлен в банк и ожидает обработки.",
    },
    green: {
        type: EStatusTrackerType.APPROVED,
        title: "Платёж исполнен",
        description: "Банк обработал платёж. Документ переведён в статус «Исполнен».",
    },
    orange: {
        type: EStatusTrackerType.WARNING,
        title: "Платёж требует проверки",
        description: "Проверьте данные документа перед отправкой.",
    },
    red: {
        type: EStatusTrackerType.REJECTED,
        title: "Платёж не отправлен",
        description: "После положительного ответа банка документ будет переведён в статус «Исполнен».",
    },
} satisfies Record<IExampleArgs["color"], { type: EStatusTrackerType; title: string; description: string }>;

export const ExampleStatusTracker = ({ color }: IExampleArgs) => {
    const { backgroundColor, underlayColor, Icon } = EXAMPLE_VARIANTS[color];
    const { type, title, description } = PAYMENT_STATUSES[color];

    return (
        <div className={spotStyles.smartSpotPreview}>
            <Page className={styles.statusTrackerExamplePage}>
                <ExamplePageHeader />
                <Page.Body verticalMargin={EBodyPageVerticalMargin.LARGE} type={EBodyPageType.SECOND}>
                    <div className={styles.statusTrackerExampleLayout}>
                        <div className={styles.statusTrackerExampleColumn} aria-hidden="true">
                            <Island withoutPaddings style={{ minHeight: 188 }} />
                            <Island withoutPaddings style={{ minHeight: 480 }} />
                        </div>
                        <div className={clsx(styles.statusTrackerExampleColumn, styles.statusTrackerExampleSidebar)}>
                            <StatusTracker type={type} className={styles.statusTrackerExampleCard}>
                                <div
                                    className={clsx(spotStyles.spotContainer, styles.statusTrackerExampleBackground)}
                                    style={{ backgroundColor: underlayColor }}
                                    aria-hidden="true"
                                >
                                    {STATUS_TRACKER_SPOTS.map(
                                        ({ className, duration, rotation, offset, breathing }) => (
                                            <div
                                                key={className}
                                                className={className}
                                                style={getSpotMovementStyle(duration, rotation, offset)}
                                            >
                                                <SmartSpot
                                                    animation={ESmartSpotAnimation.NONE}
                                                    blur={STATUS_TRACKER_BLUR}
                                                    className={clsx(
                                                        spotStyles.figure,
                                                        spotStyles.breathingFigure,
                                                        color === "red" && spotStyles.gradientFigure,
                                                    )}
                                                    style={{
                                                        ...getSpotBreathingStyle(breathing.duration, breathing.scale),
                                                        backgroundColor,
                                                    }}
                                                />
                                            </div>
                                        ),
                                    )}
                                </div>
                                <StatusTracker.Media>
                                    <Icon className={styles.statusTrackerExampleIcon} aria-hidden="true" />
                                </StatusTracker.Media>
                                <StatusTracker.Header>
                                    <StatusTracker.Header.Title>{title}</StatusTracker.Header.Title>
                                    <StatusTracker.Header.Sum amountProps={{ value: "8967452.31", currency: "₽" }} />
                                    <StatusTracker.Header.Description>{description}</StatusTracker.Header.Description>
                                </StatusTracker.Header>
                            </StatusTracker>
                            <Island
                                type={EIslandType.TYPE_2}
                                withoutPaddings
                                style={{ minHeight: 92 }}
                                aria-hidden="true"
                            />
                            <Island withoutPaddings style={{ minHeight: 128 }} aria-hidden="true" />
                        </div>
                    </div>
                </Page.Body>
            </Page>
        </div>
    );
};
