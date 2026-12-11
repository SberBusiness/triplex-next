// Исходная дата учебной сессии фиксирована для прямых ссылок и визуальных тестов.
export const sessionDate = "09.12.2026";
export const demoCode = "12345";
export const payer = {
    name: "ООО «Астра»",
    inn: "4497224170",
    kpp: "445119119",
    bic: "044525225",
    bank: "ПАО Сбербанк",
    correspondent: "30101 810 4 0000 0000225",
};
export const debitAccounts = [
    { account: "40702 810 0 0000 0007336", label: "Расчётный •••• 7336", balance: "220022.00" },
    { account: "40702 810 0 0000 0009674", label: "Расчётный •••• 9674", balance: "730013.00" },
];
export const recipients = [
    {
        recipient: "ООО «Ромашка»",
        inn: "2734757629",
        kpp: "323476598",
        account: "40702 810 9 1823 7778883",
        bank: "ПАО Сбербанк",
        bic: "044525225",
        correspondent: "30101 810 4 0000 0000225",
    },
    {
        recipient: "ООО «Василек»",
        inn: "4456824139",
        kpp: "445619119",
        account: "40702 810 4 3817 6548751",
        bank: "ПАО Сбербанк",
        bic: "044525225",
        correspondent: "30101 810 4 0000 0000225",
    },
    {
        recipient: "ИП Иванов Иван Иванович",
        inn: "727348956293",
        kpp: "982736459",
        account: "40802 810 0 9237 4592366",
        bank: "Владимирское отделение № 8611 ПАО Сбербанк",
        bic: "041708602",
        correspondent: "30101 810 0 0000 0000602",
    },
];
export const emptyRecipient = { recipient: "", inn: "", kpp: "", account: "", bank: "", bic: "", correspondent: "" };
export const vatRates = ["НДС не облагается", "22 %", "20 %", "10 %", "7 %", "5 %"];
export function dateOffset(date: string, days: number) {
    const [day, month, year] = date.split(".").map(Number);
    const d = new Date(Date.UTC(year, month - 1, day + days));
    return d.toISOString().slice(0, 10).split("-").reverse().join(".");
}
export const sample = {
    ...recipients[0],
    debitAccount: debitAccounts[0].account,
    amount: "8967452.31",
    estimatedFee: "0.00",
    purpose: "Оплата бумаги по договору № 12.",
    email: "office@example.test",
    uin: "0",
    priority: "5",
    kind: "Электронно",
    date: sessionDate,
    sendDate: sessionDate,
    sendMode: "В дату документа",
    number: "28071",
    vat: vatRates[0],
    taxAmount: "0.00",
};
export type TDocument = typeof sample;
export function initialDocument(id: string): TDocument {
    if (id.startsWith("mobile-")) return { ...sample, amount: "123747.23", estimatedFee: "10.00" };
    if (id === "invalid-document") return { ...sample, amount: "5000000.00", recipient: "", bic: "" };
    if (["empty-form", "draft-form", "draft-validation", "saved-draft"].includes(id)) {
        return { ...sample, ...emptyRecipient, amount: "", email: "", number: "", vat: "22 %" };
    }
    if (id === "filled-form")
        return { ...sample, number: "", vat: "Вручную", taxAmount: "5000.00", estimatedFee: "500.00" };
    if (id === "expanded-form") return { ...sample, number: "", vat: "22 %", estimatedFee: "10000000.00" };
    const signingCases = [
        "sms-signature",
        "sms-only-code",
        "partial-sms",
        "partial-code",
        "partial-sms-owner",
        "token-signature",
        "partial-token",
        "partial-token-owner",
        "signature-check",
        "sms-code-wrong",
        "sms-attempts-exhausted",
        "sms-code-expired",
        "signing-error",
        "invalid-signature",
    ];
    if (signingCases.includes(id)) return { ...sample, amount: "5000000.00" };
    return { ...sample };
}
