import type { Meta } from "@storybook/react-vite";
import { example } from "./story";

const meta = {
    tags: ["triplex-reference"],
    id: "payment-order-signing",
    title: "Паттерны и сценарии/Сценарии/Платёжное поручение/Варианты подписи и полномочий",
} satisfies Meta;
export default meta;

export const Created = { ...example("created"), name: "Просмотр и QR" };
export const SmsCode = { ...example("sms-code"), name: "Ввод СМС-кода" };
export const SmsFilled = { ...example("sms-filled"), name: "Код введён" };
export const Signing = { ...example("signing"), name: "Ожидание подписи" };
export const SmsSignature = { ...example("sms-signature"), name: "Подписание по СМС" };
export const SmsOnlyCode = { ...example("sms-only-code"), name: "Ввод кода без QR" };
export const PartialSms = { ...example("partial-sms"), name: "Частично подписан · СМС" };
export const PartialCode = { ...example("partial-code"), name: "СМС-код первого подписанта" };
export const PartialSmsOwner = { ...example("partial-sms-owner"), name: "Своя подпись · СМС" };
export const TokenSignature = { ...example("token-signature"), name: "Подписание токеном" };
export const PartialToken = { ...example("partial-token"), name: "Частично подписан · Токен" };
export const PartialTokenOwner = { ...example("partial-token-owner"), name: "Своя подпись · Токен" };
export const NoAuthority = { ...example("no-authority"), name: "Нет права подписи" };
export const PartialNoAuthority = { ...example("partial-no-authority"), name: "Частичная подпись без полномочий" };
export const SignatureCheck = { ...example("signature-check"), name: "Проверка подписи" };
export const MobileCode = { ...example("mobile-code"), name: "Мобильная подпись · СМС" };
export const MobileSendCode = { ...example("mobile-send-code"), name: "Мобильная отправка · СМС" };
export const MobilePartial = { ...example("mobile-partial"), name: "Мобильный · Требуется подпись" };
export const MobileOwner = { ...example("mobile-owner"), name: "Мобильный · Своя подпись" };

export const MobileSigning = { ...example("mobile-signing"), name: "Мобильный · Ожидание подписи" };
