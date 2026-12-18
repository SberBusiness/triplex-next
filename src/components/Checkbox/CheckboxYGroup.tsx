import React from "react";
import clsx from "clsx";
import { uniqueId } from "lodash-es";
import { EFontType, ETextSize, Text } from "../Typography";
import styles from "./styles/CheckboxYGroup.module.less";

/** Свойства компонента CheckboxYGroup. */
export interface ICheckboxYGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role"> {
    /**
     * Содержимое группы, обычно набор Checkbox.
     * Вертикальный отступ получают только соседние label-элементы Checkbox одного размера:
     * маргины вешаются на корневой label компонента Checkbox, а обёртка вокруг каждого Checkbox разрывает соседство.
     */
    children?: React.ReactNode;
    /** Текст ошибки под группой. */
    errorText?: string;
}

/**
 * Группа чекбоксов с направлением по оси Y.
 * Корневой элемент — div с фиксированной ролью group, на него указывает ref и приходят className и остальные props.
 */
export const CheckboxYGroup = React.forwardRef<HTMLDivElement, ICheckboxYGroupProps>((props, ref) => {
    const { children, className, errorText, ...rest } = props;

    const [errorId] = React.useState(() => uniqueId("triplex-next-checkbox-error-"));
    const describedBy = errorText ? errorId : rest["aria-describedby"];
    const invalid = errorText ? true : rest["aria-invalid"];
    const classNames = clsx(styles.checkboxYGroup, className);

    return (
        <div
            className={classNames}
            {...rest}
            role="group"
            aria-invalid={invalid}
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

CheckboxYGroup.displayName = "CheckboxYGroup";
