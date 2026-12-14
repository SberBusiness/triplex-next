import React, { useLayoutEffect, useRef, useState } from "react";
import { IFocusTrapExtendedProps } from "../FocusTrapExtended";

/**
 * Годится ли узел как цель возврата фокуса: фокусируемый элемент вне шторки, ещё в документе.
 * body не годится: он не цель, а её отсутствие. Фокусируемость проверяется по наличию focus, а не через instanceof:
 * у документа в iframe свои классы элементов.
 */
const isReturnFocusTarget = (node: Element | null, content: HTMLElement | null): node is HTMLElement | SVGElement =>
    node != null &&
    typeof (node as HTMLElement).focus === "function" &&
    node !== node.ownerDocument.body &&
    node.isConnected &&
    !content?.contains(node);

/** Параметры хука usePullerFocusTrap. */
export interface IUsePullerFocusTrapParams {
    /** Открыта ли шторка. */
    opened: boolean;
    /** Свойства ловушки фокуса от потребителя. */
    focusTrapProps?: IFocusTrapExtendedProps;
    /** Контентный контейнер шторки: фокус по умолчанию и граница «внутри / снаружи». */
    contentRef: React.RefObject<HTMLElement>;
}

/** Результат хука usePullerFocusTrap. */
export interface IUsePullerFocusTrapResult {
    /** Готовые свойства для `FocusTrapExtended`. */
    focusTrapProps: IFocusTrapExtendedProps;
    /** Включена ли ловушка потребителем (не отключена через `{ active: false }`). */
    focusTrapEnabled: boolean;
}

/**
 * Ловушка фокуса шторки Puller: начальный фокус и возврат фокуса после закрытия.
 *
 * Компенсирует две особенности focus-trap-react:
 * - опции читаются один раз, поэтому функции опций работают только через ref;
 * - при повторном открытии до конца анимации закрытия ловушка та же (содержимое не размонтируется), и элемент
 *   для возврата фокуса она запомнила бы уже внутри шторки.
 */
export const usePullerFocusTrap = ({
    opened,
    focusTrapProps,
    contentRef,
}: IUsePullerFocusTrapParams): IUsePullerFocusTrapResult => {
    const focusTrapEnabled = focusTrapProps?.active !== false;
    const { initialFocus, ...restFocusTrapOptions } = focusTrapProps?.focusTrapOptions ?? {};
    // Явный undefined тоже даёт значение по умолчанию: и ловушке, и фокусу элемента из initialFocus.
    const preventScroll = restFocusTrapOptions.preventScroll ?? true;
    // Документ ловушки, как в focus-trap. Внешний document не годится для iframe: его activeElement — <iframe>.
    const trapDocument = restFocusTrapOptions.document ?? document;
    const trapActive = opened && focusTrapEnabled;
    // Последний элемент вне шторки, бывший в фокусе до её открытия (см. getReturnFocus).
    const returnFocusRef = useRef<HTMLElement | SVGElement | null>(null);
    // Активна ли ловушка сейчас (см. getReturnFocus).
    const trapActiveRef = useRef(false);
    // Снимок последней смены opened: новое значение и элемент, бывший в фокусе в рендере открытия.
    // Новый объект на каждую смену запускает эффект ниже, даже если элемент тот же.
    const [openSnapshot, setOpenSnapshot] = useState<{ opened: boolean; focused: Element | null }>({
        opened: false,
        focused: null,
    });

    // activeElement читается в рендере открытия, как focus-trap-react читает его в конструкторе: к эффектам фокус уже
    // может быть у поля с autoFocus внутри шторки (autoFocus срабатывает в commit раньше эффектов родителя).
    // В рендере значение только сохраняется в state, в ref его переносит эффект.
    if (opened !== openSnapshot.opened) {
        setOpenSnapshot({ opened, focused: opened ? trapDocument.activeElement : null });
    }

    // Возврат фокуса отложен ловушкой на таймер, поэтому к вызову getReturnFocus эффект уже отработал.
    // При закрытии focused — null, и он не запоминается.
    useLayoutEffect(() => {
        if (isReturnFocusTarget(openSnapshot.focused, contentRef.current)) {
            returnFocusRef.current = openSnapshot.focused;
        }
    }, [openSnapshot, contentRef]);

    // Сброс в cleanup: после размонтирования открытой шторки отложенный возврат фокуса не отменяется.
    useLayoutEffect(() => {
        trapActiveRef.current = trapActive;

        return () => {
            trapActiveRef.current = false;
        };
    }, [trapActive]);

    /**
     * initialFocus ловушки.
     * - Потребитель не передал элемент (нет initialFocus, или он вернул undefined/null — например, ref ещё пуст):
     *   фокус на контейнер, а не на первый tabbable, иначе появится обводка на кнопке закрытия. Если фокус уже
     *   внутри (autoFocus поля), undefined оставляет его на месте.
     * - Потребитель передал элемент: шторка фокусирует его сама, до ловушки, с preventScroll ловушки
     *   (по умолчанию true). Уже сфокусированный узел ловушка не трогает, а иначе выделила бы текст поля ввода.
     */
    const getInitialFocus = () => {
        const node = typeof initialFocus === "function" ? initialFocus() : initialFocus;

        // null — частый случай `() => ref.current` в JS: focus-trap бросил бы на нём исключение.
        if (node == null) {
            const content = contentRef.current;

            return content && !content.contains(trapDocument.activeElement) ? content : undefined;
        }

        // Не найденный селектор отдаётся ловушке как есть: она сообщит об ошибке.
        // false (не фокусировать ничего) тоже отдаётся как есть.
        const element = typeof node === "string" ? trapDocument.querySelector<HTMLElement | SVGElement>(node) : node;

        if (element) {
            element.focus({ preventScroll });
        }

        return node;
    };

    /**
     * setReturnFocus ловушки по умолчанию. Элемент внутри шторки или уже удалённый из документа заменяется
     * на последний элемент вне неё, если тот ещё в документе.
     * Возврат отложен на таймер. Если к его срабатыванию шторка открыта снова, фокус остаётся в ней.
     */
    const getReturnFocus = (node: HTMLElement | SVGElement) => {
        if (trapActiveRef.current) {
            return false;
        }

        if (isReturnFocusTarget(node, contentRef.current)) {
            returnFocusRef.current = node;
        }

        const lastOutside = returnFocusRef.current;

        return lastOutside?.isConnected ? lastOutside : node;
    };

    return {
        focusTrapEnabled,
        focusTrapProps: {
            ...focusTrapProps,
            active: trapActive,
            focusTrapOptions: {
                escapeDeactivates: false,
                fallbackFocus: () => contentRef.current ?? trapDocument.body,
                setReturnFocus: getReturnFocus,
                ...restFocusTrapOptions,
                preventScroll,
                initialFocus: getInitialFocus,
            },
        },
    };
};
