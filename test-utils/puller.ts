import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, onTestFinished, vi } from "vitest";
import { mockMobileWidth } from "./mobileView";

/**
 * Делает элементы «видимыми» для ловушки фокуса шторки Puller: в jsdom нет layout, и без мока
 * она не нашла бы tabbable-элементов. Шпион снимается сам по завершении теста.
 * У iframe свой `Element.prototype`: для шторки в iframe передай его окно.
 */
export const mockVisibleLayout = (targetWindow: Window & typeof globalThis = window): void => {
    const getClientRectsSpy = vi
        .spyOn(targetWindow.Element.prototype, "getClientRects")
        .mockReturnValue([{}] as unknown as DOMRectList);

    onTestFinished(() => getClientRectsSpy.mockRestore());
};

/** Включает мобильную ширину экрана и видимый для ловушки фокуса layout (см. `mockVisibleLayout`). */
export const mockMobilePuller = (): void => {
    mockMobileWidth();
    mockVisibleLayout();
};

/** Находит элемент шторки по селектору или бросает исключение, если его нет в DOM. */
export const getPullerElement = <T extends HTMLElement = HTMLElement>(selector: string): T => {
    const element = document.querySelector<T>(selector);

    if (!element) {
        throw new Error(`Puller element "${selector}" is not rendered`);
    }

    return element;
};

/** Кнопка закрытия в шапке шторки Puller. */
export const getPullerCloseButton = (): HTMLButtonElement =>
    getPullerElement<HTMLButtonElement>(".pullerHeaderControls button");

/** Подложка шторки Puller. */
export const getPullerBackdrop = (): HTMLElement => getPullerElement(".pullerBackdrop");

/**
 * Завершает анимацию закрытия шторки Puller: её содержимое снимается только по `transitionend` на подложке,
 * а jsdom переходов не проигрывает.
 */
export const finishPullerClosing = (): void => {
    fireEvent.transitionEnd(getPullerBackdrop());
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
    await waitFor(() => expect(document.activeElement?.closest('[role="dialog"]')).toBe(screen.getByRole("dialog")));
    expect(field.closest(".active")).not.toBeNull();

    fireEvent.click(getPullerCloseButton());

    await waitFor(() => expect(field).toHaveFocus());
};
