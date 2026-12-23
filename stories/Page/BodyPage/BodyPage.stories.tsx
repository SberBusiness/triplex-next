import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import { Title, Description, Canvas, Controls, Stories, ArgTypes, Heading } from "@storybook/addon-docs/blocks";
import { Page, EBodyPageType, EBodyPageVerticalMargin, EComponentSize } from "@sberbusiness/triplex-next";
import {
    Playground as PlaygroundRender,
    Default as DefaultRender,
    DefaultSource,
    Types as TypesRender,
    TypesSource,
    VerticalMargins as VerticalMarginsRender,
    VerticalMarginsSource,
    VisualTests as VisualTestsRender,
} from "./examples";

const meta = {
    title: "Components/Page/BodyPage",
    component: Page.Body,
    globals: {
        backgrounds: { value: "gray" },
    },
    parameters: {
        docs: {
            description: {
                component:
                    "BodyPage — тело страницы Page (доступен как `Page.Body`). Контейнер для основного контента. " +
                    "Тип `FIRST` оборачивает контент в Island (карточку), тип `SECOND` рендерит контент без карточки. " +
                    "Вертикальные отступы задаются через `verticalMargin`: одно значение `EBodyPageVerticalMargin` " +
                    "применяется к обеим сторонам, объект `{top, bottom}` задаёт верхний и нижний отступы независимо " +
                    "(обе стороны указываются явно).",
            },
            page: () => (
                <>
                    <Title />
                    <Description />
                    <Heading>Props</Heading>
                    <ArgTypes of={Page.Body} />
                    <Heading>Playground</Heading>
                    <Canvas of={Playground} withToolbar />
                    <Controls of={Playground} />
                    <Stories />
                </>
            ),
        },
    },
    tags: ["autodocs"],
} satisfies Meta<typeof Page.Body>;

export default meta;

interface IPlaygroundArgs {
    type: EBodyPageType;
    size?: EComponentSize;
    verticalMarginTop: EBodyPageVerticalMargin;
    verticalMarginBottom: EBodyPageVerticalMargin;
}

export const Playground: StoryObj<IPlaygroundArgs> = {
    tags: ["!autodocs"],
    args: {
        type: EBodyPageType.FIRST,
        size: EComponentSize.MD,
        verticalMarginTop: EBodyPageVerticalMargin.LARGE,
        verticalMarginBottom: EBodyPageVerticalMargin.LARGE,
    },
    render: PlaygroundRender,
    argTypes: {
        type: {
            control: { type: "select" },
            options: Object.values(EBodyPageType),
            description: "Тип компонента BodyPage.",
            table: {
                type: { summary: "EBodyPageType" },
                defaultValue: { summary: "EBodyPageType.FIRST" },
            },
        },
        size: {
            control: { type: "select" },
            options: Object.values(EComponentSize),
            description: "Размер острова (Island). Доступен только для типа FIRST.",
            if: { arg: "type", eq: EBodyPageType.FIRST },
            table: {
                type: { summary: "EComponentSize" },
                defaultValue: { summary: "EComponentSize.MD" },
            },
        },
        verticalMarginTop: {
            control: { type: "select" },
            options: Object.values(EBodyPageVerticalMargin),
            description: "Верхний вертикальный отступ. Передаётся как `verticalMargin={{ top, bottom }}`.",
            table: {
                category: "Settings",
                type: { summary: "EBodyPageVerticalMargin" },
                defaultValue: { summary: "EBodyPageVerticalMargin.LARGE" },
            },
        },
        verticalMarginBottom: {
            control: { type: "select" },
            options: Object.values(EBodyPageVerticalMargin),
            description: "Нижний вертикальный отступ. Передаётся как `verticalMargin={{ top, bottom }}`.",
            table: {
                category: "Settings",
                type: { summary: "EBodyPageVerticalMargin" },
                defaultValue: { summary: "EBodyPageVerticalMargin.LARGE" },
            },
        },
    },
    parameters: {
        controls: {
            include: ["type", "size", "verticalMarginTop", "verticalMarginBottom"],
        },
        testRunner: { skip: true },
        docs: {
            canvas: { sourceState: "none" },
            codePanel: false,
        },
    },
};

export const Default: StoryObj<typeof Page.Body> = {
    render: DefaultRender,
    parameters: {
        controls: { disable: true },
        docs: {
            source: {
                code: DefaultSource,
                language: "tsx",
            },
        },
    },
};

export const Types: StoryObj<typeof Page.Body> = {
    render: TypesRender,
    parameters: {
        controls: { disable: true },
        docs: {
            source: {
                code: TypesSource,
                language: "tsx",
            },
        },
    },
};

export const VerticalMargins: StoryObj<typeof Page.Body> = {
    render: VerticalMarginsRender,
    parameters: {
        controls: { disable: true },
        docs: {
            source: {
                code: VerticalMarginsSource,
                language: "tsx",
            },
        },
    },
};

export const VisualTests: StoryObj<typeof Page.Body> = {
    tags: ["!autodocs", "visual-test"],
    parameters: {
        controls: { disable: true },
        docs: {
            canvas: { sourceState: "none" },
            codePanel: false,
        },
    },
    render: VisualTestsRender,
};
