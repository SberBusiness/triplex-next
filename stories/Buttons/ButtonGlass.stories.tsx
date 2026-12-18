import type { Meta, StoryObj } from "@storybook/react-vite";
import { EComponentSize } from "@sberbusiness/triplex-next";
import { PlaygroundRender } from "./examples/ButtonGlass";

const meta = {
    title: "Components/Buttons/Button Glass",
    component: PlaygroundRender,
    parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PlaygroundRender>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    tags: ["!autodocs"],
    args: { size: EComponentSize.MD },
    argTypes: {
        size: { control: "inline-radio", options: Object.values(EComponentSize), description: "Размер кнопок" },
    },
    parameters: {
        docs: { canvas: { sourceState: "none" }, codePanel: false },
        testRunner: { skip: true },
    },
};
