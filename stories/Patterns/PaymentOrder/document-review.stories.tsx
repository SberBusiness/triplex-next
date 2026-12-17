import type { Meta } from "@storybook/react-vite";
import { example } from "./story";

const meta = {
    tags: ["triplex-reference"],
    id: "document-review",
    title: "Паттерны и сценарии/Паттерны/Просмотр документа",
} satisfies Meta;
export default meta;

export const Default = { ...example("created", "document-review"), name: "Просмотр документа" };
