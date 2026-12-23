import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import { Title, Description, ArgTypes, Heading, Canvas, Controls, Stories } from "@storybook/addon-docs/blocks";
import { SmartSpot, ESmartSpotAnimation, ESmartSpotShape } from "@sberbusiness/triplex-next";
import {
    PLAYGROUND_COLORS,
    PlaygroundRender,
    DefaultRender,
    DefaultSource,
    ShapesRender,
    ShapesSource,
    AnimationsRender,
    AnimationsSource,
    ExampleRender,
    ExampleSource,
    VisualTestsRender,
    type PlaygroundArgs,
} from "./examples";

const meta = {
    title: "Components/SmartSpot",
    component: SmartSpot,
    tags: ["autodocs"],
    parameters: {
        testRunner: { skip: true },
        docs: {
            description: {
                component:
                    "Отдельная декоративная фигура с настраиваемым цветом, размытием и анимацией. " +
                    "По умолчанию SmartSpot занимает всю ширину родителя, а его автоматическая высота равна ширине. " +
                    "Размер и положение отдельной фигуры можно задать через CSS. Несколько фигур можно объединить в композицию.",
            },
            page: () => (
                <>
                    <Title />
                    <Description />
                    <Heading>Props</Heading>
                    <ArgTypes of={SmartSpot} />
                    <Heading>Playground</Heading>
                    <Canvas of={Playground} withToolbar />
                    <Controls of={Playground} />
                    <Stories />
                </>
            ),
        },
    },
} satisfies Meta<typeof SmartSpot>;

export default meta;

const PLAYGROUND_ARGS: PlaygroundArgs = {
    animation: ESmartSpotAnimation.DRIFT,
    blur: 60,
    breathingAmplitude: 0.1,
    driftDistance: 50,
    duration: 6000,
    shape: ESmartSpotShape.CIRCLE,
    color: "ColorSuccess.50",
};

export const Playground: StoryObj<PlaygroundArgs> = {
    tags: ["!autodocs"],
    args: PLAYGROUND_ARGS,
    argTypes: {
        animation: {
            control: "select",
            options: Object.values(ESmartSpotAnimation),
            description: "Пресет анимации.",
            table: {
                category: "Props",
                type: { summary: "ESmartSpotAnimation" },
                defaultValue: { summary: "ESmartSpotAnimation.DRIFT" },
            },
        },
        blur: {
            control: { type: "range", min: 0, max: 300, step: 1 },
            description: "Размытие слоя пятен, px.",
            table: {
                category: "Props",
                type: { summary: "number" },
                defaultValue: { summary: "60" },
            },
        },
        breathingAmplitude: {
            control: { type: "range", min: 0, max: 1, step: 0.01 },
            if: { arg: "animation", eq: ESmartSpotAnimation.BREATHING },
            description: "Изменение масштаба относительно стартового значения для Breathing, доли единицы. ",
            table: {
                category: "Props",
                type: { summary: "number" },
                defaultValue: { summary: "0.1" },
            },
        },
        driftDistance: {
            control: { type: "range", min: 0, max: 150, step: 1 },
            if: { arg: "animation", eq: ESmartSpotAnimation.DRIFT },
            description: "Горизонтальный радиус эллипса для Drift, px.",
            table: {
                category: "Props",
                type: { summary: "number" },
                defaultValue: { summary: "50" },
            },
        },
        color: {
            control: "select",
            options: Object.keys(PLAYGROUND_COLORS),
            description: "Цвет или градиент заливки фигуры.",
            table: { category: "Settings" },
        },
        duration: {
            control: { type: "range", min: 1000, max: 20000, step: 500 },
            description: "Длительность одного цикла анимации, мс. Смена значения не перезапускает анимацию.",
            table: {
                category: "Props",
                type: { summary: "number" },
                defaultValue: { summary: "6000" },
            },
        },
        shape: {
            control: "select",
            options: Object.values(ESmartSpotShape),
            description: "Форма пятен.",
            table: {
                category: "Props",
                type: { summary: "ESmartSpotShape" },
                defaultValue: { summary: "ESmartSpotShape.CIRCLE" },
            },
        },
    },
    parameters: {
        controls: { include: Object.keys(PLAYGROUND_ARGS) },
        docs: {
            canvas: { sourceState: "none" },
            codePanel: false,
        },
    },
    render: PlaygroundRender,
};

export const Default: StoryObj<typeof SmartSpot> = {
    parameters: {
        controls: { disable: true },
        docs: {
            source: {
                code: DefaultSource,
                language: "tsx",
            },
        },
    },
    render: DefaultRender,
};

export const Shapes: StoryObj<typeof SmartSpot> = {
    parameters: {
        controls: { disable: true },
        docs: {
            source: {
                code: ShapesSource,
                language: "tsx",
            },
        },
    },
    render: ShapesRender,
};

export const Animations: StoryObj<typeof SmartSpot> = {
    parameters: {
        controls: { disable: true },
        docs: {
            source: {
                code: AnimationsSource,
                language: "tsx",
            },
        },
    },
    render: AnimationsRender,
};

export const Example: StoryObj<typeof SmartSpot> = {
    parameters: {
        controls: { disable: true },
        docs: {
            description: {
                story:
                    "Три анимированных пятна SmartSpot образуют декоративный фон. " +
                    "У каждого пятна задано `blur={0}`, а общий родительский слой размывает всю композицию через `filter: blur(40px)`.",
            },
            source: {
                code: ExampleSource,
                language: "tsx",
            },
        },
    },
    render: ExampleRender,
};

export const VisualTests: StoryObj<typeof SmartSpot> = {
    tags: ["!autodocs", "visual-test"],
    parameters: {
        testRunner: { skip: false },
        controls: { disable: true },
        docs: {
            canvas: { sourceState: "none" },
            codePanel: false,
        },
    },
    render: VisualTestsRender,
};
