import React from "react";
import clsx from "clsx";
import { uniqueId } from "lodash-es";
import { EFontType, ETextSize, Text } from "../Typography";
import styles from "./styles/RadioYGroup.module.less";

/** Свойства компонента RadioYGroup. */
export interface IRadioYGroupProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Содержимое группы, обычно набор Radio с одинаковым name. */
    children?: React.ReactNode;
    /** Текст ошибки под группой. */
    errorText?: string;
}

/**
 * Группа радио-кнопок с направлением по оси Y.
 * Корневой div получает ref, className и остальные HTML-атрибуты.
 * По умолчанию имеет роль radiogroup, которую можно переопределить через role.
 */
export const RadioYGroup = React.forwardRef<HTMLDivElement, IRadioYGroupProps>((props, ref) => {
    const { children, className, errorText, ...rest } = props;
    const [errorId] = React.useState(() => uniqueId("triplex-next-group-error-"));
    const describedBy = errorText ? errorId : rest["aria-describedby"];
    const classNames = clsx(styles.radioYGroup, className);

    return (
        <div
            className={classNames}
            role="radiogroup"
            {...rest}
            aria-invalid={errorText ? true : rest["aria-invalid"]}
            aria-describedby={describedBy}
            ref={ref}
        >
            {children}
            {errorText && (
                <Text tag="div" size={ETextSize.B4} type={EFontType.ERROR} id={errorId} className={styles.errorText}>
                    {errorText}
                </Text>
            )}
        </div>
    );
});

RadioYGroup.displayName = "RadioYGroup";
