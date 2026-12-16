import { onTestFinished, vi } from "vitest";
import { MOBILE_QUERY } from "../src/components/MobileView/constants";

// Полифил из vitest.setup.ts. Запоминается до подмен, чтобы повторный вызов мока не ушёл в рекурсию.
const desktopMatchMedia = window.matchMedia;

/**
 * Заставляет MobileView и useMobileView считать ширину экрана мобильной.
 * Совпадает только мобильный запрос `MOBILE_QUERY`, остальные (например, `(pointer: coarse)`) — нет.
 * Мок снимается сам по завершении теста или вызовом результата.
 */
export const mockMobileWidth = (): (() => void) => {
    const matchMediaSpy = vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
        ...desktopMatchMedia(query),
        matches: query === MOBILE_QUERY,
    }));

    const restore = () => matchMediaSpy.mockRestore();
    onTestFinished(restore);

    return restore;
};
