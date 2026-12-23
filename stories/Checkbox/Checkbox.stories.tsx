import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import { Title, Description, Canvas, Stories, ArgTypes, Controls, Heading } from "@storybook/addon-docs/blocks";
import { Checkbox, EComponentSize } from "@sberbusiness/triplex-next";
import {
    DefaultExample,
    DefaultExampleSource,
    SizesExample,
    SizesExampleSource,
    StatesExample,
    StatesExampleSource,
    PlaygroundExample,
    VisualTestsExample,
    VisualTestsExampleSource,
} from "./examples";

const meta = {
    title: "Components/Checkboxes/Checkbox",
    component: Checkbox,
    tags: ["autodocs"],
    parameters: {
        docs: {
            description: {
                component: `
Компонент чекбокса с поддержкой различных состояний и режимов.
                `,
            },
            page: () => (
                <>
                    <Title />
                    <Description />
                    <Heading>Props</Heading>
                    <ArgTypes of={Checkbox} />
                    <Heading>Playground</Heading>
                    <Canvas of={Playground} withToolbar />
                    <Controls of={Playground} />
                    <Stories />
                </>
            ),
        },
    },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Playground: Story = {
    tags: ["!autodocs"],
    args: {
        children: "Checkbox label",
        checked: false,
        size: EComponentSize.MD,
        bulk: false,
        disabled: false,
        error: false,
        errorText: "Error text.",
    },
    argTypes: {
        children: {
            control: { type: "text" },
            description: "Контент лейбла чекбокса",
            table: { type: { summary: "React.ReactNode" } },
        },
        checked: {
            control: { type: "boolean" },
            description: "Состояние чекбокса",
            table: { type: { summary: "boolean" } },
        },
        disabled: {
            control: { type: "boolean" },
            description: "Состояние disabled",
            table: { type: { summary: "boolean" } },
        },
        error: {
            control: { type: "boolean" },
            description: "Ошибка валидации",
            table: { type: { summary: "boolean" } },
        },
        errorText: {
            control: "text",
            if: { arg: "error", truthy: true },
            description: "Сообщение об ошибке под чекбоксом",
        },
        bulk: {
            control: { type: "boolean" },
            description: "Режим частичного выбора",
            table: { type: { summary: "boolean" } },
        },
        size: {
            control: { type: "select" },
            options: Object.values(EComponentSize),
            description: "Размер чекбокса",
            table: { type: { summary: "EComponentSize" }, defaultValue: { summary: EComponentSize.MD } },
        },
    },
    parameters: {
        controls: { include: ["children", "checked", "disabled", "error", "errorText", "bulk", "size"] },
        testRunner: { skip: true },
        docs: { canvas: { sourceState: "none" }, codePanel: false },
    },
    render: PlaygroundExample,
};

export const Default: Story = {
    render: DefaultExample,
    parameters: { controls: { disable: true }, docs: { source: { code: DefaultExampleSource, language: "tsx" } } },
};

export const Sizes: Story = {
    render: SizesExample,
    parameters: { controls: { disable: true }, docs: { source: { code: SizesExampleSource, language: "tsx" } } },
};

export const States: Story = {
    render: StatesExample,
    parameters: {
        controls: { disable: true },
        docs: {
            description: { story: "Выбранное, отключённое и ошибочное состояния чекбокса." },
            source: { code: StatesExampleSource, language: "tsx" },
        },
    },
};

export const VisualTests: Story = {
    tags: ["!autodocs", "visual-test"],
    render: VisualTestsExample,
    parameters: {
        controls: { disable: true },
        docs: {
            canvas: { sourceState: "none" },
            codePanel: false,
            source: {
                code: VisualTestsExampleSource,
                language: "tsx",
            },
        },
    },
    play: async ({ userEvent }) => {
        await userEvent.tab();
    },
};
