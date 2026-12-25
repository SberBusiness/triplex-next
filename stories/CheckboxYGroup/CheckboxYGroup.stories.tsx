import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import { Title, Description, Canvas, Stories, ArgTypes, Controls, Heading } from "@storybook/addon-docs/blocks";
import { CheckboxYGroup, EComponentSize } from "@sberbusiness/triplex-next";
import { ErrorExample } from "./examples/ErrorExample";
import ErrorExampleSource from "./examples/ErrorExample?raw";
import {
    DefaultExample,
    DefaultExampleSource,
    Playground as PlaygroundRender,
    SizesExample,
    SizesExampleSource,
} from "./examples";

const meta = {
    title: "Components/Checkboxes/CheckboxYGroup",
    component: CheckboxYGroup,
    tags: ["autodocs"],
    parameters: {
        docs: {
            description: {
                component: `
Группа чекбоксов с направлением по оси Y.
                `,
            },
            page: () => (
                <>
                    <Title />
                    <Description />
                    <Heading>Props</Heading>
                    <ArgTypes of={CheckboxYGroup} />
                    <Heading>Playground</Heading>
                    <Canvas of={Playground} withToolbar />
                    <Controls of={Playground} />
                    <Stories />
                </>
            ),
        },
    },
} satisfies Meta<typeof CheckboxYGroup>;

export default meta;
type Story = StoryObj<typeof CheckboxYGroup>;

export const Playground: StoryObj<typeof PlaygroundRender> = {
    tags: ["!autodocs"],
    args: {
        size: EComponentSize.MD,
        error: false,
        errorText: "Error text.",
    },
    argTypes: {
        size: {
            control: "select",
            options: Object.values(EComponentSize),
            description: "Размер чекбоксов в группе",
        },
        error: {
            control: "boolean",
            description: "Показать ошибку на невыбранных чекбоксах и сообщение под группой",
        },
        errorText: {
            control: "text",
            if: { arg: "error", truthy: true },
            description: "Сообщение об ошибке под группой",
        },
    },
    parameters: {
        controls: { include: ["size", "error", "errorText"] },
        testRunner: { skip: true },
        docs: { canvas: { sourceState: "none" }, codePanel: false },
    },
    render: PlaygroundRender,
};

export const Default: Story = {
    render: DefaultExample,
    parameters: {
        controls: { disable: true },
        docs: {
            description: { story: "Группа чекбоксов с направлением по оси Y" },
            source: { code: DefaultExampleSource, language: "tsx" },
        },
    },
};

export const Error: Story = {
    render: ErrorExample,
    parameters: {
        controls: { disable: true },
        docs: {
            description: { story: "Сообщение об ошибке под группой" },
            source: { code: ErrorExampleSource, language: "tsx" },
        },
    },
};

export const CheckboxSizes: Story = {
    render: SizesExample,
    parameters: {
        controls: { disable: true },
        docs: {
            description: { story: "Группа чекбоксов разных размеров" },
            source: { code: SizesExampleSource, language: "tsx" },
        },
    },
};
