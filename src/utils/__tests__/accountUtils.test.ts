import { describe, it, expect } from "vitest";
import { AccountUtils } from "../accountUtils";

const expectAccountNumber = `40817${AccountUtils.NBSP}810${AccountUtils.NBSP}0${AccountUtils.NBSP}9991${AccountUtils.NBSP}0004311`;

describe("Тестирование функции AccountUtils.decorate()", () => {
    it("empty", () => {
        const rawAccountNumber = "";
        const expected = "";

        expect(AccountUtils.decorate(rawAccountNumber)).toBe(expected);
    });

    it("one digit", () => {
        const rawAccountNumber = "1";
        const expected = "1";

        expect(AccountUtils.decorate(rawAccountNumber)).toBe(expected);
    });

    it("seven digits", () => {
        const rawAccountNumber = `4081781`;
        const expected = `40817${AccountUtils.NBSP}81`;

        expect(AccountUtils.decorate(rawAccountNumber)).toBe(expected);
    });

    it("seven digits with doubled spaces", () => {
        const rawAccountNumber = `  4  0  8  1  7  8  1  `;
        const expected = `40817${AccountUtils.NBSP}81`;

        expect(AccountUtils.decorate(rawAccountNumber)).toBe(expected);
    });

    it("empty with error message", () => {
        const rawAccountNumber = "";
        const errorMessage = "XXXXX XXX X XXXX XXXXXXX";
        const expected = "XXXXX XXX X XXXX XXXXXXX";

        expect(AccountUtils.decorate(rawAccountNumber, errorMessage)).toBe(expected);
    });

    it("without spaces", () => {
        const rawAccountNumber = "40817810099910004311";

        expect(AccountUtils.decorate(rawAccountNumber)).toBe(expectAccountNumber);
    });

    it("with spaces", () => {
        const rawAccountNumber = " 4081781 0 099 910004311  ";

        expect(AccountUtils.decorate(rawAccountNumber)).toBe(expectAccountNumber);
    });

    it("forbidden symbols", () => {
        const rawAccountNumber = "40817.810.0.99910004311";

        expect(AccountUtils.decorate(rawAccountNumber)).toBe(expectAccountNumber);
    });

    it("broken format", () => {
        const rawAccountNumber = "4081 7810 0999 1000 4311";

        expect(AccountUtils.decorate(rawAccountNumber)).toBe(expectAccountNumber);
    });
});
