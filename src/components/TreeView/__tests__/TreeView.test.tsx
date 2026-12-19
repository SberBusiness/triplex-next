import React from "react";
import { act, createEvent, fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { EVENT_KEY_CODES } from "@sberbusiness/triplex-next/utils/keyboard";
import { ITreeViewProps, TreeView } from "../TreeView";
import { ITreeViewNodeProvideProps } from "../components/TreeViewNode";

/** Render-функция ноды, выставляющая provide-props в data-атрибуты для проверок. */
const renderNodeContent =
    (label: string) =>
    ({ activeNode, hasChildNodes, isLastNode, openedNode }: ITreeViewNodeProvideProps) => (
        <span
            data-testid={`content-${label}`}
            data-active={String(activeNode)}
            data-has-child-nodes={String(hasChildNodes)}
            data-last={String(isLastNode)}
            data-opened={String(openedNode)}
        >
            {label}
        </span>
    );

const renderFlatTree = (props?: Omit<ITreeViewProps, "children">) =>
    render(
        <TreeView aria-label="Tree" {...props}>
            <TreeView.Node id="a">{renderNodeContent("a")}</TreeView.Node>
            <TreeView.Node id="b">{renderNodeContent("b")}</TreeView.Node>
            <TreeView.Node id="c">{renderNodeContent("c")}</TreeView.Node>
        </TreeView>,
    );

/** Отправляет keydown в window (слушатель навигации висит именно на нем) и возвращает событие. */
const fireWindowKeyDown = (keyCode: number) => {
    const event = createEvent.keyDown(window, { keyCode });

    fireEvent(window, event);

    return event;
};

const getActiveLabel = () =>
    ["a", "b", "c"].find((label) => screen.getByTestId(`content-${label}`).dataset.active === "true");

describe("TreeView", () => {
    describe("Разметка", () => {
        it("Рендерит ul с role=tree", () => {
            renderFlatTree();

            const tree = screen.getByRole("tree");

            expect(tree.tagName).toBe("UL");
        });

        it("Отдает в ref корневой ul", () => {
            const ref = React.createRef<HTMLUListElement>();

            render(
                <TreeView aria-label="Tree" ref={ref}>
                    <TreeView.Node id="a">{renderNodeContent("a")}</TreeView.Node>
                </TreeView>,
            );

            // Инвариант: ref отдает корневой DOM-узел дерева, а не инстанс внутренней реализации.
            expect(ref.current).toBe(screen.getByRole("tree"));
            expect(ref.current?.tagName).toBe("UL");
        });

        it("Не дает переопределить role на корневом ul", () => {
            render(
                <TreeView aria-label="Tree" role="presentation">
                    <TreeView.Node id="a">{renderNodeContent("a")}</TreeView.Node>
                </TreeView>,
            );

            expect(screen.getByRole("tree")).toBeInTheDocument();
        });

        it("Мерджит className с собственным классом", () => {
            renderFlatTree({ className: "custom-class" });

            expect(screen.getByRole("tree")).toHaveClass("treeView", "custom-class");
        });

        it("Пробрасывает остальные атрибуты на корневой ul", () => {
            renderFlatTree({ id: "tree-id" });

            expect(screen.getByRole("tree")).toHaveAttribute("id", "tree-id");
            expect(screen.getByRole("tree")).toHaveAttribute("aria-label", "Tree");
        });

        it("Рендерит дочерние ноды как treeitem", () => {
            renderFlatTree();

            expect(screen.getAllByRole("treeitem")).toHaveLength(3);
        });
    });

    describe("Обновление контекста", () => {
        it("Не вызывает render-функцию ноды при повторном рендере с прежними children", () => {
            const renderContent = vi.fn(renderNodeContent("a"));
            const node = <TreeView.Node id="a">{renderContent}</TreeView.Node>;
            const { rerender } = render(<TreeView>{node}</TreeView>);
            renderContent.mockClear();

            rerender(<TreeView>{node}</TreeView>);
            rerender(<TreeView aria-label="Tree">{node}</TreeView>);

            expect(screen.getByRole("tree")).toHaveAttribute("aria-label", "Tree");
            expect(renderContent).not.toHaveBeenCalled();

            fireEvent.focus(screen.getByRole("treeitem"));

            expect(screen.getByTestId("content-a")).toHaveAttribute("data-active", "true");
        });

        it("Обновляет hasChildNodes при раскрытии и сворачивании ветки с удалением потомка", () => {
            render(
                <TreeView>
                    <TreeView.Node id="branch">
                        {({ hasChildNodes, openedNode, setOpenedNode }) => (
                            <>
                                <button type="button" onClick={() => setOpenedNode(!openedNode)}>
                                    {hasChildNodes ? "Свернуть" : "Раскрыть"}
                                </button>
                                {openedNode && (
                                    <TreeView.Group>
                                        <TreeView.Node id="leaf">{renderNodeContent("leaf")}</TreeView.Node>
                                    </TreeView.Group>
                                )}
                            </>
                        )}
                    </TreeView.Node>
                </TreeView>,
            );

            fireEvent.click(screen.getByRole("button", { name: "Раскрыть" }));
            expect(screen.getByTestId("content-leaf")).toHaveAttribute("data-last", "true");

            fireEvent.click(screen.getByRole("button", { name: "Свернуть" }));
            expect(screen.queryByRole("group")).not.toBeInTheDocument();
            expect(screen.getByRole("button", { name: "Раскрыть" })).toBeInTheDocument();
        });
    });

    describe("Управление tabIndex", () => {
        it("Первая нода получает tabIndex=0, остальные -1", () => {
            renderFlatTree();

            const [first, second, third] = screen.getAllByRole("treeitem");

            expect(first).toHaveAttribute("tabindex", "0");
            expect(second).toHaveAttribute("tabindex", "-1");
            expect(third).toHaveAttribute("tabindex", "-1");
        });

        it("Сохраняет фокус и обновляет порядок обхода при переносе последней ноды в начало и ее удалении", () => {
            const [a, b, c] = ["a", "b", "c"].map((id) => (
                <TreeView.Node id={id} key={id}>
                    {renderNodeContent(id)}
                </TreeView.Node>
            ));
            const { rerender } = render(<TreeView>{[a, b, c]}</TreeView>);
            const [focusedItem] = screen.getAllByRole("treeitem");
            act(() => focusedItem.focus());
            expect(screen.getByTestId("content-b")).toHaveAttribute("data-last", "false");

            // Позиция задается при регистрации, поэтому снимаем c и вставляем ее перед a.
            rerender(<TreeView>{[a, b]}</TreeView>);
            expect(screen.getByTestId("content-b")).toHaveAttribute("data-last", "true");

            const moved = (
                <TreeView.Node id="c" key="c" nextNodeId="a">
                    {renderNodeContent("c")}
                </TreeView.Node>
            );
            rerender(<TreeView>{[moved, a, b]}</TreeView>);

            expect(screen.getAllByRole("treeitem").map((item) => item.tabIndex)).toEqual([0, -1, -1]);
            expect(screen.getByTestId("content-b")).toHaveAttribute("data-last", "true");
            fireWindowKeyDown(EVENT_KEY_CODES.ARROW_UP);
            expect(getActiveLabel()).toBe("c");
            expect(focusedItem).toHaveFocus();

            fireWindowKeyDown(EVENT_KEY_CODES.ARROW_DOWN);
            rerender(<TreeView>{[a, b]}</TreeView>);

            expect(screen.getAllByRole("treeitem").map((item) => item.tabIndex)).toEqual([0, -1]);
            fireWindowKeyDown(EVENT_KEY_CODES.ARROW_UP);
            expect(screen.getByTestId("content-b")).toHaveAttribute("data-active", "true");
            expect(focusedItem).toHaveFocus();
        });
    });

    describe("Активная нода", () => {
        it("Фокус на ноде делает ее активной", () => {
            renderFlatTree();

            fireEvent.focus(screen.getAllByRole("treeitem")[1]);

            expect(getActiveLabel()).toBe("b");
        });

        it("Blur снимает активность с ноды", () => {
            renderFlatTree();

            const [, second] = screen.getAllByRole("treeitem");

            fireEvent.focus(second);
            fireEvent.blur(second);

            expect(getActiveLabel()).toBeUndefined();
        });

        it("Blur снимает активность, уведенную стрелками на другую ноду", () => {
            renderFlatTree();

            const [first] = screen.getAllByRole("treeitem");

            // Фокус остается на первой ноде, а активность стрелкой уходит на вторую.
            fireEvent.focus(first);
            fireWindowKeyDown(EVENT_KEY_CODES.ARROW_DOWN);

            expect(getActiveLabel()).toBe("b");

            fireEvent.blur(first);

            expect(getActiveLabel()).toBeUndefined();
        });
    });

    describe("Навигация с клавиатуры", () => {
        it("ArrowDown переносит активность на следующую ноду и отменяет скролл страницы", () => {
            renderFlatTree();

            fireEvent.focus(screen.getAllByRole("treeitem")[0]);

            const event = fireWindowKeyDown(EVENT_KEY_CODES.ARROW_DOWN);

            expect(getActiveLabel()).toBe("b");
            expect(event.defaultPrevented).toBe(true);
        });

        it("ArrowUp переносит активность на предыдущую ноду и отменяет скролл страницы", () => {
            renderFlatTree();

            fireEvent.focus(screen.getAllByRole("treeitem")[2]);

            const event = fireWindowKeyDown(EVENT_KEY_CODES.ARROW_UP);

            expect(getActiveLabel()).toBe("b");
            expect(event.defaultPrevented).toBe(true);
        });

        it("ArrowDown на последней ноде переносит активность на первую", () => {
            renderFlatTree();

            fireEvent.focus(screen.getAllByRole("treeitem")[2]);
            fireWindowKeyDown(EVENT_KEY_CODES.ARROW_DOWN);

            expect(getActiveLabel()).toBe("a");
        });

        it("Спускается в раскрытую ветку", () => {
            render(
                <TreeView aria-label="Tree">
                    <TreeView.Node id="branch" opened>
                        {(props) => (
                            <>
                                {renderNodeContent("branch")(props)}
                                <TreeView.Group>
                                    <TreeView.Node id="leaf">{renderNodeContent("leaf")}</TreeView.Node>
                                </TreeView.Group>
                            </>
                        )}
                    </TreeView.Node>
                </TreeView>,
            );

            fireEvent.focus(screen.getAllByRole("treeitem")[0]);
            fireWindowKeyDown(EVENT_KEY_CODES.ARROW_DOWN);

            expect(screen.getByTestId("content-leaf")).toHaveAttribute("data-active", "true");
            expect(screen.getByTestId("content-branch")).toHaveAttribute("data-active", "false");
        });

        it("Не реагирует на стрелки, когда активной ноды нет", () => {
            renderFlatTree();

            const event = fireWindowKeyDown(EVENT_KEY_CODES.ARROW_DOWN);

            expect(getActiveLabel()).toBeUndefined();
            expect(event.defaultPrevented).toBe(false);
        });

        it("Не подписывается на keydown, пока в дереве нет активной ноды", () => {
            const addEventListener = vi.spyOn(window, "addEventListener");

            renderFlatTree();

            expect(addEventListener).not.toHaveBeenCalledWith("keydown", expect.any(Function));

            fireEvent.focus(screen.getAllByRole("treeitem")[0]);

            expect(addEventListener).toHaveBeenCalledWith("keydown", expect.any(Function));

            addEventListener.mockRestore();
        });

        it("После ухода фокуса из дерева стрелки снова достаются странице", () => {
            renderFlatTree();

            const [first] = screen.getAllByRole("treeitem");

            fireEvent.focus(first);
            fireEvent.blur(first);

            const event = fireWindowKeyDown(EVENT_KEY_CODES.ARROW_DOWN);

            expect(getActiveLabel()).toBeUndefined();
            expect(event.defaultPrevented).toBe(false);
        });

        it("Не реагирует на другие клавиши", () => {
            renderFlatTree();

            fireEvent.focus(screen.getAllByRole("treeitem")[0]);

            const event = fireWindowKeyDown(EVENT_KEY_CODES.ENTER);

            expect(getActiveLabel()).toBe("a");
            expect(event.defaultPrevented).toBe(false);
        });

        it("Снимает слушатель при удалении ветки с активной дочерней нодой", () => {
            const sibling = <TreeView.Node id="b">{renderNodeContent("b")}</TreeView.Node>;
            const tree = (showBranch: boolean) => (
                <TreeView>
                    {showBranch && (
                        <TreeView.Node id="a" opened>
                            {() => (
                                <TreeView.Group>
                                    <TreeView.Node id="leaf">{renderNodeContent("leaf")}</TreeView.Node>
                                </TreeView.Group>
                            )}
                        </TreeView.Node>
                    )}
                    {sibling}
                </TreeView>
            );
            const { rerender } = render(tree(true));
            fireEvent.focus(screen.getAllByRole("treeitem")[1]);
            expect(screen.getByTestId("content-leaf")).toHaveAttribute("data-active", "true");

            const removeEventListener = vi.spyOn(window, "removeEventListener");
            try {
                rerender(tree(false));

                expect(removeEventListener).toHaveBeenCalledWith("keydown", expect.any(Function));
                expect(screen.getByRole("treeitem")).toHaveAttribute("tabindex", "0");
                expect(fireWindowKeyDown(EVENT_KEY_CODES.ARROW_DOWN).defaultPrevented).toBe(false);
            } finally {
                removeEventListener.mockRestore();
            }
        });

        it("Снимает слушатель keydown при размонтировании", () => {
            const removeEventListener = vi.spyOn(window, "removeEventListener");
            const { unmount } = renderFlatTree();

            unmount();

            expect(removeEventListener).toHaveBeenCalledWith("keydown", expect.any(Function));

            removeEventListener.mockRestore();
        });
    });
});
