import React from "react";
import { IFocusTrapExtendedProps } from "../FocusTrapExtended";

/**
 * Дополняет свойства ловушки шторки Puller начальным фокусом на элемент из ref: он получает фокус при каждом
 * открытии, в том числе повторном до конца анимации закрытия, когда `autoFocus` не срабатывает.
 * Остальные свойства и `focusTrapOptions` потребителя сохраняются; его `initialFocus` важнее ref.
 * Пустой ref — фокус на контейнер шторки, как у Puller по умолчанию.
 * Хук, а не функция: правило `react-hooks/refs` запрещает передавать ref в обычную функцию во время рендера,
 * хотя ref читается только когда ловушка вызывает initialFocus.
 * Без мемоизации: Puller собирает опции ловушки заново на каждый рендер, а focus-trap-react читает их один раз.
 */
export const usePullerInitialFocus = (
    initialFocusRef: React.RefObject<HTMLElement | SVGElement>,
    focusTrapProps?: IFocusTrapExtendedProps,
): IFocusTrapExtendedProps => ({
    ...focusTrapProps,
    focusTrapOptions: {
        initialFocus: () => initialFocusRef.current ?? undefined,
        ...focusTrapProps?.focusTrapOptions,
    },
});
