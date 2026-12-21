import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import { ArgTypes, Canvas, Controls, Description, Heading, Stories, Title } from "@storybook/addon-docs/blocks";
import { BadgeGroup, EComponentSize } from "@sberbusiness/triplex-next";
import { DefaultRender, DefaultSource, PlaygroundRender, SizesRender, SizesSource } from "./examples";

const meta = {
    title: "Components/BadgeGroup",
    component: BadgeGroup,
    tags: ["autodocs"],
    args: { size: EComponentSize.MD },
    argTypes: {
        size: {
            description: "Отступ между бейджами в группе.",
            control: "select",
            options: Object.values(EComponentSize),
            type: { name: "enum", value: Object.values(EComponentSize), required: true },
            table: { type: { summary: "EComponentSize" } },
        },
    },
    parameters: {
        docs: {
            description: {
                component:
                    "Бейджи располагаются горизонтально и переносятся на новую строку, когда не хватает ширины. " +
                    "Бейджи разной высоты выравниваются по вертикальному центру строки. Обязательный `size` группы " +
                    "задаёт отступ между бейджами и строками. Размер каждого `Badge` задаётся отдельно.",
            },
            page: () => (
                <>
                    <Title />
                    <Description />
                    <Heading>Props</Heading>
                    <ArgTypes include={["size"]} />
                    <Heading>Playground</Heading>
                    <Canvas of={Playground} />
                    <Controls of={Playground} />
                    <Stories />
                </>
            ),
        },
    },
} satisfies Meta<typeof BadgeGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    tags: ["!autodocs"],
    parameters: {
        controls: { include: ["size"] },
        testRunner: { skip: true },
        docs: { canvas: { sourceState: "none" }, codePanel: false },
    },
    render: PlaygroundRender,
};

export const Default: Story = {
    render: DefaultRender,
    parameters: {
        controls: { disable: true },
        docs: { source: { code: DefaultSource, language: "tsx" } },
    },
};

export const Sizes: Story = {
    render: SizesRender,
    parameters: {
        controls: { disable: true },
        docs: {
            description: { story: "Отступы между бейджами и строками: SM — 4px, MD — 6px, LG — 8px." },
            source: { code: SizesSource, language: "tsx" },
        },
    },
};
