import React from "react";
import clsx from "clsx";
import {
    StatusTracker_Tokens,
    TDesignTokensComponentsStatusTrackerKeys,
} from "../../DesignTokens/components/StatusTracker";
import { DesignTokenUtils } from "../../DesignTokens/DesignTokenUtils";
import { GetTokensValueByTheme } from "../../DesignTokens/GetTokensValueByTheme";
import { TDesignTokens } from "../../DesignTokens/types/DesignTokensTypes";
import { ESmartSpotAnimation, SmartSpot } from "../../SmartSpot";
import { ETriplexNextTheme, useToken } from "../../ThemeProvider";
import { EStatusTrackerType } from "../enums";
import styles from "../styles/StatusTrackerBackground.module.less";

interface IStatusTrackerBackgroundProps {
    type: EStatusTrackerType;
}

const TYPE_TO_CLASS_NAME_MAP: Record<EStatusTrackerType, string> = {
    [EStatusTrackerType.DRAFT]: styles.draft,
    [EStatusTrackerType.REJECTED]: styles.rejected,
    [EStatusTrackerType.WAITING]: styles.waiting,
    [EStatusTrackerType.WARNING]: styles.warning,
    [EStatusTrackerType.APPROVED]: styles.approved,
};

const getSpotColor = (type: EStatusTrackerType, theme: ETriplexNextTheme, tokens: TDesignTokens): string => {
    const { ColorWarning, ColorError } = tokens;
    const statusTokens = "StatusTracker" in tokens ? tokens.StatusTracker : undefined;
    const isDark = theme === ETriplexNextTheme.DARK;

    const getStatusColor = (key: TDesignTokensComponentsStatusTrackerKeys): string => {
        const token = statusTokens?.[key] ?? GetTokensValueByTheme(theme, StatusTracker_Tokens)[key];

        return DesignTokenUtils.getTokenValue(token, tokens);
    };

    switch (type) {
        case EStatusTrackerType.DRAFT:
            return getStatusColor("Draft_Color");
        case EStatusTrackerType.WAITING:
            return getStatusColor("Waiting_Color");
        case EStatusTrackerType.WARNING:
            return getStatusColor("Warning_Color");
        case EStatusTrackerType.APPROVED:
            return getStatusColor("Approved_Color");
        case EStatusTrackerType.REJECTED: {
            const rejectedToken = statusTokens?.Rejected_Color;

            if (rejectedToken?.value) {
                return rejectedToken.value;
            }

            if (rejectedToken?.ref) {
                return DesignTokenUtils.getTokenValue({ ref: rejectedToken.ref }, tokens);
            }

            const centerColor = DesignTokenUtils.getTokenValue(ColorWarning[50], tokens);
            const edgeColor = DesignTokenUtils.getTokenValue(ColorError[isDark ? 30 : 70], tokens);

            return `radial-gradient(${centerColor}, color-mix(in srgb, ${edgeColor} 80%, transparent))`;
        }
    }
};

/** Декоративный фон карточки с тремя анимированными пятнами. */
export const StatusTrackerBackground = React.forwardRef<HTMLDivElement, IStatusTrackerBackgroundProps>(
    ({ type }, ref) => {
        const { theme, tokens } = useToken();
        const spotColor = getSpotColor(type, theme, tokens);

        return (
            <div
                className={clsx(styles.statusTrackerBackground, TYPE_TO_CLASS_NAME_MAP[type])}
                ref={ref}
                aria-hidden="true"
            >
                <div className={clsx(styles.spotContainer, styles.firstSpot)}>
                    <SmartSpot
                        className={styles.spot}
                        animation={ESmartSpotAnimation.NONE}
                        blur={60}
                        color={spotColor}
                    />
                </div>
                <div className={clsx(styles.spotContainer, styles.secondSpot)}>
                    <SmartSpot
                        className={styles.spot}
                        animation={ESmartSpotAnimation.NONE}
                        blur={60}
                        color={spotColor}
                    />
                </div>
                <div className={clsx(styles.spotContainer, styles.thirdSpot)}>
                    <SmartSpot
                        className={styles.spot}
                        animation={ESmartSpotAnimation.NONE}
                        blur={60}
                        color={spotColor}
                    />
                </div>
            </div>
        );
    },
);

StatusTrackerBackground.displayName = "StatusTrackerBackground";
