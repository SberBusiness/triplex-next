import React from "react";
import clsx from "clsx";
import {
    DefaulticonStrokePrdIcon20,
    DotshorizontalStrokeSrvIcon24,
    ErrorStsIcon84,
    SuccessStsIcon84,
    WaitStsIcon84,
    WarningStsIcon84,
} from "@sberbusiness/icons-next";
import {
    Amount,
    Button,
    EBodyPageType,
    EBodyPageVerticalMargin,
    EButtonTheme,
    EFontType,
    EFontWeightTitle,
    EHeaderPageType,
    ESmartSpotAnimation,
    ETextSize,
    ETitleSize,
    Gap,
    Page,
    SmartSpot,
    Text,
    Title,
} from "@sberbusiness/triplex-next";
import {
    DEFAULT_BLUR,
    DEFAULT_BREATHING_DURATION,
    DEFAULT_BREATHING_SCALE,
    SPOTS,
    type ISpotBreathingStyle,
} from "./spots";
import spotStyles from "./Spots.module.less";

export const EXAMPLE_VARIANTS = {
    gray: { backgroundColor: "rgba(169, 182, 208, 1)", Icon: WaitStsIcon84 },
    green: { backgroundColor: "rgba(0, 214, 125, 1)", Icon: SuccessStsIcon84 },
    orange: { backgroundColor: "rgba(255, 122, 23, 1)", Icon: WarningStsIcon84 },
    red: { backgroundColor: undefined, Icon: ErrorStsIcon84 },
};

export interface IExampleArgs {
    color: keyof typeof EXAMPLE_VARIANTS;
}

const BREATHING_STYLE: ISpotBreathingStyle = {
    animationDuration: `${DEFAULT_BREATHING_DURATION}ms`,
    "--smart-spot-example-breathing-amplitude": DEFAULT_BREATHING_SCALE / 100,
};
const MESSAGE = "This message provides additional context or highlights important information to note.";

export const Example = ({ color }: IExampleArgs) => {
    const { backgroundColor, Icon } = EXAMPLE_VARIANTS[color];

    return (
        <div className={spotStyles.smartSpotPreview}>
            <Page style={{ width: 864, marginInline: "auto" }}>
                <Page.Header type={EHeaderPageType.FIRST}>
                    <Page.Header.Title>
                        <Page.Header.Title.Content>
                            <Title tag="div" size={ETitleSize.H3} weight={EFontWeightTitle.BOLD}>
                                Title text
                            </Title>
                            <Gap size={4} />
                            <Text tag="div" size={ETextSize.B3} type={EFontType.SECONDARY}>
                                {MESSAGE}
                            </Text>
                        </Page.Header.Title.Content>
                        <Page.Header.Title.Controls>
                            <Button
                                theme={EButtonTheme.SECONDARY}
                                icon={<DefaulticonStrokePrdIcon20 paletteIndex={0} />}
                            />
                            <Button
                                theme={EButtonTheme.SECONDARY}
                                icon={<DefaulticonStrokePrdIcon20 paletteIndex={0} />}
                            />
                            <Button
                                theme={EButtonTheme.SECONDARY}
                                icon={<DotshorizontalStrokeSrvIcon24 paletteIndex={0} />}
                            />
                        </Page.Header.Title.Controls>
                    </Page.Header.Title>
                </Page.Header>
                <Page.Body
                    verticalMargin={EBodyPageVerticalMargin.SMALL}
                    type={EBodyPageType.SECOND}
                    style={{ minHeight: 400, overflow: "hidden", borderRadius: 24 }}
                >
                    <div
                        className={clsx(spotStyles.spotContainer, spotStyles.smartSpotPageBackground)}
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
                            {MESSAGE}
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
