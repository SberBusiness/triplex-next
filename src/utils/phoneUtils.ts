/**
 * Вспомогательные (утилитарные) функции, позволяющие форматировать телефонные номера согласно стандарту Triplex.
 */
export class PhoneUtils {
    /**
     * Форматирование номера телефона (городской, федеральный, короткий).
     *
     * @param phone Строка с телефоном, которую нужно отформатировать.
     * @param [mask] Маска для телефона.
     * @param [prefix] Префикс в телефоне (+7 например), который надо вырезать прежде чем форматировать. Сопоставляется по цифрам с началом номера, поэтому '+7' и '7' взаимозаменяемы; прочие нецифровые символы в номере игнорируются.
     *
     * @returns Отформатированный номер. Если после вырезания префикса цифр не осталось — статическая часть маски (например, '+7').
     */
    public static formatPhone(phone: string, mask: string, prefix?: string): string {
        let hashIndex = 0;
        let format = mask || "+7 (###) ###-##-##";

        if (!(typeof format === "string") || format.indexOf("#") === -1) {
            return phone;
        }

        const hashCount = format.split("#").length - 1;
        phone = phone || "";

        const digits = phone.replace(/\D/g, "");
        const pref = (prefix || "").replace(/\D/g, "");
        phone = pref && digits.startsWith(pref) ? digits.slice(pref.length) : digits;

        if (!phone) {
            return format.substring(0, format.indexOf("#")).replace(/[\s()-]+$/, "");
        }

        for (let i = 0, ln = phone.length; i < ln; i++) {
            if (i < hashCount) {
                hashIndex = format.indexOf("#");
                format = format.replace("#", phone[i]);
            }
        }

        const lastIdx = format.lastIndexOf("#");

        return (
            format.substring(0, hashIndex + 1) + (lastIdx !== -1 ? format.substring(lastIdx + 1, format.length) : "")
        );
    }

    /**
     * Форматирование номера телефона колл-центра (городской, федеральный, короткий).
     *
     * @param phone Строка с телефоном, которую нужно отформатировать.
     */
    public static formatCallCenterPhone(phone: string | null): string {
        if (typeof phone !== "string") {
            return "";
        }

        const cleanPhone = phone.replace(/\D/g, "");
        const lenPhone = cleanPhone.length;

        if (lenPhone === 4) {
            return cleanPhone;
        }

        if (cleanPhone.startsWith("8800") && lenPhone === 11) {
            return cleanPhone.replace(/^(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})$/, "$1 ($2) $3-$4-$5");
        }
        if (cleanPhone.startsWith("800") && lenPhone === 10) {
            return cleanPhone.replace(/^(\d{3})(\d{3})(\d{2})(\d{2})$/, "8 ($1) $2-$3-$4");
        }
        if (cleanPhone.startsWith("7") && lenPhone === 11) {
            return cleanPhone.replace(/^(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})$/, "+$1 ($2) $3-$4-$5");
        }
        if (cleanPhone.startsWith("8") && lenPhone === 11 && !cleanPhone.startsWith("88")) {
            return cleanPhone.replace(/^(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})$/, "+7 ($2) $3-$4-$5");
        }
        if (cleanPhone.startsWith("") && lenPhone === 10) {
            return cleanPhone.replace(/^(\d{3})(\d{3})(\d{2})(\d{2})$/, "+7 ($1) $2-$3-$4");
        }

        // Ищем последний разделитель перед цифрой. Отдельная проверка остатка
        // сохраняет линейное время разбора даже для некорректного номера.
        const match = /^(.?\d)\s(\d.*)\s(?=\d)/.exec(phone);
        if (!match) {
            return phone;
        }

        const [prefix, countryCode, areaCode] = match;
        const subscriberNumber = phone.slice(prefix.length);
        return /^\d.*$/.test(subscriberNumber) ? `${countryCode} (${areaCode}) ${subscriberNumber}` : phone;
    }
}
