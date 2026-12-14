import React, { useContext, useEffect } from "react";
import { FocusTrap, FocusTrapProps } from "focus-trap-react";
import { Dropdown, IDropdownProps, EDropdownWidth } from "../../Dropdown";
import { MultiselectFieldDropdownHeader } from "./MultiselectFieldDropdownHeader";
import { MultiselectFieldDropdownContent } from "./MultiselectFieldDropdownContent";
import { MultiselectFieldDropdownFooter } from "./MultiselectFieldDropdownFooter";
import { MultiselectFieldContext } from "../MultiselectFieldContext";

/** Свойства компонента MultiselectFieldDropdown. */
export interface IMultiselectFieldDropdownProps extends IDropdownProps {
    /**
     * Свойства FocusTrap десктопной версии (npm-пакет focus-trap-react).
     * В шторке не применяются: используйте pullerProps.focusTrapProps.
     */
    focusTrapProps?: FocusTrapProps;
}

/**
 * Компонент выпадающего блока мульти-списка.
 *
 * Десктопный блок оборачивает содержимое в FocusTrap, поэтому фокус не уходит за пределы блока,
 * пока он открыт. Мобильная версия (шторка Puller) включается через pullerProps; в ней фокус
 * держит ловушка Puller.
 * Размер берёт из MultiselectFieldContext.
 */
export const MultiselectFieldDropdown = Object.assign(
    React.forwardRef<HTMLDivElement, IMultiselectFieldDropdownProps>(
        ({ children, focusTrapProps, opened, pullerProps, ...restProps }, ref) => {
            const { size, mouseUsedRef } = useContext(MultiselectFieldContext);

            useEffect(() => {
                if (!opened) {
                    mouseUsedRef.current = false;
                }
            }, [opened, mouseUsedRef]);

            return (
                <Dropdown
                    width={EDropdownWidth.MIN_TARGET}
                    // Шторке — содержимое без FocusTrap: фокус держит ловушка Puller.
                    pullerProps={pullerProps && { ...pullerProps, children: pullerProps.children || children }}
                    opened={opened}
                    size={size}
                    {...restProps}
                    ref={ref}
                >
                    {/* Без children ловушке не на что ставить фокус. Условие действует и в шторке:
                        Dropdown рендерит там этот блок, если пусты и pullerProps.children, и children. */}
                    {children ? (
                        <FocusTrap
                            {...focusTrapProps}
                            focusTrapOptions={{
                                clickOutsideDeactivates: true,
                                preventScroll: true,
                                // После открытия мышью фокус на поле не возвращается — иначе клик вне блока
                                // снова подсветил бы поле выбора. Опция читается при монтировании,
                                // когда mouseUsedRef уже выставлен.
                                returnFocusOnDeactivate: !mouseUsedRef.current,
                                ...focusTrapProps?.focusTrapOptions,
                            }}
                        >
                            <div role="presentation">{children}</div>
                        </FocusTrap>
                    ) : null}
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
