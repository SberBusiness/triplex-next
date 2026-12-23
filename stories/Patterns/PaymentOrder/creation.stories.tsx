import type { Meta } from "@storybook/react-vite";
import { example } from "./story";

const meta = {
    tags: ["triplex-reference"],
    id: "payment-order-creation",
    title: "Паттерны и сценарии/Сценарии/Платёжное поручение/Создание и черновик",
} satisfies Meta;
export default meta;

export const EmptyForm = { ...example("empty-form"), name: "Новая форма" };
export const FilledForm = { ...example("filled-form"), name: "Заполненная форма" };
export const ExpandedForm = { ...example("expanded-form"), name: "Дополнительные реквизиты" };
export const DraftForm = { ...example("draft-form"), name: "Создание черновика" };
export const DraftValidation = { ...example("draft-validation"), name: "Проверка полей" };
export const SavedDraft = { ...example("saved-draft"), name: "Черновик" };
export const InvalidDocument = { ...example("invalid-document"), name: "Документ с ошибками" };
export const Changes = { ...example("changes"), name: "Изменения в документе" };
export const LoadError = { ...example("load-error"), name: "Ошибка загрузки" };
export const Maintenance = { ...example("maintenance"), name: "Сервис недоступен" };
export const MobileForm = { ...example("mobile-form"), name: "Мобильная форма" };
