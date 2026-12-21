import { EVENT_KEY_CODES } from "@sberbusiness/triplex-next/utils/keyboard";
import React from "react";
import { TreeViewAbstractNodeUtils } from "./TreeViewAbstractNodeUtils";
import {
    ITreeViewContext,
    TreeViewContext,
    TTreeViewContextGetNode,
    TTreeViewContextRegisterNode,
    TTreeViewContextRemoveNode,
    TTreeViewContextSetActiveNode,
    TTreeViewContextSetOpenedNode,
} from "./TreeViewContext";
import { TreeViewAbstractNode } from "./TreeViewAbstractNode";
import { TreeViewNode } from "./components/TreeViewNode";
import { TreeViewGroup } from "./components/TreeViewGroup";
import clsx from "clsx";
import styles from "./styles/TreeView.module.less";

/** Свойства TreeView. */
export interface ITreeViewProps extends React.HTMLAttributes<HTMLUListElement> {
    /** Ноды дерева — TreeView.Node (напрямую или через компоненты-обёртки над ним). */
    children: React.ReactNode;
}

/**
 * Внутренние свойства TreeViewBase.
 * Класс не может быть обёрнут forwardRef напрямую, поэтому внешний ref приходит к нему обычным свойством.
 */
interface ITreeViewBaseProps extends ITreeViewProps {
    /** Внешний ref на корневой <ul>, проброшенный обёрткой TreeView. */
    forwardedRef: React.ForwardedRef<HTMLUListElement>;
}

/** Идентификатор первой ноды дерева. */
const rootNodeId = "rootNode";

/**
 * Реализация TreeView. Вынесена в отдельный класс, потому что class-компонент нельзя обернуть forwardRef напрямую:
 * публичный TreeView ниже — обёртка, передающая сюда внешний ref свойством forwardedRef.
 */
class TreeViewBase extends React.Component<ITreeViewBaseProps, ITreeViewContext> {
    private readonly abstractRootNode: TreeViewAbstractNode;
    /** Глобальный слушатель keydown подписан. Он нужен только пока в дереве есть активная нода. */
    private keyDownListenerAttached = false;

    constructor(props: ITreeViewBaseProps) {
        super(props);

        this.abstractRootNode = new TreeViewAbstractNode({ id: rootNodeId });

        // Ссылка на контекст меняется при увеличении updateCount и сохраняется при обновлении props.
        this.state = {
            getNode: this.getNode,
            parentNode: this.abstractRootNode,
            registerNode: this.registerNode,
            removeNode: this.removeNode,
            rootNode: this.abstractRootNode,
            setActiveNode: this.setActiveNode,
            setOpenedNode: this.setOpenedNode,
            updateCount: 0,
        };
    }

    public componentWillUnmount(): void {
        this.detachKeyDownListener();
    }

    public render(): JSX.Element {
        const { children, className, forwardedRef, ...props } = this.props;

        return (
            <TreeViewContext.Provider value={this.state}>
                {/* role после {...props}: семантика дерева - контракт компонента, потребитель ее не переопределяет. */}
                <ul ref={forwardedRef} className={clsx(styles.treeView, className)} {...props} role="tree">
                    {children}
                </ul>
            </TreeViewContext.Provider>
        );
    }

    /**
     * Увеличивает счетчик обновлений абстрактного дерева.
     * Значение попадает в контекст и сигнализирует дочерним нодам, что мутируемое дерево изменилось.
     */
    private incrementUpdateCount = () => {
        this.setState(({ updateCount }) => ({ updateCount: updateCount + 1 }));
    };

    /** Только первая нода верхнего уровня доступна по Tab. У остальных tabIndex изначально равен -1. */
    private updateTabIndexNodes = (previousFirst: TreeViewAbstractNode | undefined) => {
        const first = this.abstractRootNode.getChildren()[0];

        if (previousFirst !== first) {
            previousFirst?.setTabIndex(-1);
            first?.setTabIndex(0);
        }
    };

    /** Добавляет ноду в родительскую ноду. */
    private registerNode: TTreeViewContextRegisterNode = (node, parentNode, prevNode, nextNode) => {
        const previousFirst = this.abstractRootNode.getChildren()[0];
        parentNode.addChild(node, prevNode, nextNode);
        this.updateTabIndexNodes(previousFirst);
        this.incrementUpdateCount();
    };

    /** Удаляет ноду из родительской ноды. */
    private removeNode: TTreeViewContextRemoveNode = (node) => {
        const previousFirst = this.abstractRootNode.getChildren()[0];
        node.getParent()?.removeChild(node);
        this.updateTabIndexNodes(previousFirst);
        // Удаление может снять активность, но не создать её. Без подписки обход дерева не нужен.
        if (this.keyDownListenerAttached) {
            this.syncKeyDownListener();
        }
        // Соседние ноды должны перерисоваться: после удаления у них могли измениться hasChildNodes и isLastNode.
        this.incrementUpdateCount();
    };

    /** Установка флага активности ноды. */
    private setActiveNode: TTreeViewContextSetActiveNode = (node, active) => {
        TreeViewAbstractNodeUtils.setActiveNode(node, this.abstractRootNode, active);
        this.syncKeyDownListener();
        this.incrementUpdateCount();
    };

    /**
     * Подписывает и отписывает глобальный слушатель keydown по наличию активной ноды.
     * Пока активной ноды нет, дерево не обрабатывает стрелки и не отменяет скролл страницы.
     */
    private syncKeyDownListener = () => {
        const hasActiveNode = Boolean(TreeViewAbstractNodeUtils.getActiveNode(this.abstractRootNode));

        if (hasActiveNode && !this.keyDownListenerAttached) {
            window.addEventListener("keydown", this.handleKeyDown);
            this.keyDownListenerAttached = true;
        } else if (!hasActiveNode && this.keyDownListenerAttached) {
            this.detachKeyDownListener();
        }
    };

    /** Отписывает глобальный слушатель keydown. */
    private detachKeyDownListener = () => {
        window.removeEventListener("keydown", this.handleKeyDown);
        this.keyDownListenerAttached = false;
    };

    /** Установка флага opened ноды. */
    private setOpenedNode: TTreeViewContextSetOpenedNode = (node, opened) => {
        node.setOpened(opened);
        this.incrementUpdateCount();
    };

    /** Возвращает AbstractNode по id. */
    private getNode: TTreeViewContextGetNode = (nodeId) =>
        TreeViewAbstractNodeUtils.getNode(nodeId, this.abstractRootNode);

    /** Обработка нажатия на клавиш для навигации с клавиатуры. */
    private handleKeyDown = (event: KeyboardEvent) => {
        // Перемещение с клавиатуры активно, когда есть активная нода.
        if (!TreeViewAbstractNodeUtils.getActiveNode(this.abstractRootNode)) {
            return;
        }

        if (EVENT_KEY_CODES.ARROW_DOWN === event.keyCode) {
            // Устанавливает активность следующей ноды.
            TreeViewAbstractNodeUtils.setActiveNextNode(this.abstractRootNode);
        } else if (EVENT_KEY_CODES.ARROW_UP === event.keyCode) {
            // Устанавливает активность предыдущей ноды.
            TreeViewAbstractNodeUtils.setActivePrevNode(this.abstractRootNode);
        } else {
            return;
        }

        // Предотвращает скролл страницы.
        event.preventDefault();
        this.incrementUpdateCount();
    };
}

/**
 * Тип компонента "Базовое дерево" со статическими субкомпонентами.
 *
 * Явная аннотация снимает проверку лишних свойств у Object.assign, поэтому при добавлении
 * или удалении статики этот интерфейс нужно править синхронно: иначе новая статика окажется
 * в рантайме, но не попадёт в публичный тип, и TypeScript промолчит.
 */
export interface ITreeViewFC extends React.ForwardRefExoticComponent<
    ITreeViewProps & React.RefAttributes<HTMLUListElement>
> {
    /** Группа дочерних нод. */
    Group: typeof TreeViewGroup;
    /** Нода дерева. */
    Node: typeof TreeViewNode;
}

/**
 * Базовый компонент визуального дерева.
 * Добавляет нужную семантическую разметку.
 * Создает абстрактное дерево на основе текущего.
 * Устанавливает контекст для дочерних нод.
 * Реализует навигацию по дереву.
 *
 * ref указывает на корневой <ul role="tree">.
 *
 * Accessibility требования:
 * https://www.w3.org/TR/wai-aria-practices-1.1/examples/treeview/treeview-2/treeview-2a.html
 */
export const TreeView: ITreeViewFC = Object.assign(
    React.forwardRef<HTMLUListElement, ITreeViewProps>((props, ref) => <TreeViewBase {...props} forwardedRef={ref} />),
    {
        Group: TreeViewGroup,
        Node: TreeViewNode,
    },
);

TreeView.displayName = "TreeView";
