import { toMatchImageSnapshot } from "jest-image-snapshot";
import type { TestRunnerConfig } from "@storybook/test-runner";
import type { Page } from "playwright";
import { getStoryContext } from "@storybook/test-runner";
import { VISUAL_TEST_VIEWPORTS } from "./visualTestViewports.ts";

/**
 * Перемонтирует стори через внутренний канал Storybook и ждёт стабилизации DOM.
 *
 * Зачем: после смены viewport через setViewportSize() событие resize закрывает
 * dropdown'ы и popup'ы, открытые play-функцией. Простой page.reload() не подходит —
 * он уничтожает контекст test-runner'а (__test). forceRemount перемонтирует
 * компонент внутри iframe без перезагрузки страницы: play-функция выполняется
 * заново, а контекст test-runner'а сохраняется.
 *
 * Порядок:
 * 1. Emit "forceRemount" → Storybook перемонтирует компонент
 * 2. Ждём "storyRendered" после отрисовки и выполнения play-функции
 * 3. MutationObserver ждёт 500 мс без изменений DOM. CSS-анимации он не отслеживает.
 * 4. Fallback 10s — reject с ошибкой если storyRendered не придёт
 */
const remountAndSettle = async (page: Page, storyId: string) => {
    await page.evaluate((id: string) => {
        return new Promise<void>((resolve, reject) => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const channel = (window as any).__STORYBOOK_ADDONS_CHANNEL__;

            if (!channel) {
                reject(new Error("__STORYBOOK_ADDONS_CHANNEL__ is not available"));
                return;
            }

            const fallback = setTimeout(() => {
                channel.off("storyRendered", onRendered);
                reject(new Error(`forceRemount: "storyRendered" not received within 10s for ${id}`));
            }, 10000);

            const onRendered = () => {
                let settled: ReturnType<typeof setTimeout>;

                const done = () => {
                    clearTimeout(fallback);
                    observer.disconnect();
                    resolve();
                };

                const observer = new MutationObserver(() => {
                    clearTimeout(settled);
                    settled = setTimeout(done, 500);
                });

                observer.observe(document.body, {
                    childList: true,
                    subtree: true,
                    attributes: true,
                });

                settled = setTimeout(done, 500);
            };

            channel.once("storyRendered", onRendered);
            channel.emit("forceRemount", { storyId: id });
        });
    }, storyId);
};

const config: TestRunnerConfig = {
    setup() {
        expect.extend({ toMatchImageSnapshot });
    },

    /**
     * Хук вызывается после того, как test-runner отрисовал стори и выполнил play-функцию.
     * Для каждого viewport: перемонтирует стори → ждёт стабилизации → делает скриншот.
     */
    async postVisit(page, context) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await page.waitForFunction(() => typeof (globalThis as any).__getContext === "function", { timeout: 10000 });
        const storyContext = await getStoryContext(page, context);
        const testRunner = storyContext.parameters?.testRunner;

        if (testRunner?.skip) {
            return;
        }

        const hoverSelector: unknown = testRunner?.hoverSelector;
        const skipViewports: unknown = testRunner?.skipViewports;

        for (const viewport of VISUAL_TEST_VIEWPORTS) {
            if (Array.isArray(skipViewports) && skipViewports.includes(viewport.name)) {
                continue;
            }

            await page.setViewportSize({ width: viewport.width, height: 768 });
            await remountAndSettle(page, context.id);

            // Скрываем каретку в input'ах — мигающий курсор делает скриншоты нестабильными.
            // addStyleTag вызывается в каждой итерации, т.к. forceRemount сбрасывает injected-стили.
            await page.addStyleTag({
                content: "* { caret-color: transparent !important; }",
            });

            try {
                // Реальная мышь нужна для CSS :hover; синтетические события из play его не включают.
                if (typeof hoverSelector === "string") {
                    await page.locator(hoverSelector).hover();
                }

                // fullPage: стори выше 768px (например, Visual Tests в одну колонку на xs)
                // снимаются целиком, а не обрезаются по высоте viewport.
                const screenshot = await page.screenshot({
                    fullPage: true,
                    animations: testRunner?.disableAnimations === true ? "disabled" : "allow",
                });

                // Storybook prefixes story IDs with "components-" (e.g. "components-daterange--playground"), strip it for cleaner filenames
                const snapshotId = context.id.replace(/^components-/, "");

                expect(screenshot).toMatchImageSnapshot({
                    customSnapshotIdentifier: `${snapshotId}--${viewport.name}`,
                    customSnapshotsDir: "__screenshots__",
                    customDiffDir: "__screenshots__/__diff__",
                    failureThreshold: 10,
                    failureThresholdType: "pixel",
                });
            } finally {
                if (typeof hoverSelector === "string") {
                    // Убираем указатель за viewport, чтобы hover не влиял на следующую стори.
                    await page.mouse.move(-1, -1);
                }
            }
        }
    },
};

export default config;
