import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, onTestFinished, vi } from "vitest";
import { mockMobileWidth } from "./mobileView";

/**
 * Делает элементы «видимыми» для ловушки фокуса шторки Puller: в jsdom нет layout, и без мока
 * она не нашла бы tabbable-элементов. Шпион снимается сам по завершении теста.
 */
export const mockVisibleLayout = (): void => {
    const getClientRectsSpy = vi
        .spyOn(Element.prototype, "getClientRects")
        .mockReturnValue([{}] as unknown as DOMRectList);

    onTestFinished(() => getClientRectsSpy.mockRestore());
};

/** Включает мобильную ширину экрана и видимый для ловушки фокуса layout (см. `mockVisibleLayout`). */
export const mockMobilePuller = (): void => {
    mockMobileWidth();
    mockVisibleLayout();
};

/** Кнопка закрытия в шапке шторки Puller. */
export const getPullerCloseButton = (): HTMLButtonElement => {
    const button = document.querySelector<HTMLButtonElement>(".pullerHeaderControls button");

    if (!button) {
        throw new Error("PullerClose is not rendered");
    }

    return button;
};

/**
 * Завершает анимацию закрытия шторки Puller: её содержимое снимается только по `transitionend` на подложке,
 * а jsdom переходов не проигрывает.
 */
export const finishPullerClosing = (): void => {
    const backdrop = document.querySelector(".pullerBackdrop");

    if (!backdrop) {
        throw new Error("Puller backdrop is not rendered");
    }

    fireEvent.transitionEnd(backdrop);
};

/**
 * Тапает по полю, пока фокус на другом элементе, и закрывает шторку кнопкой. Проверяет, что пока шторка открыта,
 * фокус в ней, а поле активно, и что после закрытия фокус возвращается в поле, а не на прежний элемент.
 * Нужен `mockMobilePuller`.
 */
export const expectPullerReturnsFocusToTappedField = async (field: HTMLElement): Promise<void> => {
    const previouslyFocused = document.body.appendChild(document.createElement("input"));
    onTestFinished(() => previouslyFocused.remove());
    act(() => previouslyFocused.focus());

    // userEvent, а не fireEvent: тап должен поставить фокус в поле, туда ловушка его и вернёт.
    await userEvent.click(field);
    await waitFor(() => expect(screen.getByRole("dialog")).toContainElement(document.activeElement as HTMLElement));
    expect(field.closest(".active")).not.toBeNull();

    fireEvent.click(getPullerCloseButton());
    // Ловушка внутри содержимого шторки возвращает фокус только при размонтировании, после анимации закрытия.
    finishPullerClosing();

    await waitFor(() => expect(field).toHaveFocus());
};
