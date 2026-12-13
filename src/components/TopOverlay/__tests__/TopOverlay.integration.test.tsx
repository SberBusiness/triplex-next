import React from "react";
import { render, cleanup } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";
import FocusTrap from "focus-trap-react";
import { TopOverlay } from "../TopOverlay";

const focusTrapMock = vi.fn<(props: FocusTrap.Props) => void>();

// Мокается только focus-trap-react: Overlay и OverlayBase здесь настоящие — тест проверяет их связку.
vi.mock("focus-trap-react", () => {
    const FocusTrapMock = (props: FocusTrap.Props) => {
        focusTrapMock(props);
        return <div data-testid="focus-trap">{props.children}</div>;
    };
    return { default: FocusTrapMock, FocusTrap: FocusTrapMock };
});

/** Последние свойства, с которыми был отрисован FocusTrap. */
const getLastFocusTrapProps = () => focusTrapMock.mock.calls[focusTrapMock.mock.calls.length - 1][0];

/** Обёртка отрисована на 40px выше верхней границы экрана — позиционированию есть что корректировать. */
const mockWrapperAboveViewport = () => {
    vi.spyOn(window, "getComputedStyle").mockReturnValue({
        getPropertyValue: () => "0px",
    } as unknown as CSSStyleDeclaration);
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({ top: -40 } as DOMRect);
};

afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    focusTrapMock.mockClear();
});

describe("TopOverlay + Overlay", () => {
    it("activates the focus trap and reports onOpen when mounted already opened", () => {
        mockWrapperAboveViewport();
        const handleOpen = vi.fn();

        const { container } = render(
            <TopOverlay opened onOpen={handleOpen}>
                <button type="button">Закрыть</button>
            </TopOverlay>,
        );

        // OverlayBase вызывает onOpen на маунте, TopOverlay в ответ включает ловушку фокуса.
        expect(handleOpen).toHaveBeenCalledTimes(1);
        expect(getLastFocusTrapProps().active).toBe(true);

        // Позицию на маунте не трогаем — её задают стили, измерять в этот момент нечего.
        const wrapper = container.querySelector(".topOverlayWrapper") as HTMLElement;
        expect(wrapper.style.getPropertyValue("--triplex-next-runtime-TopOverlay-Top")).toBe("");
    });

    it("corrects the position as soon as opening starts, before the transition ends", () => {
        mockWrapperAboveViewport();
        const handleOpen = vi.fn();
        const renderTopOverlay = (opened: boolean) => (
            <TopOverlay opened={opened} onOpen={handleOpen}>
                <button type="button">Закрыть</button>
            </TopOverlay>
        );

        const { container, rerender } = render(renderTopOverlay(false));
        rerender(renderTopOverlay(true));

        // transitionend не отправлялся, поэтому позицию мог рассчитать только onOpening.
        expect(handleOpen).not.toHaveBeenCalled();
        const wrapper = container.querySelector(".topOverlayWrapper") as HTMLElement;
        expect(wrapper.style.getPropertyValue("--triplex-next-runtime-TopOverlay-Top")).toBe("40px");
    });

    it("does not start the open cycle when mounted closed", () => {
        const handleOpen = vi.fn();

        const { container } = render(
            <TopOverlay opened={false} onOpen={handleOpen}>
                <button type="button">Закрыть</button>
            </TopOverlay>,
        );

        expect(handleOpen).not.toHaveBeenCalled();
        expect(getLastFocusTrapProps().active).toBe(false);
        const wrapper = container.querySelector(".topOverlayWrapper") as HTMLElement;
        expect(wrapper.style.getPropertyValue("--triplex-next-runtime-TopOverlay-Top")).toBe("");
    });
});
