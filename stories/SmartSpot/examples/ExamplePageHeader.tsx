import React from "react";
import { DefaulticonStrokePrdIcon20, DotshorizontalStrokeSrvIcon24 } from "@sberbusiness/icons-next";
import {
    Button,
    EButtonTheme,
    EFontType,
    EFontWeightTitle,
    EHeaderPageType,
    ETextSize,
    ETitleSize,
    Gap,
    Page,
    Text,
    Title,
} from "@sberbusiness/triplex-next";

export const EXAMPLE_PAGE_MESSAGE =
    "This message provides additional context or highlights important information to note.";

export const ExamplePageHeader = () => (
    <Page.Header type={EHeaderPageType.FIRST}>
        <Page.Header.Title>
            <Page.Header.Title.Content>
                <Title tag="div" size={ETitleSize.H3} weight={EFontWeightTitle.BOLD}>
                    Title text
                </Title>
                <Gap size={4} />
                <Text tag="div" size={ETextSize.B3} type={EFontType.SECONDARY}>
                    {EXAMPLE_PAGE_MESSAGE}
                </Text>
            </Page.Header.Title.Content>
            <Page.Header.Title.Controls>
                <Button
                    theme={EButtonTheme.SECONDARY}
                    icon={<DefaulticonStrokePrdIcon20 paletteIndex={0} />}
                    aria-label="Action 1"
                />
                <Button
                    theme={EButtonTheme.SECONDARY}
                    icon={<DefaulticonStrokePrdIcon20 paletteIndex={0} />}
                    aria-label="Action 2"
                />
                <Button
                    theme={EButtonTheme.SECONDARY}
                    icon={<DotshorizontalStrokeSrvIcon24 paletteIndex={0} />}
                    aria-label="More actions"
                />
            </Page.Header.Title.Controls>
        </Page.Header.Title>
    </Page.Header>
);
