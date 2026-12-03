import { onTestFinished, vi } from "vitest";

/** Заставляет MobileView считать ширину экрана мобильной. Мок снимается сам по завершении теста. */
export const mockMobileWidth = (): void => {
    // Полифил из vitest.setup.ts, но с мобильной шириной экрана.
    const matchMedia = window.matchMedia;
    const matchMediaSpy = vi
        .spyOn(window, "matchMedia")
        .mockImplementation((query) => ({ ...matchMedia(query), matches: true }));

    onTestFinished(() => matchMediaSpy.mockRestore());
};
