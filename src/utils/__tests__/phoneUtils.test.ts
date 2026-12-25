import { describe, it, expect } from "vitest";
import { PhoneUtils } from "../phoneUtils";

describe("Тестирование функции PhoneUtils.formatPhone()", () => {
    it("Городские номера", () => {
        expect(PhoneUtils.formatPhone("9160123456", "")).toBe("+7 (916) 012-34-56");
        expect(PhoneUtils.formatPhone("+79160123456", "", "+7")).toBe("+7 (916) 012-34-56");
        expect(PhoneUtils.formatPhone("91601232456", "")).toBe("+7 (916) 012-32-45");
        expect(PhoneUtils.formatPhone("91601236", "")).toBe("+7 (916) 012-36");
        expect(PhoneUtils.formatPhone("+7 916 012-34-56", "", "+7")).toBe("+7 (916) 012-34-56");
        expect(PhoneUtils.formatPhone("+7", "", "7")).toBe("+7");
        expect(PhoneUtils.formatPhone("7", "", "+7")).toBe("+7");
        expect(PhoneUtils.formatPhone("+7", "", "+7")).toBe("+7");
        expect(PhoneUtils.formatPhone("7", "", "7")).toBe("+7");
    });

    it("Федеральные номера", () => {
        expect(PhoneUtils.formatPhone("9160123456", "8 (800) ###-##-##")).toBe("8 (800) 916-01-23");
        expect(PhoneUtils.formatPhone("88004432233", "8 (800) ###-##-##")).toBe("8 (800) 880-04-43"); //?
        expect(PhoneUtils.formatPhone("8044432233", "8 (800) ###-##-##")).toBe("8 (800) 804-44-32");
    });

    it("Короткие номера", () => {
        expect(PhoneUtils.formatPhone("0123", "####")).toBe("0123");
        expect(PhoneUtils.formatPhone("111", "####")).toBe("111");
        expect(PhoneUtils.formatPhone("33335", "####")).toBe("3333");
    });
});

describe("Тестирование функции PhoneUtils.formatCallCenterPhone()", () => {
    it("Городские номера", () => {
        expect(PhoneUtils.formatCallCenterPhone("+7 495 66-55-777")).toBe("+7 (495) 665-57-77");
        expect(PhoneUtils.formatCallCenterPhone("7 495 66-55-777")).toBe("+7 (495) 665-57-77");
        expect(PhoneUtils.formatCallCenterPhone("495 66-55-777")).toBe("+7 (495) 665-57-77");
        expect(PhoneUtils.formatCallCenterPhone("+7 495 547-98-98")).toBe("+7 (495) 547-98-98");
        expect(PhoneUtils.formatCallCenterPhone("+7 495 547-99-49")).toBe("+7 (495) 547-99-49");
    });

    it("Федеральные номера", () => {
        expect(PhoneUtils.formatCallCenterPhone("8 800 555-57-77")).toBe("8 (800) 555-57-77");
        expect(PhoneUtils.formatCallCenterPhone("800 555-57-77")).toBe("8 (800) 555-57-77");
        expect(PhoneUtils.formatCallCenterPhone("8 800 707-88-57")).toBe("8 (800) 707-88-57");
        expect(PhoneUtils.formatCallCenterPhone("8 800 200-44-44")).toBe("8 (800) 200-44-44");
    });

    it("Короткие номера", () => {
        expect(PhoneUtils.formatCallCenterPhone("0321")).toBe("0321");
        expect(PhoneUtils.formatCallCenterPhone("111")).toBe("111");
    });

    it("Для нестандартного номера отделяет последнюю часть, начинающуюся с цифры", () => {
        expect(PhoneUtils.formatCallCenterPhone("+7 12 34 56 доб.")).toBe("+7 (12 34) 56 доб.");
        expect(PhoneUtils.formatCallCenterPhone("1\t23\u00a045")).toBe("1 (23) 45");
        expect(PhoneUtils.formatCallCenterPhone("1 23 доб.")).toBe("1 23 доб.");
    });

    it("Допускает перенос строки как разделитель, но не внутри последней части номера", () => {
        expect(PhoneUtils.formatCallCenterPhone("1 23\n45")).toBe("1 (23) 45");
        expect(PhoneUtils.formatCallCenterPhone("1 23 45\nдоб.")).toBe("1 23 45\nдоб.");
    });

    it("Возвращает длинную строку с некорректным окончанием без изменений", () => {
        const phone = "+7 " + "12 ".repeat(10_000) + "34\nдоб.";
        expect(PhoneUtils.formatCallCenterPhone(phone)).toBe(phone);
    });

    it("Неверные аргументы", () => {
        expect(PhoneUtils.formatCallCenterPhone(null)).toBe("");
        // @ts-expect-error проверяем вызов без обязательного аргумента
        expect(PhoneUtils.formatCallCenterPhone()).toBe("");
        // @ts-expect-error проверяем невозможное значение аргумента
        expect(PhoneUtils.formatCallCenterPhone(undefined)).toBe("");
        // @ts-expect-error проверяем невозможное значение аргумента
        expect(PhoneUtils.formatCallCenterPhone(1234)).toBe("");
        // @ts-expect-error проверяем невозможное значение аргумента
        expect(PhoneUtils.formatCallCenterPhone({})).toBe("");
        // @ts-expect-error проверяем невозможное значение аргумента
        expect(PhoneUtils.formatCallCenterPhone(true)).toBe("");
        expect(PhoneUtils.formatCallCenterPhone("321")).toBe("321");
        expect(PhoneUtils.formatCallCenterPhone("8 800 555-57-77")).toBe("8 (800) 555-57-77");
        expect(PhoneUtils.formatCallCenterPhone("+7 3495 555-57-77")).toBe("+7 (3495) 555-57-77");
        expect(PhoneUtils.formatCallCenterPhone("+7 3495 55-57-77")).toBe("+7 (349) 555-57-77");
        expect(PhoneUtils.formatCallCenterPhone("+79555577711")).toBe("+7 (955) 557-77-11");
        expect(PhoneUtils.formatCallCenterPhone("+749555")).toBe("+749555");
        expect(PhoneUtils.formatCallCenterPhone("testmessage")).toBe("testmessage");
        expect(PhoneUtils.formatCallCenterPhone("111-11-111-11")).toBe("+7 (111) 111-11-11");
        expect(PhoneUtils.formatCallCenterPhone("222-222-22-222-22-2-222")).toBe("222-222-22-222-22-2-222");
        expect(PhoneUtils.formatCallCenterPhone("8-916-403-08-44")).toBe("+7 (916) 403-08-44");
    });
});
