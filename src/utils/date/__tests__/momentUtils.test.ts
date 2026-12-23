import { describe, it, expect } from "vitest";
import moment from "moment";
import { MomentUtils } from "../momentUtils";

describe("Тестирование функций DateUtils", () => {
    it("getToday возвращает текущую дату", () => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        expect(MomentUtils.getToday().unix()).toBe(today.getTime() / 1000);
    });

    it("getTomorrow возвращает завтрашнюю дату", () => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);

        const result = MomentUtils.getTomorrow();

        expect(result.unix()).toBe(moment(tomorrow).unix());
    });

    it("isSameOrAfter возвращает true для текущей даты", () => {
        const today = MomentUtils.getToday();
        expect(MomentUtils.isSameOrAfter(today)).toBe(true);
    });

    it("isSameOrAfter возвращает true для будущей даты", () => {
        const futureDate = moment().add(1, "day");
        expect(MomentUtils.isSameOrAfter(futureDate)).toBe(true);
    });

    it("isSameOrAfter возвращает false для прошлой даты", () => {
        const pastDate = moment().subtract(1, "day");
        expect(MomentUtils.isSameOrAfter(pastDate)).toBe(false);
    });

    it("isSameOrAfter возвращает true при сравнении с указанной датой (равные даты)", () => {
        const date = moment("20260310", "YYYYMMDD");
        expect(MomentUtils.isSameOrAfter(date, date)).toBe(true);
    });

    it("isSameOrAfter возвращает true при сравнении с указанной датой (первая дата позже)", () => {
        const earlierDate = moment("20260309", "YYYYMMDD");
        const laterDate = moment("20260310", "YYYYMMDD");
        expect(MomentUtils.isSameOrAfter(laterDate, earlierDate)).toBe(true);
    });

    it("isSameOrAfter возвращает false при сравнении с указанной датой (первая дата раньше)", () => {
        const earlierDate = moment("20260309", "YYYYMMDD");
        const laterDate = moment("20260310", "YYYYMMDD");
        expect(MomentUtils.isSameOrAfter(earlierDate, laterDate)).toBe(false);
    });

    it("getDiffDay возвращает 0 для текущей даты", () => {
        const today = MomentUtils.getToday();
        expect(MomentUtils.getDiffDay(today)).toBe(0);
    });

    it("getDiffDay возвращает 1 для завтрашней даты", () => {
        const tomorrow = MomentUtils.getTomorrow();
        expect(MomentUtils.getDiffDay(tomorrow)).toBe(1);
    });

    it("getDiffDay возвращает -1 для вчерашней даты", () => {
        const yesterday = MomentUtils.getToday().subtract(1, "day");
        expect(MomentUtils.getDiffDay(yesterday)).toBe(-1);
    });

    it("getDiffDay возвращает разницу в днях для строки даты", () => {
        const futureDate = moment().add(5, "days").format("YYYYMMDD");
        expect(MomentUtils.getDiffDay(futureDate)).toBe(5);
    });

    it("getDiffDay возвращает разницу с указанной базовой датой", () => {
        const baseDate = moment("20260305", "YYYYMMDD");
        const targetDate = moment("20260310", "YYYYMMDD");
        expect(MomentUtils.getDiffDay(targetDate, null, baseDate)).toBe(5);
    });

    it("getDiffDay возвращает 0 для одинаковых дат", () => {
        const date = MomentUtils.getToday();
        expect(MomentUtils.getDiffDay(date, null, date)).toBe(0);
    });

    it("getDateAndTime возвращает корректные дату и время", () => {
        const date = "20260310153045";
        const result = MomentUtils.getDateAndTime(date);

        expect(result.date).toBe("10.03.2026");
        expect(result.time).toBe("15:30");
    });

    it("isYesterday возвращает true для вчерашней даты", () => {
        const yesterday = MomentUtils.getToday().subtract(1, "days");
        expect(MomentUtils.isYesterday(yesterday)).toBe(true);
    });

    it("isYesterday возвращает false для сегодняшней даты", () => {
        const today = MomentUtils.getToday();
        expect(MomentUtils.isYesterday(today)).toBe(false);
    });

    it("isYesterday возвращает false для завтрашней даты", () => {
        const tomorrow = MomentUtils.getTomorrow();
        expect(MomentUtils.isYesterday(tomorrow)).toBe(false);
    });
});
