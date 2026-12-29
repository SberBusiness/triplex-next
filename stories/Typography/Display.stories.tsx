import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ArgTypes, Canvas, Controls, Description, Heading, Stories, Title } from "@storybook/addon-docs/blocks";
import { Display, EDisplaySize, EFontType } from "@sberbusiness/triplex-next";
import {
    DecorationsRender,
    DecorationsSource,
    DefaultRender,
    DefaultSource,
    PlaygroundRender,
    SizesRender,
    SizesSource,
    TypesRender,
    TypesSource,
} from "./examples/Display";

const meta = {
    title: "Components/Typography/Display",
    component: Display,
    tags: ["autodocs"],
    argTypes: {
        size: {
            control: "select",
            options: Object.values(EDisplaySize),
            description: "Размер текста",
            type: { name: "enum", value: Object.values(EDisplaySize), required: true },
            table: { type: { summary: "EDisplaySize" } },
        },
        type: {
            control: "select",
            options: Object.values(EFontType),
            description: "Тип (цвет) текста",
            table: { type: { summary: "EFontType" }, defaultValue: { summary: "EFontType.PRIMARY" } },
        },
        tag: {
            control: "select",
            options: ["span", "div", "p", "h1", "h2", "h3"],
            description: "HTML тег для рендера",
            table: { type: { summary: "string" }, defaultValue: { summary: "span" } },
        },
        underline: {
            control: "boolean",
            description: "Подчеркивание текста",
            table: { type: { summary: "boolean" }, defaultValue: { summary: "false" } },
        },
        strikethrough: {
            control: "boolean",
            description: "Зачеркивание текста",
            table: { type: { summary: "boolean" }, defaultValue: { summary: "false" } },
        },
    },
    parameters: {
        docs: {
            page: () => (
                <>
                    <Title />
                    <Description />
                    <Heading>Props</Heading>
                    <ArgTypes include={Object.keys(PLAYGROUND_ARGS)} />
                    <Heading>Playground</Heading>
                    <Canvas of={Playground} withToolbar />
                    <Controls of={Playground} />
                    <Stories />
                </>
            ),
        },
    },
} satisfies Meta<typeof Display>;

export default meta;

const PLAYGROUND_ARGS = {
    size: EDisplaySize.D1,
    type: EFontType.PRIMARY,
    tag: "span",
    underline: false,
    strikethrough: false,
};

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    tags: ["!autodocs"],
    args: PLAYGROUND_ARGS,
    parameters: {
        controls: { include: Object.keys(PLAYGROUND_ARGS) },
        testRunner: { skip: true },
        docs: {
            canvas: { sourceState: "none" },
            codePanel: false,
        },
    },
    render: PlaygroundRender,
};

export const Default: Story = {
    args: { size: EDisplaySize.D1 },
    render: DefaultRender,
    parameters: {
        controls: { disable: true },
        docs: { source: { code: DefaultSource, language: "tsx" } },
        testRunner: { skip: true },
    },
};

export const Sizes: Story = {
    args: { size: EDisplaySize.D1 },
    render: SizesRender,
    parameters: {
        controls: { disable: true },
        docs: { source: { code: SizesSource, language: "tsx" } },
    },
};

export const Types: Story = {
    args: { size: EDisplaySize.D1 },
    render: TypesRender,
    parameters: {
        controls: { disable: true },
        docs: { source: { code: TypesSource, language: "tsx" } },
    },
};

export const Decorations: Story = {
    args: { size: EDisplaySize.D1 },
    render: DecorationsRender,
    parameters: {
        controls: { disable: true },
        docs: { source: { code: DecorationsSource, language: "tsx" } },
    },
};
