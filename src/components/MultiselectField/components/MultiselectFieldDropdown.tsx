import React, { useContext, useEffect } from "react";
import { FocusTrap, FocusTrapProps } from "focus-trap-react";
import { Dropdown, IDropdownProps, EDropdownWidth } from "../../Dropdown";
import { MultiselectFieldDropdownHeader } from "./MultiselectFieldDropdownHeader";
import { MultiselectFieldDropdownContent } from "./MultiselectFieldDropdownContent";
import { MultiselectFieldDropdownFooter } from "./MultiselectFieldDropdownFooter";
import { MultiselectFieldContext } from "../MultiselectFieldContext";
import { useMobileView } from "../../MobileView/useMobileView";

/** Свойства компонента MultiselectFieldDropdown. */
export interface IMultiselectFieldDropdownProps extends IDropdownProps {
    /** Свойства FocusTrap. Используется npm-пакет focus-trap-react. */
    focusTrapProps?: FocusTrapProps;
}

/**
 * Компонент выпадающего блока мульти-списка.
 *
 * Оборачивает содержимое Dropdown в FocusTrap, поэтому фокус не уходит за пределы блока,
 * пока он открыт. Мобильная версия (шторка Puller) включается через pullerProps.
 * Размер берёт из MultiselectFieldContext.
 */
export const MultiselectFieldDropdown = Object.assign(
    React.forwardRef<HTMLDivElement, IMultiselectFieldDropdownProps>(
        ({ children, focusTrapProps, opened, pullerProps, ...restProps }, ref) => {
            const { size, mouseUsedRef } = useContext(MultiselectFieldContext);
            // Условие совпадает с тем, по которому Dropdown рендерит шторку.
            const pullerRendered = useMobileView() && Boolean(pullerProps);

            useEffect(() => {
                if (!opened) {
                    mouseUsedRef.current = false;
                }
            }, [opened, mouseUsedRef]);

            // Шторку включает только потребитель: Dropdown выбирает мобильную версию по truthiness pullerProps.
            // Ловушка Puller отключена (фокус держит FocusTrap ниже), если её не включили явно (`active: true`).
            // Исключение — свои children шторки: они вне FocusTrap, поэтому работает ловушка Puller с её настройками.
            const resolvedPullerProps: IDropdownProps["pullerProps"] =
                pullerProps && !pullerProps.children
                    ? {
                          ...pullerProps,
                          focusTrapProps: {
                              ...pullerProps.focusTrapProps,
                              active: pullerProps.focusTrapProps?.active ?? false,
                          },
                      }
                    : pullerProps;

            return (
                <Dropdown
                    width={EDropdownWidth.MIN_TARGET}
                    pullerProps={resolvedPullerProps}
                    opened={opened}
                    size={size}
                    {...restProps}
                    ref={ref}
                >
                    <FocusTrap
                        {...focusTrapProps}
                        focusTrapOptions={{
                            clickOutsideDeactivates: true,
                            preventScroll: true,
                            // После открытия мышью фокус на поле не возвращается — иначе клик вне блока
                            // снова подсветил бы поле выбора. В шторке это правило не действует ни на одну
                            // из ловушек: тап, в том числе двойной тап скринридера, тоже присылает mousedown.
                            // Опция читается при монтировании, когда mouseUsedRef уже выставлен.
                            returnFocusOnDeactivate: pullerRendered || !mouseUsedRef.current,
                            ...focusTrapProps?.focusTrapOptions,
                        }}
                    >
                        <div role="presentation">{children}</div>
                    </FocusTrap>
                </Dropdown>
            );
        },
    ),
    {
        Header: MultiselectFieldDropdownHeader,
        Content: MultiselectFieldDropdownContent,
        Footer: MultiselectFieldDropdownFooter,
    },
);

MultiselectFieldDropdown.displayName = "MultiselectFieldDropdown";
