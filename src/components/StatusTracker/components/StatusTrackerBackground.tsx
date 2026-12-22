import React from "react";
import clsx from "clsx";
import { DesignTokensCore } from "../../DesignTokens";
import { ESmartSpotAnimation, SmartSpot } from "../../SmartSpot";
import { ETriplexNextTheme } from "../../ThemeProvider/ETriplexNextTheme";
import { useToken } from "../../ThemeProvider/useToken";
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

const getRejectedSpotGradient = () => {
    const centerColor = DesignTokensCore.ColorWarning[50].value;
    const lightEdgeColor = DesignTokensCore.ColorError[70].value;
    const darkEdgeColor = DesignTokensCore.ColorError[30].value;

    return {
        [ETriplexNextTheme.LIGHT]: `radial-gradient(${centerColor}, color-mix(in srgb, ${lightEdgeColor} 80%, transparent))`,
        [ETriplexNextTheme.DARK]: `radial-gradient(${centerColor}, color-mix(in srgb, ${darkEdgeColor} 80%, transparent))`,
    };
};

const TYPE_TO_SPOT_COLOR_MAP: Record<EStatusTrackerType, Record<ETriplexNextTheme, string | undefined>> = {
    [EStatusTrackerType.DRAFT]: {
        [ETriplexNextTheme.LIGHT]: DesignTokensCore.ColorSystem[70].value,
        [ETriplexNextTheme.DARK]: DesignTokensCore.ColorNeutralAlpha[60].value,
    },
    [EStatusTrackerType.WAITING]: {
        [ETriplexNextTheme.LIGHT]: DesignTokensCore.ColorSystem[70].value,
        [ETriplexNextTheme.DARK]: DesignTokensCore.ColorNeutralAlpha[60].value,
    },
    [EStatusTrackerType.WARNING]: {
        [ETriplexNextTheme.LIGHT]: DesignTokensCore.ColorWarning[60].value,
        [ETriplexNextTheme.DARK]: DesignTokensCore.ColorWarning[40].value,
    },
    [EStatusTrackerType.REJECTED]: getRejectedSpotGradient(),
    [EStatusTrackerType.APPROVED]: {
        [ETriplexNextTheme.LIGHT]: DesignTokensCore.ColorSuccess[60].value,
        [ETriplexNextTheme.DARK]: DesignTokensCore.ColorSuccess[50].value,
    },
};

/** Декоративный фон карточки с тремя анимированными пятнами. */
export const StatusTrackerBackground = React.forwardRef<HTMLDivElement, IStatusTrackerBackgroundProps>(
    ({ type }, ref) => {
        const { theme } = useToken();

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
                        color={TYPE_TO_SPOT_COLOR_MAP[type][theme]}
                    />
                </div>
                <div className={clsx(styles.spotContainer, styles.secondSpot)}>
                    <SmartSpot
                        className={styles.spot}
                        animation={ESmartSpotAnimation.NONE}
                        blur={60}
                        color={TYPE_TO_SPOT_COLOR_MAP[type][theme]}
                    />
                </div>
                <div className={clsx(styles.spotContainer, styles.thirdSpot)}>
                    <SmartSpot
                        className={styles.spot}
                        animation={ESmartSpotAnimation.NONE}
                        blur={60}
                        color={TYPE_TO_SPOT_COLOR_MAP[type][theme]}
                    />
                </div>
            </div>
        );
    },
);

StatusTrackerBackground.displayName = "StatusTrackerBackground";
