import type { Meta } from "@storybook/react-vite";
import { example } from "./story";

const meta = {
    tags: ["triplex-reference"],
    id: "payment-order-errors",
    title: "Паттерны и сценарии/Сценарии/Платёжное поручение/Ошибки подписания",
} satisfies Meta;
export default meta;

export const SmsCodeWrong = { ...example("sms-code-wrong"), name: "Неверный код · одна попытка" };
export const SmsAttemptsExhausted = { ...example("sms-attempts-exhausted"), name: "Попытки исчерпаны" };
export const SmsCodeExpired = { ...example("sms-code-expired"), name: "Код истёк" };
export const SigningError = { ...example("signing-error"), name: "Техническая ошибка" };
export const InvalidSignature = { ...example("invalid-signature"), name: "Неверная подпись" };
