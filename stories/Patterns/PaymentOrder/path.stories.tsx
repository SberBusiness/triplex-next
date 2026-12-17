import type { Meta } from "@storybook/react-vite";
import { example } from "./story";

const meta = {
    tags: ["triplex-reference"],
    id: "payment-order-path",
    title: "Паттерны и сценарии/Сценарии/Платёжное поручение/Полный путь",
} satisfies Meta;
export default meta;

export const FullPath = { ...example("empty-form"), name: "Полный путь" };
