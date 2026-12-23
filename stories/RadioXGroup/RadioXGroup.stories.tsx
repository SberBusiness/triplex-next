import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import { Title, Description, ArgTypes, Heading, Canvas, Controls, Stories } from "@storybook/addon-docs/blocks";
import { RadioXGroup, EComponentSize } from "@sberbusiness/triplex-next";
import {
    Playground as PlaygroundRender,
    Default as DefaultRender,
    DefaultSource,
    Indents as IndentsRender,
    IndentsSource,
    Sizes as SizesRender,
    SizesSource,
    States as StatesRender,
    StatesSource,
    VisualTests as VisualTestsRender,
} from "./examples";

const meta = {
    title: "Components/RadioXGroup",
    component: RadioXGroup,
    tags: ["autodocs"],
    parameters: {
        docs: {
            description: {
                component:
                    "Группа Radio с горизонтальным расположением и переносом на следующую строку. " +
                    "Отступ задаётся через indent. Размер, выбранное и отключённое состояния задаются каждому Radio. " +
                    "У Radio одной группы должен быть общий name, а у группы — доступное имя через aria-label или aria-labelledby.",
            },
            page: () => (
                <>
                    <Title />
                    <Description />
                    <Heading>Props</Heading>
                    <ArgTypes of={RadioXGroup} />
                    <Heading>Playground</Heading>
                    <Canvas of={Playground} withToolbar />
                    <Controls of={Playground} />
                    <Stories />
                </>
            ),
        },
    },
} satisfies Meta<typeof RadioXGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: StoryObj<typeof PlaygroundRender> = {
    tags: ["!autodocs"],
    args: {
        indent: 12,
        error: false,
        errorText: "Error text.",
        radioSize: EComponentSize.MD,
        disabled: false,
    },
    argTypes: {
        indent: {
            control: "select",
            options: [12, 16, 20, 24, 28, 32],
            description: "Горизонтальный отступ между Radio в пикселях.",
            table: {
                category: "Props",
                type: { summary: "12 | 16 | 20 | 24 | 28 | 32" },
                defaultValue: { summary: "12" },
            },
        },
        error: {
            control: "boolean",
            description: "Показать ошибку, пока ни один вариант не выбран.",
        },
        errorText: {
            control: "text",
            if: { arg: "error", truthy: true },
            description: "Сообщение об ошибке под группой.",
            table: { category: "Props" },
        },
        radioSize: {
            control: "select",
            options: Object.values(EComponentSize),
            description: "Размер дочерних Radio.",
            table: { category: "Settings", defaultValue: { summary: "EComponentSize.MD" } },
        },
        disabled: {
            control: "boolean",
            description: "Отключает дочерние Radio.",
            table: { category: "Settings", defaultValue: { summary: "false" } },
        },
    },
    parameters: {
        controls: { include: ["indent", "radioSize", "disabled", "error", "errorText"] },
        docs: { canvas: { sourceState: "none" }, codePanel: false },
        testRunner: { skip: true },
    },
    render: PlaygroundRender,
};

export const Default: Story = {
    parameters: {
        controls: { disable: true },
        docs: { source: { code: DefaultSource, language: "tsx" } },
    },
    render: () => <DefaultRender name="radio-x-group-default" />,
};

export const Indents: Story = {
    parameters: {
        controls: { disable: true },
        docs: { source: { code: IndentsSource, language: "tsx" } },
    },
    render: () => <IndentsRender name="radio-x-group-indents" />,
};

export const Sizes: Story = {
    parameters: {
        controls: { disable: true },
        docs: {
            description: { story: "Размер задаётся каждому дочернему Radio; у RadioXGroup собственного size нет." },
            source: { code: SizesSource, language: "tsx" },
        },
    },
    render: () => <SizesRender name="radio-x-group-sizes" />,
};

export const States: Story = {
    parameters: {
        controls: { disable: true },
        docs: {
            description: {
                story: "Выбранное и отключённое состояния задаются на каждом Radio: выбор — через checked и onChange, отключение — через disabled.",
            },
            source: { code: StatesSource, language: "tsx" },
        },
    },
    render: () => <StatesRender name="radio-x-group-states" />,
};

export const VisualTests: Story = {
    tags: ["!autodocs", "visual-test"],
    parameters: {
        controls: { disable: true },
        docs: { canvas: { sourceState: "none" }, codePanel: false },
        testRunner: { hoverSelector: 'input[value="hovered"]' },
    },
    render: () => <VisualTestsRender name="radio-x-group-visual-tests" />,
    play: async ({ canvas, userEvent }) => {
        canvas.getByRole("radiogroup", { name: "Клавиатурный фокус" }).focus();
        await userEvent.tab();
    },
};
