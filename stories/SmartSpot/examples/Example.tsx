import React from "react";
import clsx from "clsx";
import { DefaulticonStrokePrdIcon20, DotshorizontalStrokeSrvIcon24, ErrorStsIcon84 } from "@sberbusiness/icons-next";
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
import spotStyles from "./Spots.module.less";

const SPOTS = [spotStyles.firstSpot, spotStyles.secondSpot, spotStyles.thirdSpot];
const MESSAGE = "This message provides additional context or highlights important information to note.";

export const Example = () => (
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
                        <Button theme={EButtonTheme.SECONDARY} icon={<DefaulticonStrokePrdIcon20 paletteIndex={0} />} />
                        <Button theme={EButtonTheme.SECONDARY} icon={<DefaulticonStrokePrdIcon20 paletteIndex={0} />} />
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
                <div className={clsx(spotStyles.spotContainer, spotStyles.smartSpotPageBackground)} aria-hidden="true">
                    {SPOTS.map((spot) => (
                        <div className={spot} key={spot}>
                            <SmartSpot
                                animation={ESmartSpotAnimation.BREATHING}
                                blur={60}
                                duration={10000}
                                className={spotStyles.figure}
                            />
                        </div>
                    ))}
                </div>
                <div style={{ position: "relative", padding: "48px 24px 24px", textAlign: "center" }}>
                    <ErrorStsIcon84 style={{ display: "block", marginInline: "auto" }} aria-hidden="true" />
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
