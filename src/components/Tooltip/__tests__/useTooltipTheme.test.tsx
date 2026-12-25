import React from "react";
import { render } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { useTooltipTheme } from "../utils/useTooltipTheme";
import { ThemeProvider } from "../../ThemeProvider/ThemeProvider";
import { getTooltipThemeUsageCounterAttrName } from "../../ThemeProvider/themeScopeClasses";
import { TEST_SCOPE_CLASS_NAME, ThemeContextWrapper } from "../../../../test-utils/theme";

const COUNTER_ATTR = getTooltipThemeUsageCounterAttrName(TEST_SCOPE_CLASS_NAME);

/** Компонент-обёртка, вызывающая тестируемый хук. */
const ThemeConsumer: React.FC<{ open: boolean; container: Element }> = ({ open, container }) => {
    useTooltipTheme(open, container);

    return null;
};

const renderTree = (open: boolean, container: Element, scopeClassName?: string) => (
    <ThemeContextWrapper scopeClassName={scopeClassName}>
        <ThemeConsumer open={open} container={container} />
    </ThemeContextWrapper>
);

const renderHookComponent = (open: boolean, container: Element, scopeClassName?: string) =>
    render(renderTree(open, container, scopeClassName));

describe("useTooltipTheme", () => {
    let container: HTMLElement;

    beforeEach(() => {
        vi.useFakeTimers();
        container = document.createElement("div");
        document.body.appendChild(container);
    });

    afterEach(() => {
        vi.useRealTimers();
        container.remove();
    });

    it("should not touch the container when there is no theme scope class", () => {
        renderHookComponent(true, container, "");

        expect(container.className).toBe("");
        expect(container.hasAttribute(COUNTER_ATTR)).toBe(false);
    });

    it("should add the theme class and start the usage counter when opened", () => {
        renderHookComponent(true, container);

        expect(container).toHaveClass(TEST_SCOPE_CLASS_NAME);
        expect(container.getAttribute(COUNTER_ATTR)).toBe("1");
    });

    it("should not add the theme class while closed", () => {
        renderHookComponent(false, container);

        expect(container).not.toHaveClass(TEST_SCOPE_CLASS_NAME);
        expect(container.hasAttribute(COUNTER_ATTR)).toBe(false);
    });

    it("should preserve a theme class already present on the container after closing and unmounting", () => {
        container.classList.add(TEST_SCOPE_CLASS_NAME);
        const { rerender, unmount } = renderHookComponent(true, container);

        rerender(renderTree(false, container));
        vi.advanceTimersByTime(500);

        expect(container).toHaveClass(TEST_SCOPE_CLASS_NAME);

        rerender(renderTree(true, container));
        unmount();

        expect(container).toHaveClass(TEST_SCOPE_CLASS_NAME);
    });

    it("should preserve the theme on body when a tooltip mounts open inside ThemeProvider", () => {
        const scopeRef = { current: document.body };
        const bodyScopeClassName = "triplex-next-theme-body-test";
        const renderBodyTheme = (open: boolean) => (
            <ThemeProvider scopeRef={scopeRef} scopeClassName={bodyScopeClassName}>
                <ThemeConsumer open={open} container={document.body} />
            </ThemeProvider>
        );
        const { rerender, unmount } = render(renderBodyTheme(true));

        rerender(renderBodyTheme(false));
        vi.advanceTimersByTime(500);

        expect(document.body).toHaveClass(bodyScopeClassName);

        unmount();

        expect(document.body).not.toHaveClass(bodyScopeClassName);
    });

    it("should keep the closing delay when scopeRef changes but still points to the same element", () => {
        const scopeElement = document.createElement("div");
        const renderWithNewScopeRef = (open: boolean) => (
            <ThemeProvider scopeRef={{ current: scopeElement }} scopeClassName={TEST_SCOPE_CLASS_NAME}>
                <ThemeConsumer open={open} container={container} />
            </ThemeProvider>
        );
        const { rerender } = render(renderWithNewScopeRef(true));

        rerender(renderWithNewScopeRef(false));

        expect(container).toHaveClass(TEST_SCOPE_CLASS_NAME);

        vi.advanceTimersByTime(500);

        expect(container).not.toHaveClass(TEST_SCOPE_CLASS_NAME);
    });

    it("should apply a class from a nested theme context on the outer provider's scope element", () => {
        const scopeRef = { current: container };
        const outerScopeClassName = "triplex-next-theme-outer-test";
        const renderNestedTheme = (open: boolean) => (
            <ThemeProvider scopeRef={scopeRef} scopeClassName={outerScopeClassName}>
                {renderTree(open, container)}
            </ThemeProvider>
        );
        const { rerender } = render(renderNestedTheme(true));

        expect(container).toHaveClass(outerScopeClassName, TEST_SCOPE_CLASS_NAME);

        rerender(renderNestedTheme(false));
        vi.advanceTimersByTime(500);

        expect(container).toHaveClass(outerScopeClassName);
        expect(container).not.toHaveClass(TEST_SCOPE_CLASS_NAME);
    });

    it("should remove a temporary class when the provider class differs only in case", () => {
        const scopeRef = { current: container };
        const renderNestedTheme = (open: boolean) => (
            <ThemeProvider scopeRef={scopeRef} scopeClassName="foo">
                {renderTree(open, container, "Foo")}
            </ThemeProvider>
        );
        const { rerender } = render(renderNestedTheme(true));

        expect(container).toHaveClass("Foo", "foo");

        rerender(renderNestedTheme(false));
        vi.advanceTimersByTime(500);

        expect(container).toHaveClass("foo");
        expect(container).not.toHaveClass("Foo");
    });

    it("should clean up tooltip classes that differ only in case independently", () => {
        const upper = renderHookComponent(true, container, "Foo");
        const lower = renderHookComponent(true, container, "foo");

        expect(container).toHaveClass("Foo", "foo");

        upper.rerender(renderTree(false, container, "Foo"));
        vi.advanceTimersByTime(500);

        expect(container).not.toHaveClass("Foo");
        expect(container).toHaveClass("foo");

        lower.rerender(renderTree(false, container, "foo"));
        vi.advanceTimersByTime(500);

        expect(container).not.toHaveClass("foo");
    });

    it("should remove the theme class after the closing animation delay", () => {
        const { rerender } = renderHookComponent(true, container);

        rerender(renderTree(false, container));

        // Класс держится, пока проигрывается анимация закрытия.
        expect(container).toHaveClass(TEST_SCOPE_CLASS_NAME);
        expect(container.hasAttribute(COUNTER_ATTR)).toBe(false);

        vi.advanceTimersByTime(500);

        expect(container).not.toHaveClass(TEST_SCOPE_CLASS_NAME);
    });

    it("should keep the theme class while another tooltip still uses the container", () => {
        const first = renderHookComponent(true, container);
        const second = renderHookComponent(true, container);

        expect(container.getAttribute(COUNTER_ATTR)).toBe("2");

        first.unmount();

        // Второй тултип ещё открыт — класс остаётся сразу же.
        expect(container).toHaveClass(TEST_SCOPE_CLASS_NAME);
        expect(container.getAttribute(COUNTER_ATTR)).toBe("1");

        second.unmount();

        expect(container).not.toHaveClass(TEST_SCOPE_CLASS_NAME);
        expect(container.hasAttribute(COUNTER_ATTR)).toBe(false);
    });

    it("should keep the theme class for an open tooltip after ThemeProvider changes its scope", () => {
        const initialScopeRef = { current: container };
        const nextScopeRef = { current: document.createElement("div") };
        const renderTooltips = (scopeRef: React.RefObject<HTMLElement>, firstOpen: boolean, secondOpen: boolean) => (
            <ThemeProvider scopeRef={scopeRef} scopeClassName={TEST_SCOPE_CLASS_NAME}>
                <ThemeConsumer open={firstOpen} container={container} />
                <ThemeConsumer open={secondOpen} container={container} />
            </ThemeProvider>
        );
        const { rerender } = render(renderTooltips(initialScopeRef, false, false));

        rerender(renderTooltips(initialScopeRef, true, false));
        rerender(renderTooltips(nextScopeRef, true, true));
        rerender(renderTooltips(nextScopeRef, true, false));
        vi.advanceTimersByTime(500);

        expect(container).toHaveClass(TEST_SCOPE_CLASS_NAME);

        rerender(renderTooltips(nextScopeRef, false, false));
        vi.advanceTimersByTime(500);

        expect(container).not.toHaveClass(TEST_SCOPE_CLASS_NAME);
    });

    it("should remove the theme class on unmount of the last open tooltip", () => {
        const { unmount } = renderHookComponent(true, container);

        unmount();

        expect(container).not.toHaveClass(TEST_SCOPE_CLASS_NAME);
        expect(container.hasAttribute(COUNTER_ATTR)).toBe(false);
    });

    it("should keep the theme class when the tooltip is reopened before the delay expires", () => {
        const { rerender } = renderHookComponent(true, container);

        rerender(renderTree(false, container));
        vi.advanceTimersByTime(200);
        rerender(renderTree(true, container));
        vi.advanceTimersByTime(500);

        expect(container).toHaveClass(TEST_SCOPE_CLASS_NAME);
        expect(container.getAttribute(COUNTER_ATTR)).toBe("1");
    });

    it("should keep the theme class when another tooltip claims the container during the delay", () => {
        const first = renderHookComponent(true, container);

        first.rerender(renderTree(false, container));
        vi.advanceTimersByTime(200);

        const second = renderHookComponent(true, container);

        vi.advanceTimersByTime(500);

        expect(container).toHaveClass(TEST_SCOPE_CLASS_NAME);
        expect(container.getAttribute(COUNTER_ATTR)).toBe("1");

        second.unmount();

        expect(container).not.toHaveClass(TEST_SCOPE_CLASS_NAME);
    });

    it("should remove the theme class on unmount during the pending cleanup", () => {
        const { rerender, unmount } = renderHookComponent(true, container);

        rerender(renderTree(false, container));
        unmount();

        expect(container).not.toHaveClass(TEST_SCOPE_CLASS_NAME);
        expect(container.hasAttribute(COUNTER_ATTR)).toBe(false);
    });
});
