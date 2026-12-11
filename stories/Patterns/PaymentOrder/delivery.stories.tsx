import type { Meta } from "@storybook/react-vite";
import { example } from "./story";

const meta = {
    tags: ["triplex-reference"],
    id: "payment-order-delivery",
    title: "Паттерны и сценарии/Сценарии/Платёжное поручение/Отправка и исполнение",
} satisfies Meta;
export default meta;

export const Signed = { ...example("signed"), name: "Подписан" };
export const Sent = { ...example("sent"), name: "Отправлен" };
export const Executed = { ...example("executed"), name: "Исполнен" };
export const AwaitingPayment = { ...example("awaiting-payment"), name: "Ожидает оплаты" };
export const MobileSigned = { ...example("mobile-signed"), name: "Мобильный · Подписан" };
export const MobileDelivered = { ...example("mobile-delivered"), name: "Мобильный · Доставлен" };
export const MobileAccepted = { ...example("mobile-accepted"), name: "Мобильный · Принят" };
export const MobileExecuted = { ...example("mobile-executed"), name: "Мобильный · Исполнен" };
export const MobileAwaiting = { ...example("mobile-awaiting"), name: "Мобильный · Ожидает оплаты" };
export const MobileRejected = { ...example("mobile-rejected"), name: "Мобильный · Отклонён" };

export const MobileSending = { ...example("mobile-sending"), name: "Мобильный · Ожидание отправки" };

export const MobileDocuments = { ...example("mobile-documents"), name: "Мобильный · Документы" };
