import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ArgTypes, Canvas, Controls, Description, Heading, Stories, Title } from "@storybook/addon-docs/blocks";
import { EComponentSize, EStatusType, IslandStatus } from "@sberbusiness/triplex-next";
import {
    DefaultRender,
    DefaultSource,
    WithDifferentSizeContentRender,
    WithDifferentSizeContentSource,
    LoadingRender,
    LoadingSource,
    PlaygroundRender,
    SizesRender,
    SizesSource,
    TypesRender,
    TypesSource,
} from "./examples";
import { STATUS_TYPES } from "./examples/Types";

const meta = {
    title: "Components/IslandStatus",
    component: IslandStatus,
    tags: ["autodocs"],
    parameters: {
        testRunner: { disableAnimations: true },
        docs: {
            description: {
                component:
                    "Карточка статуса с анимированным фоном. Содержимое можно собрать из IslandStatus.Header, " +
                    "IslandStatus.Body и IslandStatus.Footer. Статус задаёт цвет фона.",
            },
            page: () => (
                <>
                    <Title />
                    <Description />
                    <Heading>Props</Heading>
                    <ArgTypes of={IslandStatus} />
                    <Heading>Playground</Heading>
                    <Canvas of={Playground} withToolbar />
                    <Controls of={Playground} />
                    <Stories />
                </>
            ),
        },
    },
} satisfies Meta<typeof IslandStatus>;

export default meta;

export const Playground: StoryObj<typeof IslandStatus> = {
    tags: ["!autodocs"],
    args: { type: EStatusType.WAITING, size: EComponentSize.MD, loading: false, withoutPaddings: false },
    argTypes: {
        type: { control: "select", options: STATUS_TYPES },
        size: { control: "select", options: Object.values(EComponentSize) },
        loading: { control: "boolean" },
        withoutPaddings: { control: "boolean" },
    },
    render: PlaygroundRender,
    parameters: {
        controls: { include: ["type", "size", "loading", "withoutPaddings"] },
        testRunner: { skip: true },
        docs: { canvas: { sourceState: "none" }, codePanel: false },
    },
};

export const Default: StoryObj<typeof IslandStatus> = {
    render: DefaultRender,
    parameters: {
        controls: { disable: true },
        docs: { source: { code: DefaultSource, language: "tsx" } },
    },
};

export const Types: StoryObj<typeof IslandStatus> = {
    render: TypesRender,
    parameters: {
        controls: { disable: true },
        docs: { source: { code: TypesSource, language: "tsx" } },
    },
};

export const Sizes: StoryObj<typeof IslandStatus> = {
    render: SizesRender,
    parameters: {
        controls: { disable: true },
        docs: { source: { code: SizesSource, language: "tsx" } },
    },
};

export const WithDifferentSizeContent: StoryObj<typeof IslandStatus> = {
    name: "Example: With different size content",
    render: WithDifferentSizeContentRender,
    parameters: {
        controls: { disable: true },
        docs: {
            description: { story: "В карточках разного размера фоновые пятна масштабируются пропорционально." },
            source: { code: WithDifferentSizeContentSource, language: "tsx" },
        },
    },
};

export const Loading: StoryObj<typeof IslandStatus> = {
    render: LoadingRender,
    parameters: {
        controls: { disable: true },
        docs: { source: { code: LoadingSource, language: "tsx" } },
    },
};
