import { strict as assert } from "node:assert";
import type { CDPSession, Page } from "playwright";
import type { TFamily, TMode, TUpdate } from "./scenarios";
import type { ISample } from "./metrics";

async function metrics(cdp: CDPSession) {
    const { metrics } = await cdp.send("Performance.getMetrics");
    return Object.fromEntries(metrics.map(({ name, value }) => [name, value]));
}

export async function cycle(page: Page, cdp: CDPSession, mode: TMode, family: TFamily, mobile: boolean) {
    const samples: Record<string, ISample> = {};
    async function step(name: string, action: () => Promise<unknown>) {
        const before = await metrics(cdp);
        await page.evaluate(() => window.bench.begin());
        await action();
        const result = await page.evaluate(() => window.bench.end());
        const after = await metrics(cdp);
        const delta = (key: string) => after[key] - before[key];
        samples[name] = {
            ...result,
            scriptMs: delta("ScriptDuration") * 1000,
            layoutMs: delta("LayoutDuration") * 1000,
            styleMs: delta("RecalcStyleDuration") * 1000,
            layouts: delta("LayoutCount"),
        };
    }
    const change = (action: TUpdate) =>
        step(action, () => page.evaluate((value) => window.bench.update(value), action));
    await change("mount");
    assert.equal(samples.mount.commits > 0, mode === "profiling", "Check React profiling build");
    await change("parent");
    switch (family) {
        case "Button":
            await change("loading");
            assert.ok(await page.locator("button[tabindex='-1']").count());
            break;
        case "TreeView": {
            if (mode === "profiling") assert.ok(samples.mount.treeRenderCalls, "Missing node render counts");
            const first = page.getByRole("treeitem").first();
            await first.focus();
            await step("arrow", () => page.keyboard.press("ArrowDown"));
            assert.equal(await page.locator("[data-active=true]").textContent(), "Item 1");
            await step("expand", () => page.getByText("Item 0", { exact: true }).click());
            assert.equal(await page.getByRole("group").count(), 1);
            break;
        }
        case "SuggestField": {
            const input = page.getByRole("combobox");
            await step("open", () => input.click());
            const item = page.locator("#item-0");
            await item.waitFor({ state: "visible" });
            if (mobile) await page.locator("input:not([readonly])").focus();
            await step("type", () => page.keyboard.press("i"));
            assert.equal(await page.locator("input:not([readonly])").inputValue(), "i");
            await step("scroll", () =>
                item.evaluate((el) => {
                    let list = el.parentElement;
                    while (
                        list &&
                        list !== document.body &&
                        (list.scrollHeight <= list.clientHeight || getComputedStyle(list).overflowY !== "auto")
                    )
                        list = list.parentElement;
                    if (list && list !== document.body) {
                        list.scrollTop = 100;
                        if (!list.scrollTop) throw new Error("List did not scroll");
                    } else if (document.querySelectorAll("[role=option]").length > 10)
                        throw new Error("Missing scroll container");
                }),
            );
            await item.scrollIntoViewIfNeeded();
            await step("select", () => item.click());
            assert.equal(await input.inputValue(), "Item 0");
            break;
        }
        case "Tooltip":
            await change("open");
            await page.locator("#tip").waitFor({ state: "visible" });
            if (mode === "production") {
                await step("idle", () => page.waitForTimeout(1100));
                if (!mobile) await step("scroll", () => page.evaluate(() => window.scrollTo(0, 20)));
            }
            await change("close");
            await page.locator("#tip").waitFor({ state: "detached" });
            break;
        case "ThemeProvider": {
            const readTheme = () =>
                page.evaluate(
                    () =>
                        Array.from(document.querySelectorAll("style")).find((style) =>
                            style.textContent?.includes(".benchmark-theme"),
                        )?.textContent,
                );
            const light = await readTheme();
            assert.ok(light, "Theme CSS not mounted");
            await change("tokens");
            assert.equal(await readTheme(), light, "Equivalent tokens changed CSS");
            await change("dark");
            const dark = await readTheme();
            assert.ok(dark && dark !== light, "Switching themes did not update CSS");
            assert.equal(await page.locator(".benchmark-theme").count(), 1);
            break;
        }
    }
    await change("unmount");
    assert.equal(await page.locator("main > *, [role=option], #tip, .benchmark-theme").count(), 0);
    await page.evaluate(() => window.scrollTo(0, 0));
    return samples;
}

// Compare identical DOM with and without CSS animations on the hidden loader.
// Alternate order and let style changes settle outside the observation window.
export async function buttonIdle(page: Page, cdp: CDPSession, warmups: number, runs: number) {
    await page.evaluate(async () => {
        window.bench.update("mount");
        await window.bench.end();
    });
    const samples = [];
    for (let i = 0; i < warmups + runs; i++) {
        for (const disabled of i % 2 ? [true, false] : [false, true]) {
            const animations = await page.evaluate((off) => {
                document.querySelector("#disable-motion")?.remove();
                if (off) {
                    const style = document.createElement("style");
                    style.id = "disable-motion";
                    style.textContent = 'button [role="status"] * { animation: none !important }';
                    document.head.append(style);
                }
                return document.getAnimations().filter((animation) => animation.playState === "running").length;
            }, disabled);
            await page.waitForTimeout(350);
            const before = await metrics(cdp);
            await page.waitForTimeout(500);
            const after = await metrics(cdp);
            if (i >= warmups)
                samples.push({
                    disabled,
                    animations,
                    taskMs: (after.TaskDuration - before.TaskDuration) * 1000,
                    styleMs: (after.RecalcStyleDuration - before.RecalcStyleDuration) * 1000,
                    recalculations: after.RecalcStyleCount - before.RecalcStyleCount,
                });
        }
    }
    return samples;
}
