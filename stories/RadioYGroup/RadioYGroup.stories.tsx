import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import { ArgTypes, Controls, Description, Heading, Canvas, Stories, Title } from "@storybook/addon-docs/blocks";
import { expect, within } from "storybook/test";
import { EComponentSize, RadioYGroup } from "@sberbusiness/triplex-next";
import {
    Playground as PlaygroundRender,
    Default as DefaultRender,
    DefaultSource,
    Sizes as SizesRender,
    SizesSource,
    States as StatesRender,
    StatesSource,
    VisualTests as VisualTestsRender,
} from "./examples";

const meta = {
    title: "Components/RadioYGroup",
    component: RadioYGroup,
    tags: ["autodocs"],
    parameters: {
        docs: {
            description: {
                component:
                    "Вертикальная группа радио-кнопок с ролью radiogroup. Размер, выбор и disabled задаются на дочерних Radio. Общий name объединяет Radio в одну группу выбора; разным группам нужны разные name. Группа принимает HTML-атрибуты div и ref на корневой элемент. Доступное имя задаётся через aria-label или aria-labelledby.",
            },
            page: () => (
                <>
                    <Title />
                    <Description />
                    <Heading>Props</Heading>
                    <ArgTypes of={RadioYGroup} />
                    <Heading>Playground</Heading>
                    <Canvas of={Playground} withToolbar />
                    <Controls of={Playground} />
                    <Stories />
                </>
            ),
        },
    },
} satisfies Meta<typeof RadioYGroup>;

export default meta;
type Story = StoryObj<typeof RadioYGroup>;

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
            description: "Размер радио-кнопок в группе.",
        },
        error: {
            control: "boolean",
            description: "Показать ошибку, пока ни один вариант не выбран.",
        },
        errorText: {
            control: "text",
            if: { arg: "error", truthy: true },
            description: "Сообщение об ошибке под группой.",
        },
    },
    parameters: {
        controls: { include: ["size", "error", "errorText"] },
        docs: { canvas: { sourceState: "none" }, codePanel: false },
        testRunner: { skip: true },
    },
    render: PlaygroundRender,
};

export const Default: Story = {
    render: DefaultRender,
    parameters: {
        controls: { disable: true },
        docs: {
            source: { code: DefaultSource, language: "tsx" },
        },
    },
};

export const Sizes: Story = {
    render: SizesRender,
    parameters: {
        controls: { disable: true },
        docs: {
            description: { story: "Размер каждого элемента задаётся через size дочернего Radio." },
            source: { code: SizesSource, language: "tsx" },
        },
    },
};

export const States: Story = {
    render: StatesRender,
    parameters: {
        controls: { disable: true },
        docs: {
            description: {
                story: "Выбранное и отключённое состояния задаются на каждом Radio: выбор — через checked и onChange, отключение — через disabled.",
            },
            source: { code: StatesSource, language: "tsx" },
        },
    },
};

export const VisualTests: Story = {
    tags: ["!autodocs", "visual-test"],
    render: VisualTestsRender,
    parameters: {
        controls: { disable: true },
        docs: {
            canvas: { sourceState: "none" },
            codePanel: false,
        },
        visualTests: { hoverTarget: "radio-y-group-hover-unchecked" },
    },
    play: async ({ canvas, userEvent }) => {
        const focusGroup = within(canvas.getByRole("radiogroup", { name: "Фокус с клавиатуры" }));
        const focusRadio = focusGroup.getAllByRole("radio", { name: "Radio text" })[0];
        const hoverRadio = canvas.getByTestId("radio-y-group-hover-unchecked");

        await userEvent.tab();
        await expect(focusRadio).toHaveFocus();
        await expect(focusRadio).not.toBeChecked();
        await userEvent.hover(hoverRadio);
        await expect(hoverRadio).not.toBeChecked();
        await expect(focusRadio).toHaveFocus();
    },
};

export const VisualTestsCheckedHover: Story = {
    tags: ["!autodocs", "visual-test"],
    render: VisualTestsRender,
    parameters: {
        controls: { disable: true },
        docs: {
            canvas: { sourceState: "none" },
            codePanel: false,
        },
        visualTests: { hoverTarget: "radio-y-group-hover-checked" },
    },
    play: async ({ canvas, userEvent }) => {
        const focusGroup = within(canvas.getByRole("radiogroup", { name: "Фокус с клавиатуры" }));
        const focusRadio = focusGroup.getAllByRole("radio", { name: "Radio text" })[0];
        const hoverRadio = canvas.getByTestId("radio-y-group-hover-checked");

        await userEvent.tab();
        await userEvent.keyboard(" ");
        await expect(focusRadio).toHaveFocus();
        await expect(focusRadio).toBeChecked();
        await userEvent.hover(hoverRadio);
        await expect(hoverRadio).toBeChecked();
        await expect(focusRadio).toHaveFocus();
    },
};
