import type { Meta } from "@storybook/react-vite";
import { example } from "./story";

const meta = {
    tags: ["triplex-reference"],
    id: "signing-panel",
    title: "Паттерны и сценарии/Паттерны/Панель подписания",
} satisfies Meta;
export default meta;

export const Default = { ...example("sms-code-expired", "signing-panel"), name: "Панель подписания" };
