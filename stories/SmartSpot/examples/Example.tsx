import React from "react";
import clsx from "clsx";
import { ErrorStsIcon84, SuccessStsIcon84, WaitStsIcon84, WarningStsIcon84 } from "@sberbusiness/icons-next";
import {
    Amount,
    DesignTokensCore,
    EBodyPageType,
    EBodyPageVerticalMargin,
    EFontType,
    EFontWeightTitle,
    ESmartSpotAnimation,
    ETextSize,
    ETitleSize,
    Gap,
    Page,
    SmartSpot,
    Text,
    Title,
} from "@sberbusiness/triplex-next";
import { EXAMPLE_PAGE_MESSAGE, ExamplePageHeader } from "./ExamplePageHeader";
import {
    DEFAULT_BLUR,
    DEFAULT_BREATHING_DURATION,
    DEFAULT_BREATHING_SCALE,
    getSpotBreathingStyle,
    SPOTS,
} from "./spots";
import spotStyles from "./Spots.module.less";

export const EXAMPLE_VARIANTS = {
    gray: {
        backgroundColor: "rgba(169, 182, 208, 1)",
        underlayColor: `color-mix(in srgb, ${DesignTokensCore.ColorSystem[95].value} 30%, transparent)`,
        Icon: WaitStsIcon84,
    },
    green: {
        backgroundColor: "rgba(0, 214, 125, 1)",
        underlayColor: `color-mix(in srgb, ${DesignTokensCore.ColorSuccess[100].value} 20%, transparent)`,
        Icon: SuccessStsIcon84,
    },
    orange: {
        backgroundColor: "rgba(255, 122, 23, 1)",
        underlayColor: DesignTokensCore.ColorWarning[90].value,
        Icon: WarningStsIcon84,
    },
    red: {
        backgroundColor: undefined,
        underlayColor: `color-mix(in srgb, ${DesignTokensCore.ColorError[100].value} 30%, transparent)`,
        Icon: ErrorStsIcon84,
    },
};

export interface IExampleArgs {
    color: keyof typeof EXAMPLE_VARIANTS;
}

const BREATHING_STYLE = getSpotBreathingStyle(DEFAULT_BREATHING_DURATION, DEFAULT_BREATHING_SCALE);

export const Example = ({ color }: IExampleArgs) => {
    const { backgroundColor, underlayColor, Icon } = EXAMPLE_VARIANTS[color];

    return (
        <div className={spotStyles.smartSpotPreview}>
            <Page style={{ width: 864, marginInline: "auto" }}>
                <ExamplePageHeader />
                <Page.Body
                    verticalMargin={EBodyPageVerticalMargin.SMALL}
                    type={EBodyPageType.SECOND}
                    style={{ minHeight: 400, overflow: "hidden", borderRadius: 24 }}
                >
                    <div
                        className={clsx(spotStyles.spotContainer, spotStyles.smartSpotPageBackground)}
                        style={{ backgroundColor: underlayColor }}
                        aria-hidden="true"
                    >
                        {SPOTS.map(({ className, duration, rotation }) => (
                            <div
                                className={className}
                                key={className}
                                style={{ animationDuration: `${duration}ms`, transform: `rotate(${rotation}deg)` }}
                            >
                                <SmartSpot
                                    animation={ESmartSpotAnimation.NONE}
                                    blur={DEFAULT_BLUR}
                                    className={clsx(
                                        spotStyles.figure,
                                        spotStyles.breathingFigure,
                                        color === "red" && spotStyles.gradientFigure,
                                    )}
                                    style={{ ...BREATHING_STYLE, backgroundColor }}
                                />
                            </div>
                        ))}
                    </div>
                    <div style={{ position: "relative", padding: "48px 24px 24px", textAlign: "center" }}>
                        <Icon style={{ display: "block", marginInline: "auto" }} aria-hidden="true" />
                        <Gap size={24} />
                        <Title tag="div" size={ETitleSize.H3} weight={EFontWeightTitle.BOLD}>
                            Title text
                        </Title>
                        <Gap size={4} />
                        <Title tag="div" size={ETitleSize.H1} weight={EFontWeightTitle.SEMIBOLD}>
                            <Amount value="123747.23" currency="₽" />
                        </Title>
                        <Gap size={12} />
                        <Text tag="div" size={ETextSize.B3}>
                            {EXAMPLE_PAGE_MESSAGE}
                        </Text>
                        <Gap size={8} />
                        <Text tag="div" size={ETextSize.B3} type={EFontType.SECONDARY}>
                            Description
                        </Text>
                    </div>
                </Page.Body>
            </Page>
        </div>
    );
};
