import { test, expect } from "../fixtures";

test("поручение сохраняет введённые реквизиты до подтверждения банка", async ({ page }) => {
    await page.goto("/iframe.html?id=payment-order-path--full-path");
    await expect(page.getByText("22 %", { exact: true })).toBeVisible();
    await expect(page.getByText("Учебный СМС-код", { exact: false })).toHaveCount(0);
    await page.getByLabel("Получатель", { exact: true }).fill("4456824139");
    await page.getByText("ООО «Василек»", { exact: true }).click();
    await page.getByLabel("Счёт списания", { exact: true }).click();
    await page.getByText("Расчётный •••• 9674", { exact: false }).click();
    await page.getByRole("link", { name: "Задать номер" }).click();
    await page.getByRole("textbox", { name: "Номер документа" }).fill("76543");
    async function expectSelectedDetails() {
        for (const text of [
            "ООО «Василек»",
            "4456824139",
            "445619119",
            "40702 810 4 3817 6548751",
            "ООО «Астра»",
            "40702 810 0 0000 0009674",
        ]) {
            await expect(page.getByText(text, { exact: true })).toBeVisible();
        }
        await expect(page.getByText(/№ 76543 от/)).toBeVisible();
        await expect(page.getByText("40702 810 0 0000 0007336", { exact: true })).toHaveCount(0);
    }
    await page.getByRole("textbox", { name: "Сумма", exact: true }).pressSequentially("2700");
    await page.getByRole("button", { name: "Создать", exact: true }).click();
    await expectSelectedDetails();
    await page.getByRole("button", { name: "Подписать СМС-кодом" }).click();
    await expectSelectedDetails();
    await page.getByRole("textbox", { name: "СМС-код", exact: true }).fill("12345");
    await page.getByRole("button", { name: "Подтвердить код" }).click();
    await expect(page.getByText("Идёт подписание…")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Платёж подписан" })).toBeVisible();
    await expectSelectedDetails();
    await page.getByRole("button", { name: "Отправить", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Платёж отправлен" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Платёж исполнен" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Отправить", exact: true })).toHaveCount(0);
});

test("неверный код можно повторить один раз до запроса нового", async ({ page }) => {
    await page.goto("/iframe.html?id=payment-order-signing--sms-only-code");
    const input = page.getByRole("textbox", { name: "СМС-код", exact: true });
    await expect(input).toHaveAccessibleDescription("Учебный СМС-код — 12345.");
    for (const message of ["Осталось попыток: 1", "Количество попыток ввода кода подтверждения исчерпано"]) {
        await input.fill("00000");
        await page.getByRole("button", { name: "Подтвердить код" }).click();
        await expect(page.getByRole("alert")).toContainText(message);
    }
    await expect(page.getByRole("button", { name: "Подтвердить код" })).toBeDisabled();
    await page.getByRole("button", { name: "Запросить новый СМС-код" }).click();
    await expect(input).toBeEditable();
    await expect(input).toHaveValue("");
    await expect(page.getByRole("img", { name: "Учебный QR-код поручения" })).toHaveCount(0);
    await expect(page.getByRole("alert")).toHaveCount(0);
});

test("истёкший код требует нового запроса", async ({ page }) => {
    await page.goto("/iframe.html?id=payment-order-errors--sms-code-expired");
    await expect(page.getByRole("alert")).toContainText("Срок действия кода подтверждения истёк");
    await expect(page.getByRole("button", { name: "Подтвердить код" })).toBeDisabled();
    await page.getByRole("button", { name: "Запросить новый СМС-код" }).click();
    await expect(page.getByRole("textbox", { name: "СМС-код", exact: true })).toHaveValue("");
    await expect(page.getByRole("alert")).toHaveCount(0);
});

test("пользователь без полномочий и владелец подписи видят разные действия", async ({ page }) => {
    await page.goto("/iframe.html?id=payment-order-signing--partial-no-authority");
    const panel = page.getByRole("complementary", { name: "Действия с документом" });
    await expect(panel).toContainText("Платёж частично подписан");
    await expect(panel.getByRole("button")).toHaveCount(0);
    await page.goto("/iframe.html?id=payment-order-signing--partial-sms-owner");
    await expect(panel.getByRole("button")).toHaveCount(1);
    await expect(panel.getByRole("button", { name: "Снять подпись" })).toBeVisible();
});

test("после повторной проверки СМС сохраняется подпись другого пользователя", async ({ page }) => {
    await page.goto("/iframe.html?id=payment-order-signing--partial-sms");
    await page.getByRole("button", { name: "Подписать СМС-кодом" }).click();
    const input = page.getByRole("textbox", { name: "СМС-код", exact: true });
    await input.fill("00000");
    await page.getByRole("button", { name: "Подтвердить код" }).click();
    await expect(page.getByText("Вторая подпись: Анна Примерова")).toBeVisible();
    await input.fill("12345");
    await page.getByRole("button", { name: "Подтвердить код" }).click();
    await page.getByRole("button", { name: "Снять подпись" }).click();
    await expect(page.getByRole("heading", { name: "Платёж частично подписан" })).toBeVisible();
    await expect(page.getByText("Вторая подпись: Анна Примерова")).toBeVisible();
});

test("сохранённый черновик и ошибочный документ можно исправить", async ({ page }) => {
    await page.goto("/iframe.html?id=payment-order-creation--draft-form");
    await page.getByRole("button", { name: "Создать", exact: true }).click();
    await expect(page.getByText("Введите наименование получателя.")).toBeVisible();
    await page.getByRole("button", { name: "Сохранить как черновик" }).click();
    await expect(page.getByRole("heading", { name: "Черновик", exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Внести правки" }).click();
    await expect(page.getByLabel("Получатель", { exact: true })).toBeEditable();
    await page.goto("/iframe.html?id=payment-order-creation--invalid-document");
    await page.getByRole("button", { name: "Внести правки" }).click();
    await page.getByLabel("Получатель", { exact: true }).fill("Ромашка");
    await page.getByText("ООО «Ромашка»", { exact: true }).click();
    await page.getByRole("textbox", { name: "БИК", exact: true }).fill("000000020");
    await page.getByRole("button", { name: "Создать", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Платёж создан" })).toBeVisible();
});

test("C.02 сохраняет ручной НДС, C.03 раскрывает структуру реквизитов плательщика", async ({ page }) => {
    await page.goto("/iframe.html?id=payment-order-creation--filled-form");
    await expect(page.getByText("Вручную", { exact: true })).toBeVisible();
    await expect(page.getByLabel("НДС", { exact: true })).toBeVisible();
    await page.goto("/iframe.html?id=payment-order-creation--expanded-form");
    await expect(page.getByLabel("Наименование плательщика", { exact: true })).toHaveValue("ООО «Астра»");
    await expect(page.getByLabel("ИНН", { exact: true })).toHaveValue("4497224170");
    await expect(page.getByText("БИК и наименование банка", { exact: true })).toBeVisible();
    await expect(page.getByText("22 %", { exact: true })).toBeVisible();
    await expect(page.getByLabel("НДС", { exact: true })).toHaveCount(0);
});

test("переходы между формами через меню Storybook сохраняют работу LightBox", async ({ page }) => {
    await page.goto("/?path=/story/payment-order-creation--empty-form");
    const preview = page.frameLocator("#storybook-preview-iframe");
    const dialog = preview.getByRole("dialog");
    await expect(dialog.getByLabel("Получатель", { exact: true })).toHaveValue("");

    await page.getByRole("link", { name: "Заполненная форма", exact: true }).click();
    await expect(dialog.getByLabel("НДС", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Дополнительные реквизиты", exact: true }).click();
    await expect(dialog.getByLabel("Наименование плательщика")).toHaveValue("ООО «Астра»");
    const close = dialog.getByRole("button", { name: "Закрыть", exact: true });
    await close.press("Tab");
    await expect(dialog.locator(":focus")).toHaveCount(1);
    await expect(close).not.toBeFocused();
    await page.getByRole("link", { name: "Новая форма", exact: true }).click();
    await expect(dialog.getByLabel("Получатель", { exact: true })).toHaveValue("");
});

test("мобильное поле показывает учебный код и сохраняет подсказку при ошибке", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/iframe.html?id=payment-order-signing--mobile-code");
    const sheet = page.getByRole("dialog", { name: "Введите СМС-код" });
    const input = sheet.getByRole("textbox", { name: "СМС-код" });
    await expect(sheet.getByText("Учебный СМС-код — 12345.", { exact: true })).toBeVisible();
    await expect(input).toHaveAccessibleDescription("Учебный СМС-код — 12345.");
    await input.fill("00000");
    await sheet.getByRole("button", { name: "Подтвердить код" }).click();
    await expect(input).toHaveAccessibleDescription(/Введён неверный СМС-код.*Учебный СМС-код — 12345/);
});

test("мобильный пример включает XS и возвращает ширину десктопа при переходе через меню", async ({ page }) => {
    await page.goto("/?path=/story/payment-order-delivery--sent");
    const preview = page.frameLocator("#storybook-preview-iframe");
    const viewportWidth = () => preview.locator("html").evaluate(() => window.innerWidth);
    await expect(preview.getByRole("heading", { name: "Платёж отправлен" })).toBeVisible();
    const desktopWidth = await viewportWidth();
    expect(desktopWidth).toBeGreaterThan(575);

    await page.getByRole("link", { name: "Мобильный · Доставлен", exact: true }).click();
    await expect(preview.getByRole("heading", { name: "Доставлен", exact: true })).toBeVisible();
    await expect.poll(viewportWidth).toBe(575);
    const close = preview.getByRole("button", { name: "Закрыть", exact: true });
    await expect(close).toBeInViewport();
    expect((await close.boundingBox())!.width).toBeGreaterThan(500);

    await page.getByRole("link", { name: "Отправлен", exact: true }).click();
    await expect(preview.getByRole("heading", { name: "Платёж отправлен" })).toBeVisible();
    await expect.poll(viewportWidth).toBe(desktopWidth);
});

test("паттерн формы документа открывает раскрытые реквизиты C.03 в LightBox", async ({ page }) => {
    await page.goto("/iframe.html?id=document-form--default");
    const dialog = page.getByRole("dialog", { name: "Новый рублёвый платёж" });
    await expect(dialog.getByRole("heading", { name: "Новый рублёвый платёж" })).toBeVisible();
    await expect(dialog.getByLabel("Наименование плательщика")).toHaveValue("ООО «Астра»");
    await dialog.getByRole("button", { name: "Закрыть", exact: true }).click();
    await expect(dialog).toHaveCount(0);
    await page.getByRole("button", { name: "Новый платёж" }).click();
    await expect(dialog.getByRole("button", { name: "Создать", exact: true })).toBeVisible();
});

test("из просмотра документа можно открыть историю и вернуться в тот же LightBox", async ({ page }) => {
    await page.goto("/iframe.html?id=document-review--default");
    const document = page.getByRole("dialog", { name: "Платёж создан", exact: true });
    await expect(document.getByRole("heading", { name: "Платёжное поручение" })).toBeVisible();
    await document.getByRole("button", { name: "Ещё действия" }).click();
    await page.getByText("Изменения в документе", { exact: true }).click();
    const history = document.getByRole("dialog", { name: "Изменения в документе" });
    await expect(history.getByRole("heading", { name: "Изменения в документе" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(history).toHaveCount(0);
    await expect(document.getByRole("button", { name: "Подписать СМС-кодом" })).toBeVisible();
});

test("проверка подписи из прямой ссылки на XS закрывается в подписанный документ", async ({ page }) => {
    await page.setViewportSize({ width: 575, height: 768 });
    await page.goto("/iframe.html?id=payment-order-signing--signature-check");
    const check = page.getByRole("dialog", { name: "Проверка подписи документа" });
    await expect(check.getByText("Подпись верна", { exact: true })).toBeVisible();
    await check.getByRole("button", { name: "Закрыть" }).click();
    await expect(check).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Платёж подписан" })).toBeVisible();
});

test("панель подписания и документ находятся в одном LightBox при повторном запросе кода", async ({ page }) => {
    await page.goto("/iframe.html?id=signing-panel--default");
    const document = page.getByRole("dialog", { name: "Платёж создан", exact: true });
    await expect(document.getByRole("heading", { name: "Платёжное поручение" })).toBeVisible();
    await expect(document.getByRole("alert")).toContainText("Срок действия");
    await document.getByRole("button", { name: "Запросить новый СМС-код" }).click();
    await expect(document.getByRole("textbox", { name: "СМС-код", exact: true })).toBeEditable();
});
