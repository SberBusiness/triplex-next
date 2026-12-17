import { Locator, Page } from "@playwright/test";
import { test, expect } from "../fixtures";

async function getButtons(page: Page, url: string) {
    await page.goto(url);
    const buttons = page.getByRole("button");
    return buttons;
}

async function expectIdleLoader(button: Locator) {
    const loader = button.getByRole("status", { includeHidden: true });
    await expect(loader).toBeAttached();
    await expect(loader).toBeHidden();
    expect(await loader.evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(0);
}

test.describe("Button", () => {
    test("should be clickable when enabled", async ({ page }) => {
        const button = await getButtons(
            page,
            "http://localhost:6006/iframe.html?id=components-buttons-button--default",
        );

        await expect(button).toBeEnabled();
        await expect(button).toHaveRole("button");
        await button.click();
        await expect(button).toBeEnabled();
    });

    test("should block Enter and Space on a focused loading button", async ({ page }) => {
        await page.goto("/iframe.html?id=components-buttons-button--playground&args=loading:!true");
        const button = page.getByRole("button");
        await expect(button).toHaveClass(/loading/);
        await button.evaluate((element) => {
            const form = document.createElement("form");
            form.id = "loading-button-form";
            form.addEventListener("submit", (event) => {
                event.preventDefault();
                element.setAttribute("data-submitted", "true");
            });
            document.body.append(form);
            element.setAttribute("form", form.id);
            element.setAttribute("type", "submit");
            window.addEventListener("click", (event) => {
                if (event.target === element) {
                    element.setAttribute("data-clicked", "true");
                }
            });
        });

        await button.focus();
        await page.keyboard.press("Enter");
        await page.keyboard.press("Space");

        await expect(button).toBeFocused();
        await expect(button).not.toHaveAttribute("data-clicked");
        await expect(button).not.toHaveAttribute("data-submitted");
    });

    test("should change background color on hover", async ({ page }) => {
        const button = await getButtons(
            page,
            "http://localhost:6006/iframe.html?id=components-buttons-button--default",
        );

        const before = await button.evaluate((el) => getComputedStyle(el).backgroundColor);
        await button.hover();
        await page.waitForTimeout(100);
        const after = await button.evaluate((el) => getComputedStyle(el).backgroundColor);

        expect(before).not.toBe(after);
    });

    test("should be disabled when prop is set", async ({ page }) => {
        await page.goto("/iframe.html?id=components-buttons-button--states");
        const buttons = page.getByRole("button", { disabled: true });
        await expect(buttons).toHaveCount(6);
        for (const button of await buttons.all()) {
            await expect(button).toBeDisabled();
            await expectIdleLoader(button);
        }
    });

    test("should change box-shadow on focus", async ({ page }) => {
        const buttons = await getButtons(page, "/iframe.html?id=components-buttons-button--themes");
        await expect(buttons).toHaveCount(5);

        for (const currentButton of await buttons.all()) {
            await expect(currentButton).toBeVisible();
            await currentButton.focus();
            await expect(currentButton).not.toHaveCSS("box-shadow", "none");
            await expectIdleLoader(currentButton);
        }
    });

    test("should keep the hidden loader mounted without running animations", async ({ page }) => {
        await page.goto("/iframe.html?id=components-buttons-button--default");
        await expectIdleLoader(page.getByRole("button"));
    });

    test("should block interaction and animate all three dots when loading", async ({ page }) => {
        await page.goto("/iframe.html?id=components-buttons-button--states");
        const buttons = page.getByRole("button").filter({ has: page.getByRole("status") });
        await expect(buttons).toHaveCount(5);

        for (const currentButton of await buttons.all()) {
            await expect(currentButton).toBeVisible();
            await expect(currentButton).toHaveCSS("pointer-events", "none");
            await expect(currentButton).toHaveClass(/loading/);

            const loader = currentButton.getByRole("status");
            await expect(loader).toBeVisible();
            expect(await loader.evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(3);
        }
    });

    test("should take full width when block prop is set", async ({ page }) => {
        const buttons = await getButtons(
            page,
            "http://localhost:6006/iframe.html?id=components-buttons-button--block-mode",
        );

        const count = await buttons.count();

        for (let i = 0; i < count; i++) {
            const currentButton = buttons.nth(i);
            await expect(currentButton).toBeVisible();
            await expect(currentButton).toHaveCSS("display", "block");
        }
    });
});
