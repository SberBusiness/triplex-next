import { expect, test } from "../fixtures";

test("Changing either SmartSpot duration restarts the entire composition in sync", async ({ page }) => {
    await page.goto("/iframe.html?id=components-smartspot--example-sandbox");

    const story = page.locator("#storybook-root");
    const durationSliders = page.getByRole("slider", { name: /^Длительность/ });
    const readAnimations = () =>
        story.evaluate((root) =>
            root.getAnimations({ subtree: true }).map((animation) => ({
                currentTime: Number(animation.currentTime),
                startTime: Number(animation.startTime),
                duration: Number(animation.effect?.getTiming().duration),
            })),
        );

    for (const label of ["Длительность движения пятна 1", "Длительность дыхания пятна 1"]) {
        const slider = page.getByRole("slider", { name: label });
        await expect(slider).toBeVisible();
        await expect
            .poll(async () => (await readAnimations()).filter(({ currentTime }) => currentTime >= 100))
            .toHaveLength(6);
        const latestStartTime = Math.max(...(await readAnimations()).map(({ startTime }) => startTime));

        await slider.press("ArrowRight");
        const durations = await durationSliders.evaluateAll((sliders) =>
            sliders.map((element) => Number(element.getAttribute("value"))).sort((a, b) => a - b),
        );
        await expect
            .poll(async () => {
                const animations = await readAnimations();
                return {
                    restarted: animations.filter(({ startTime }) => startTime > latestStartTime).length,
                    startTimes: new Set(animations.map(({ startTime }) => startTime)).size,
                    durations: animations.map(({ duration }) => duration).sort((a, b) => a - b),
                };
            })
            .toEqual({ restarted: 6, startTimes: 1, durations });
    }
});
