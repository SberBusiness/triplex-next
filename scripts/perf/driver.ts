import { strict as assert } from "node:assert";
import type { CDPSession, Page } from "playwright";
import type { TFamily, TMode, TUpdate } from "./scenarios";
import type { ISample } from "./metrics";

async function metrics(cdp: CDPSession) {
    const { metrics } = await cdp.send("Performance.getMetrics");
    return Object.fromEntries(metrics.map(({ name, value }) => [name, value]));
}

export async function cycle(
    page: Page,
    cdp: CDPSession,
    mode: TMode,
    family: TFamily,
    mobile: boolean,
    size: number,
    heavy = false,
) {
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
        case "MasterTable":
            if (mode === "profiling") assert.ok(samples.mount.tableCellCalls, "Missing cell render counts");
            await step("parentAgain", () => page.evaluate(() => window.bench.update("parent")));
            await tableSteps(page, step, size, mode, heavy);
            break;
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

async function tableSteps(
    page: Page,
    step: (name: string, action: () => Promise<unknown>) => Promise<void>,
    size: number,
    mode: TMode,
    heavy: boolean,
) {
    const rows = page.locator("tbody tr");
    const first = rows.first().locator("td");
    const selected = page.locator("tbody tr.selected");
    const checked = page.locator("tbody input:checked");
    const settings = page.locator("a[aria-haspopup=listbox]");
    const bodyClass = () => page.evaluate(() => document.body.className);
    const unlocked = await bodyClass();
    assert.equal(await rows.count(), size);
    assert.equal(await first.nth(2).textContent(), "New");
    if (heavy) {
        assert.equal(await page.locator("tbody input[type=checkbox]").count(), size);
        assert.equal(await checked.count(), 0);
        assert.match(await first.last().innerText(), /RUB/);
    }
    await step("edit", () => page.locator("#edit").click());
    assert.equal(await first.nth(2).textContent(), "Paid");
    await step("select", () => first.first().click());
    assert.equal(await selected.locator("td:first-child").textContent(), "1");
    if (heavy) assert.ok(await selected.getByRole("checkbox").isChecked());
    assert.match(await page.locator("#summary").innerText(), /Selected 1/);

    // Same row objects and reversal in both steps. Only sort also changes columns.
    await step("reverse", () => page.locator("#reverse").click());
    assert.equal(await first.first().textContent(), String(size));
    assert.equal(await rows.last().locator("td:first-child").textContent(), "1");
    await step("sort", () => page.locator("th:first-child > span").click());
    assert.equal(await first.first().textContent(), "1");
    assert.equal(await rows.last().locator("td:first-child").textContent(), String(size));
    assert.equal(await selected.locator("td:nth-child(3)").textContent(), "Paid");

    await step("selectAll", () => page.locator("#summary a").click());
    assert.equal(await selected.count(), size);
    if (heavy) assert.equal(await checked.count(), size);
    assert.ok((await page.locator("#summary").innerText()).includes("Selected " + size));
    await page.evaluate(() => window.scrollTo(0, 0));
    await step("scroll", () => page.evaluate(() => window.scrollTo(0, 100)));
    assert.equal(await page.evaluate(() => window.scrollY), 100);
    await page.locator("#next").focus();
    await step("page", () => page.keyboard.press("Enter"));
    assert.equal(await page.locator("#next:focus").count(), 1);
    assert.equal(await first.first().textContent(), String(size + 1));
    assert.equal(await rows.count(), size);
    assert.equal(await selected.count(), 0);
    if (heavy) assert.equal(await checked.count(), 0);
    assert.ok(await page.locator("#summary").getByText("Selected 0", { exact: true }).isVisible());

    await page.evaluate(() => window.scrollTo(0, 0));
    await settings.focus();
    assert.equal(await settings.getAttribute("aria-expanded"), "false");
    if (mode === "production") await step("idleClosed", () => page.waitForTimeout(250));
    await step("open", () => page.keyboard.press("Enter"));
    assert.equal(await settings.getAttribute("aria-expanded"), "true");
    assert.notEqual(await bodyClass(), unlocked);
    assert.equal(await page.locator("#columns input:checked").count(), 4);
    assert.ok(await page.locator("#columns li li").isVisible());
    if (mode === "production") await step("idleOpen", () => page.waitForTimeout(250));
    const status = page.getByRole("checkbox", { name: "Status" });
    await status.focus();
    await step("toggle", () => page.keyboard.press("Space"));
    assert.equal(await status.isChecked(), false);
    assert.equal(await status.evaluate((el) => document.activeElement === el), true);
    assert.deepEqual(await page.locator("th").allTextContents(), ["No.", "Name", "Sum"]);
    assert.equal(await page.locator("td").count(), 3 * size);
    await step("hideAll", () => page.locator("#hide").click());
    assert.equal(await page.locator("table").count(), 0);
    assert.equal(await page.locator("#columns input:checked").count(), 0);
    await step("close", () => page.keyboard.press("Escape"));
    assert.equal(await settings.getAttribute("aria-expanded"), "false");
    assert.equal(await page.locator("#columns").count(), 0);
    assert.equal(await bodyClass(), unlocked);
    await step("restore", () => page.locator("#restore").click());
    assert.equal(await page.locator("td").count(), 4 * size);
    assert.equal(await first.first().textContent(), String(size + 1));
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
