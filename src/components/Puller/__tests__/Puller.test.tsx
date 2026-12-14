import React from "react";
import { act, render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import { describe, it, expect, onTestFinished, vi } from "vitest";
import { Puller, IPullerProps } from "../Puller";
import { PullerBody } from "../PullerBody";
import { PullerFooter } from "../PullerFooter";
import { PullerHeader } from "../PullerHeader";
import { PullerList } from "../PullerList";
import { PullerListItem } from "../PullerListItem";
import { PullerLoader } from "../PullerLoader";
import { getPullerBackdrop, getPullerElement, mockVisibleLayout } from "../../../../test-utils/puller";

const renderPuller = ({
    opened = true,
    ...restProps
}: Partial<IPullerProps> & React.RefAttributes<HTMLDivElement> = {}) => {
    const renderTree = (nextOpened: boolean) => (
        <Puller opened={nextOpened} setOpened={() => {}} {...restProps}>
            <span>Puller content</span>
        </Puller>
    );
    const result = render(renderTree(opened));

    return {
        ...result,
        open: () => result.rerender(renderTree(true)),
        close: () => result.rerender(renderTree(false)),
    };
};

const getWrapper = () => getPullerElement(".pullerWrapper");

const getContent = () => getPullerElement(".puller");

/**
 * Включает фейковые таймеры до конца теста. focus-trap переносит фокус по таймеру:
 * тест прогоняет таймеры, чтобы проверять фокус уже после возможного переноса.
 */
const enableFakeTimers = () => {
    vi.useFakeTimers();
    onTestFinished(() => {
        vi.useRealTimers();
    });
};

/** Рендерит шторку с полем autoFocus, которое монтируется заново при каждом открытии. */
const renderPullerWithAutoFocusInput = () => {
    const renderTree = (opened: boolean) => (
        <Puller opened={opened} setOpened={() => {}}>
            {opened && <input aria-label="Search" autoFocus />}
        </Puller>
    );
    const { rerender } = render(renderTree(true));

    return {
        open: () => rerender(renderTree(true)),
        close: () => rerender(renderTree(false)),
    };
};

const getSearchInput = () => screen.getByRole<HTMLInputElement>("textbox", { name: "Search" });

const getInsideButton = () => screen.getByRole("button", { name: "Inside" });

/** Добавляет кнопку в document.body до конца теста. */
const appendButton = () => {
    const button = document.body.appendChild(document.createElement("button"));
    onTestFinished(() => button.remove());

    return button;
};

describe("Puller", () => {
    it("renders children when opened", () => {
        renderPuller();

        expect(screen.getByText("Puller content")).toBeInTheDocument();
    });

    it("renders nothing when closed", () => {
        renderPuller({ opened: false });

        expect(screen.queryByText("Puller content")).toBeNull();
    });

    it("renders into document.body outside the parent container", () => {
        const { container } = renderPuller();

        expect(container).toBeEmptyDOMElement();
        expect(getWrapper().parentElement).toBe(document.body);
    });

    it("renders into renderContainer instead of document.body", () => {
        const renderContainer = document.createElement("div");

        renderPuller({ renderContainer });

        expect(renderContainer.querySelector(".pullerWrapper")).not.toBeNull();
        expect(document.querySelector(".pullerWrapper")).toBeNull();
    });

    it("marks the content element as a modal dialog by default", () => {
        renderPuller({ "aria-label": "Puller" });

        expect(screen.getByRole("dialog", { name: "Puller" })).toBe(getContent());
        expect(getContent()).toHaveAttribute("aria-modal", "true");
    });

    it("lets the consumer override role and aria-modal of the content element", () => {
        renderPuller({ role: "region", "aria-modal": false });

        expect(getContent()).toHaveAttribute("role", "region");
        expect(getContent()).toHaveAttribute("aria-modal", "false");
    });

    it("forwards ref and html attributes to the content element", () => {
        const ref = React.createRef<HTMLDivElement>();

        renderPuller({ ref, id: "puller" });

        expect(ref.current).toHaveClass("puller");
        expect(ref.current).toHaveAttribute("id", "puller");
    });

    it("applies className to the wrapper, not to the content element", () => {
        const ref = React.createRef<HTMLDivElement>();

        renderPuller({ ref, className: "custom-class" });

        expect(getWrapper()).toHaveClass("custom-class");
        expect(ref.current).not.toHaveClass("custom-class");
    });

    it("locks the page scroll while opened", () => {
        const { close } = renderPuller();

        expect(document.body).toHaveClass("pullerScrollLock");

        close();

        expect(document.body).not.toHaveClass("pullerScrollLock");
    });

    it("keeps the page scroll locked when a closed Puller mounts while another one is opened", () => {
        renderPuller();
        renderPuller({ opened: false });

        expect(document.body).toHaveClass("pullerScrollLock");
    });

    it("keeps the page scroll locked until the last opened Puller closes", () => {
        const first = renderPuller();
        const second = renderPuller();

        first.close();

        expect(document.body).toHaveClass("pullerScrollLock");

        second.unmount();

        expect(document.body).not.toHaveClass("pullerScrollLock");
    });

    it.each(["mouseDown", "touchStart"] as const)("closes on backdrop %s", (eventName) => {
        const setOpened = vi.fn();

        renderPuller({ setOpened });

        fireEvent[eventName](getPullerBackdrop());

        expect(setOpened).toHaveBeenCalledWith(false);
    });

    // После тапа mousedown приходит, когда шторка уже закрывается, а фокус возвращён на прежний элемент.
    it.each([false, true])("prevents the default action of backdrop mouseDown (closing: %s)", (closing) => {
        const { close } = renderPuller();

        if (closing) {
            close();
        }

        // fireEvent возвращает false, если обработчик вызвал preventDefault: браузер не переносит фокус.
        expect(fireEvent.mouseDown(getPullerBackdrop())).toBe(false);
    });

    it("hides the backdrop from assistive technologies", () => {
        renderPuller();

        expect(getPullerBackdrop()).toHaveAttribute("aria-hidden", "true");
    });

    it("does not call setOpened on backdrop interaction while closing", () => {
        const setOpened = vi.fn();
        const { close } = renderPuller({ setOpened });

        close();
        fireEvent.mouseDown(getPullerBackdrop());

        expect(setOpened).not.toHaveBeenCalled();
    });

    it("keeps the content mounted when closing starts", () => {
        const { close } = renderPuller();
        const content = screen.getByText("Puller content");

        close();

        expect(screen.getByText("Puller content")).toBe(content);
    });

    it("marks the content as opening on the next tick until the opening transition on the backdrop ends", async () => {
        const ref = React.createRef<HTMLDivElement>();
        const { open } = renderPuller({ ref, opened: false });

        open();

        expect(ref.current).not.toHaveClass("opening");
        expect(ref.current).not.toHaveClass("opened");

        await waitFor(() => expect(ref.current).toHaveClass("opening", "opened"));

        fireEvent.transitionEnd(getPullerBackdrop());

        await waitFor(() => expect(ref.current).not.toHaveClass("opening"));
        expect(ref.current).toHaveClass("opened");
    });

    it("removes the content only after its own closing transition on the backdrop ends", () => {
        const { close } = renderPuller();

        close();
        fireEvent.transitionEnd(screen.getByText("Puller content"));

        expect(screen.getByText("Puller content")).toBeInTheDocument();

        fireEvent.transitionEnd(getPullerBackdrop());

        expect(screen.queryByText("Puller content")).toBeNull();
    });

    it("does not call a callback ref again on re-render", () => {
        const ref = vi.fn();
        const { rerender } = render(
            <Puller opened setOpened={() => {}} ref={ref}>
                Content
            </Puller>,
        );
        const callsAfterMount = ref.mock.calls.length;

        rerender(
            <Puller opened setOpened={() => {}} ref={ref}>
                Other content
            </Puller>,
        );

        expect(ref).toHaveBeenCalledTimes(callsAfterMount);
    });
});

describe("Puller focusTrapProps", () => {
    it("does not make the content focusable when the trap is disabled", () => {
        renderPuller({ focusTrapProps: { active: false } });

        expect(getContent()).not.toHaveAttribute("tabindex");
    });

    it("does not move focus into the puller when the trap is disabled", async () => {
        enableFakeTimers();

        const ref = React.createRef<HTMLDivElement>();

        renderPuller({ ref, focusTrapProps: { active: false } });
        await act(() => vi.runAllTimersAsync());

        expect(ref.current).not.toHaveFocus();
    });

    it("moves focus to the content element on open, not to the first tabbable node", async () => {
        mockVisibleLayout();
        const ref = React.createRef<HTMLDivElement>();

        render(
            <Puller ref={ref} opened setOpened={() => {}}>
                <button type="button">Inside</button>
            </Puller>,
        );

        await waitFor(() => expect(ref.current).toHaveFocus());
        expect(getInsideButton()).not.toHaveFocus();
    });

    it("keeps focus on an element that is already focused inside the puller", async () => {
        enableFakeTimers();
        mockVisibleLayout();

        render(
            <Puller opened setOpened={() => {}}>
                <button type="button">Before</button>
                <input aria-label="Search" autoFocus />
            </Puller>,
        );

        await act(() => vi.runAllTimersAsync());

        expect(getSearchInput()).toHaveFocus();
    });

    it("keeps focus on an already focused element inside a puller rendered into an iframe", async () => {
        enableFakeTimers();
        const iframe = document.body.appendChild(document.createElement("iframe"));
        onTestFinished(() => iframe.remove());
        // У iframe, вставленного в документ, contentWindow всегда есть.
        const iframeWindow = iframe.contentWindow as Window & typeof globalThis;
        const iframeDocument = iframeWindow.document;
        // Мок в окне iframe: без него ловушка сочла бы контейнер невидимым и не перенесла бы на него фокус,
        // и тест прошёл бы, даже если шторка ищет activeElement во внешнем document.
        mockVisibleLayout(iframeWindow);

        render(
            <Puller
                opened
                setOpened={() => {}}
                renderContainer={iframeDocument.body}
                focusTrapProps={{ focusTrapOptions: { document: iframeDocument } }}
            >
                <input aria-label="Search" autoFocus />
            </Puller>,
        );

        await act(() => vi.runAllTimersAsync());

        expect(within(iframeDocument.body).getByRole("textbox", { name: "Search" })).toHaveFocus();
    });

    it.each([
        { scenario: "function", initialFocus: () => document.getElementById("puller-search") ?? undefined },
        { scenario: "selector", initialFocus: "#puller-search" },
    ])(
        "focuses the element from a custom initialFocus $scenario without selecting its text",
        async ({ initialFocus }) => {
            mockVisibleLayout();

            render(
                <Puller opened setOpened={() => {}} focusTrapProps={{ focusTrapOptions: { initialFocus } }}>
                    <button type="button">Before</button>
                    <input id="puller-search" aria-label="Search" defaultValue="Moscow" />
                </Puller>,
            );

            const input = getSearchInput();
            await waitFor(() => expect(input).toHaveFocus());
            expect(input.selectionStart).toBe(input.selectionEnd);
        },
    );

    it.each([
        { scenario: "with preventScroll: undefined", preventScroll: undefined, expected: true },
        { scenario: "with preventScroll: false", preventScroll: false, expected: false },
    ])("passes preventScroll to the custom initialFocus element $scenario", async ({ preventScroll, expected }) => {
        mockVisibleLayout();
        const focusSpy = vi.spyOn(HTMLElement.prototype, "focus");
        onTestFinished(() => focusSpy.mockRestore());

        render(
            <Puller
                opened
                setOpened={() => {}}
                focusTrapProps={{ focusTrapOptions: { initialFocus: "#puller-search", preventScroll } }}
            >
                <input id="puller-search" aria-label="Search" />
            </Puller>,
        );

        const input = getSearchInput();
        await waitFor(() => expect(input).toHaveFocus());
        const inputFocusCalls = focusSpy.mock.calls.filter((_, index) => focusSpy.mock.contexts[index] === input);
        expect(inputFocusCalls).toEqual([[{ preventScroll: expected }]]);
    });

    it.each([
        { scenario: "undefined", value: undefined },
        // Типы focus-trap не допускают null, но его возвращает `() => ref.current` в JS.
        { scenario: "null", value: null as unknown as undefined },
    ])("focuses the content element when a custom initialFocus returns $scenario", async ({ value }) => {
        mockVisibleLayout();
        const ref = React.createRef<HTMLDivElement>();

        render(
            <Puller
                ref={ref}
                opened
                setOpened={() => {}}
                focusTrapProps={{ focusTrapOptions: { initialFocus: () => value } }}
            >
                <button type="button">Inside</button>
            </Puller>,
        );

        await waitFor(() => expect(ref.current).toHaveFocus());
        expect(getInsideButton()).not.toHaveFocus();
    });

    it("returns focus to the trigger after reopening during closing with a remounted autoFocus field", async () => {
        mockVisibleLayout();
        const trigger = appendButton();

        act(() => trigger.focus());
        const { open, close } = renderPullerWithAutoFocusInput();
        await waitFor(() => expect(getSearchInput()).toHaveFocus());

        close();
        await waitFor(() => expect(trigger).toHaveFocus());

        // Повторное открытие до конца анимации закрытия: ловушка та же, поле монтируется заново.
        open();
        await waitFor(() => expect(getSearchInput()).toHaveFocus());

        close();
        await waitFor(() => expect(trigger).toHaveFocus());
    });

    it("returns focus to the trigger after closing and reopening before the deferred focus return", async () => {
        mockVisibleLayout();
        const trigger = appendButton();

        act(() => trigger.focus());
        const { open, close } = renderPullerWithAutoFocusInput();
        await waitFor(() => expect(getSearchInput()).toHaveFocus());

        // Два коммита подряд: таймер возврата фокуса после первого закрытия ещё не сработал.
        close();
        open();
        await act(() => new Promise((resolve) => setTimeout(resolve)));
        expect(getSearchInput()).toHaveFocus();

        close();
        await waitFor(() => expect(trigger).toHaveFocus());
    });

    it("returns focus to the trigger when an opened puller unmounts", async () => {
        mockVisibleLayout();
        const trigger = appendButton();

        act(() => trigger.focus());
        const { unmount } = renderPuller();
        await waitFor(() => expect(getContent()).toHaveFocus());

        unmount();
        await waitFor(() => expect(trigger).toHaveFocus());
    });

    it("prefers a custom setReturnFocus over the default return target", async () => {
        mockVisibleLayout();
        const trigger = appendButton();
        const customTarget = appendButton();

        act(() => trigger.focus());
        const { close } = renderPuller({ focusTrapProps: { focusTrapOptions: { setReturnFocus: customTarget } } });
        await waitFor(() => expect(getContent()).toHaveFocus());

        close();
        await waitFor(() => expect(customTarget).toHaveFocus());
    });

    it("focuses the content element when there are no tabbable nodes", async () => {
        const ref = React.createRef<HTMLDivElement>();

        // Без tabbable-узлов focus-trap бросает исключение, если не задан fallbackFocus.
        renderPuller({ ref });

        await waitFor(() => expect(ref.current).toHaveFocus());
        expect(ref.current).toHaveAttribute("tabindex", "-1");
    });

    it.each([
        { scenario: "enabled", focusTrapProps: undefined },
        { scenario: "disabled", focusTrapProps: { active: false } },
    ])("closes on Escape when the trap is $scenario", ({ focusTrapProps }) => {
        const setOpened = vi.fn();

        renderPuller({ setOpened, focusTrapProps });
        fireEvent.keyDown(screen.getByText("Puller content"), { key: "Escape" });

        expect(setOpened).toHaveBeenCalledWith(false);
    });

    // Слушатель на window — как у модального окна вокруг шторки. Во время анимации закрытия шторка уже закрыта.
    it.each([false, true])(
        "handles Escape and stops its propagation to window only while open (closing: %s)",
        (closing) => {
            const handleWindowKeyDown = vi.fn();
            window.addEventListener("keydown", handleWindowKeyDown);
            onTestFinished(() => window.removeEventListener("keydown", handleWindowKeyDown));
            const setOpened = vi.fn();

            const { close } = renderPuller({ setOpened });
            if (closing) {
                close();
            }
            fireEvent.keyDown(screen.getByText("Puller content"), { key: "Escape" });

            expect(setOpened).toHaveBeenCalledTimes(closing ? 0 : 1);
            expect(handleWindowKeyDown).toHaveBeenCalledTimes(closing ? 1 : 0);
        },
    );

    it("does not close when a child stops the Escape propagation", () => {
        const setOpened = vi.fn();

        render(
            <Puller opened setOpened={setOpened} focusTrapProps={{ active: false }}>
                <span onKeyDown={(event) => event.stopPropagation()}>Puller content</span>
            </Puller>,
        );
        fireEvent.keyDown(screen.getByText("Puller content"), { key: "Escape" });

        expect(setOpened).not.toHaveBeenCalled();
    });

    it("closes only the inner puller on Escape inside a nested puller", () => {
        const setOuterOpened = vi.fn();
        const setInnerOpened = vi.fn();

        render(
            <Puller opened setOpened={setOuterOpened} focusTrapProps={{ active: false }}>
                <Puller opened setOpened={setInnerOpened} focusTrapProps={{ active: false }}>
                    <span>Inner content</span>
                </Puller>
            </Puller>,
        );
        fireEvent.keyDown(screen.getByText("Inner content"), { key: "Escape" });

        expect(setInnerOpened).toHaveBeenCalledWith(false);
        expect(setOuterOpened).not.toHaveBeenCalled();
    });

    it("keeps the content focusable for the trap when tabIndex is passed as undefined", () => {
        renderPuller({ tabIndex: undefined });

        expect(getContent()).toHaveAttribute("tabindex", "-1");
    });

    it("keeps the consumer tabIndex on the content", () => {
        renderPuller({ tabIndex: 0 });

        expect(getContent()).toHaveAttribute("tabindex", "0");
    });
});

describe("Puller subcomponents", () => {
    it.each([
        { name: "PullerBody", Component: PullerBody, baseClassName: "pullerBody" },
        { name: "PullerFooter", Component: PullerFooter, baseClassName: "pullerFooter" },
        { name: "PullerHeader", Component: PullerHeader, baseClassName: "pullerHeader" },
    ])("$name renders children, forwards ref and merges className", ({ Component, baseClassName }) => {
        const ref = React.createRef<HTMLDivElement>();

        render(
            <Component ref={ref} className="custom-class">
                Content
            </Component>,
        );

        expect(ref.current).toHaveClass(baseClassName, "custom-class");
        expect(ref.current).toHaveTextContent("Content");
    });

    it("PullerHeader renders content and control buttons", () => {
        render(<PullerHeader controlButtons={<button type="button">Close</button>}>Title</PullerHeader>);

        expect(screen.getByText("Title")).toHaveClass("pullerHeaderContent");
        expect(screen.getByRole("button", { name: "Close" }).parentElement).toHaveClass("pullerHeaderControls");
    });

    it("PullerList renders a listbox with items, forwards ref and className", () => {
        const ref = React.createRef<HTMLDivElement>();

        render(
            <PullerList ref={ref} className="custom-class">
                <PullerListItem id="item-1">Option 1</PullerListItem>
            </PullerList>,
        );

        expect(ref.current).toBe(screen.getByRole("listbox"));
        expect(ref.current).toHaveClass("custom-class");
        expect(screen.getAllByRole("option")).toHaveLength(1);
    });

    it("PullerList renders a hidden loader outside the options and marks the listbox busy when loading", () => {
        const { rerender } = render(
            <PullerList loading>
                <PullerListItem id="item-1">Option 1</PullerListItem>
            </PullerList>,
        );

        const listbox = screen.getByRole("listbox");

        expect(listbox).toHaveAttribute("aria-busy", "true");
        expect(screen.getAllByRole("option")).toHaveLength(1);
        expect(listbox.querySelector(".pullerListLoader")).toHaveAttribute("aria-hidden", "true");

        rerender(
            <PullerList>
                <PullerListItem id="item-1">Option 1</PullerListItem>
            </PullerList>,
        );

        expect(listbox).not.toHaveAttribute("aria-busy");
        expect(listbox.querySelector(".pullerListLoader")).toBeNull();
    });

    it("PullerListItem calls onSelect and onClick on click", () => {
        const onSelect = vi.fn();
        const onClick = vi.fn();

        render(
            <PullerListItem id="item-1" onSelect={onSelect} onClick={onClick}>
                Option 1
            </PullerListItem>,
        );

        fireEvent.click(screen.getByRole("option"));

        expect(onSelect).toHaveBeenCalledTimes(1);
        expect(onClick).toHaveBeenCalledWith(expect.objectContaining({ type: "click" }));
        expect(onSelect.mock.invocationCallOrder[0]).toBeLessThan(onClick.mock.invocationCallOrder[0]);
    });

    it("PullerListItem reflects the selected state", () => {
        render(
            <PullerListItem id="item-1" selected>
                Option 1
            </PullerListItem>,
        );

        const item = screen.getByRole("option");

        expect(item).toHaveClass("selected");
        expect(item).toHaveAttribute("aria-selected", "true");
    });

    it("PullerListItem passes id to the option element", () => {
        render(<PullerListItem id="item-1">Option 1</PullerListItem>);

        expect(screen.getByRole("option")).toHaveAttribute("id", "item-1");
    });

    it("PullerListItem sets title only from string children", () => {
        const { rerender } = render(<PullerListItem id="item-1">Option 1</PullerListItem>);

        expect(screen.getByRole("option")).toHaveAttribute("title", "Option 1");

        rerender(
            <PullerListItem id="item-1">
                <span>Option 1</span>
            </PullerListItem>,
        );

        expect(screen.getByRole("option")).not.toHaveAttribute("title");
    });

    it("PullerListItem renders the notification icon only on demand", () => {
        const { container, rerender } = render(<PullerListItem id="item-1">Option 1</PullerListItem>);

        expect(container.querySelector(".notificationIcon")).toBeNull();

        rerender(
            <PullerListItem id="item-1" showNotificationIcon>
                Option 1
            </PullerListItem>,
        );

        expect(container.querySelector(".notificationIcon")).not.toBeNull();
    });

    it("PullerLoader merges className", () => {
        const { container } = render(<PullerLoader className="custom-class" />);

        expect(container.querySelector(".pullerLoader")).toHaveClass("custom-class");
    });
});
