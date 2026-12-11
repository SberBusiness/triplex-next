import React, { useCallback, useContext, useRef } from "react";
import { FocusTrap, FocusTrapProps } from "focus-trap-react";
import { Dropdown, IDropdownProps } from "../Dropdown/Dropdown";
import { DatePickerExtendedContext } from "./DatePickerExtendedContext";
import { PullerHeader, PullerClose, PullerBody } from "../Puller";
import { usePullerInitialFocus } from "../Puller/usePullerInitialFocus";
import styles from "./styles/DatePickerExtended.module.less";

/** Свойства компонента DatePickerExtendedDropdown. */
export interface IDatePickerExtendedDropdownProps extends IDropdownProps {
    /** Рендер-функция календаря. */
    renderCalendar: (adaptiveMode: boolean) => React.ReactNode;
    /** Рендер-функция целевого элемента в заголовке Puller; `focusRef` — элемент, получающий фокус при открытии. */
    renderHeaderTarget: (focusRef: React.RefCallback<HTMLElement>) => React.ReactNode;
    /** Свойства компонента FocusTrap. Используется npm-пакет focus-trap-react. */
    focusTrapProps?: FocusTrapProps;
}

/**
 * Выпадающее меню компонента DatePickerExtended.
 * Внутренний компонент, не экспортируется через barrel.
 */
export const DatePickerExtendedDropdown = React.forwardRef<HTMLDivElement, IDatePickerExtendedDropdownProps>(
    (props, ref) => {
        const { children, targetRef, setOpened, renderHeaderTarget, renderCalendar, focusTrapProps, ...rest } = props;
        const { mouseUsedRef, setDropdownOpen } = useContext(DatePickerExtendedContext);
        const calendarRef = useRef<HTMLDivElement>(null);
        // Элемент шапки шторки, получающий фокус при открытии. Колбэк-реф, а не RefObject: потребитель передаёт его
        // элементу любого типа (input, div), а RefObject<HTMLElement> не присваивается в Ref<HTMLInputElement>.
        const headerTargetRef = useRef<HTMLElement | null>(null);
        const setHeaderTargetRef = useCallback((node: HTMLElement | null) => {
            headerTargetRef.current = node;
        }, []);
        const pullerFocusTrapProps = usePullerInitialFocus(headerTargetRef);

        /** Отрисовка содержимого в мобильном режиме. */
        const renderMobileContent = () => (
            <>
                <PullerHeader controlButtons={<PullerClose onClick={() => setDropdownOpen(false)} />}>
                    {renderHeaderTarget(setHeaderTargetRef)}
                </PullerHeader>
                <PullerBody>{renderCalendar(true)}</PullerBody>
            </>
        );

        return (
            <Dropdown
                role="dialog"
                aria-modal="true"
                targetRef={targetRef}
                pullerProps={{
                    children: renderMobileContent(),
                    className: styles.datePickerExtendedMobileDropdown,
                    focusTrapProps: pullerFocusTrapProps,
                }}
                setOpened={setOpened}
                {...rest}
                ref={ref}
            >
                <FocusTrap
                    {...focusTrapProps}
                    focusTrapOptions={{
                        clickOutsideDeactivates: true,
                        // Контейнер календаря: если внутри ловушки нет ни одного tabbable-элемента
                        // (например, страница лет с отключёнными prev/next и недоступными датами),
                        // фокус остаётся внутри aria-modal диалога, а не уходит на целевой элемент.
                        // Функция, а не элемент: ref на момент рендера может быть ещё не заполнен.
                        // targetRef и document.body — страховка: focus-trap бросает исключение на пустом fallback.
                        fallbackFocus: () => calendarRef.current ?? targetRef.current ?? document.body,
                        // После открытия мышью фокус не уходит в календарь и не возвращается на поле.
                        // Шторке Puller не передаётся: двойной тап скринридера тоже присылает mousedown.
                        initialFocus: mouseUsedRef.current ? false : undefined,
                        returnFocusOnDeactivate: !mouseUsedRef.current,
                        ...focusTrapProps?.focusTrapOptions,
                    }}
                >
                    {/*
                     * tabIndex={-1} — чтобы контейнер мог принять fallback-фокус, не попадая в таб-порядок.
                     * role="presentation" здесь не ставится: по спецификации ARIA он игнорируется
                     * на фокусируемом элементе, и рядом с tabIndex только вводил бы в заблуждение.
                     */}
                    <div ref={calendarRef} tabIndex={-1}>
                        {renderCalendar(false)}
                    </div>
                </FocusTrap>
            </Dropdown>
        );
    },
);

DatePickerExtendedDropdown.displayName = "DatePickerExtendedDropdown";
