import React from "react";
import type { StoryObj } from "@storybook/react";
import { Controls, Description, Primary, Stories, Subtitle, Title } from "@storybook/addon-docs/blocks";
import { DesignTokensVisualizer } from "./utils/DesignTokensVisualizer";
import { ShadowTokensVisualizer } from "./utils/ShadowTokensVisualizer";

export default {
    title: "Design Tokens/Core",
    component: DesignTokensVisualizer,
    parameters: {
        testRunner: { skip: true },
        docs: {
            page: () => (
                <>
                    <Title />
                    <Subtitle />
                    <Description />
                    <Primary />
                    <Controls of={Color} />
                    <Stories />
                </>
            ),
        },
    },
};

export const Color: StoryObj<typeof DesignTokensVisualizer> = {
    name: "Color",
    render: () => <DesignTokensVisualizer />,
    parameters: {
        controls: { disable: true },
    },
};

export const ColorInfographic: StoryObj<typeof DesignTokensVisualizer> = {
    name: "ColorInfographic",
    render: () => <DesignTokensVisualizer palette="ColorInfographic" />,
    parameters: {
        controls: { disable: true },
    },
};

export const Shadow: StoryObj<typeof ShadowTokensVisualizer> = {
    name: "Shadow",
    render: () => <ShadowTokensVisualizer />,
    parameters: {
        controls: { disable: true },
    },
};
