import type { Meta } from "@storybook/react-vite";
import { example } from "./story";

const meta = {
    tags: ["triplex-reference"],
    id: "document-form",
    title: "Паттерны и сценарии/Паттерны/Форма документа",
} satisfies Meta;
export default meta;

export const Default = { ...example("expanded-form", "document-form"), name: "Форма документа" };
