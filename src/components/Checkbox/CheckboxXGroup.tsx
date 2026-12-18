import React from "react";
import clsx from "clsx";
import { uniqueId } from "lodash-es";
import { TIndentSize } from "../../consts/IndentConst";
import { EFontType, ETextSize, Text } from "../Typography";
import styles from "./styles/CheckboxXGroup.module.less";

/** Свойства компонента CheckboxXGroup. */
export interface ICheckboxXGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role"> {
    /** Содержимое группы, обычно набор Checkbox. */
    children?: React.ReactNode;
    /** Текст ошибки под группой. */
    errorText?: string;
    /**
     * Размер горизонтального отступа между чекбоксами, в пикселях. По умолчанию 12.
     * Отступ получают только потомки-Checkbox: маргины вешаются на корневой label компонента Checkbox.
     */
    indent?: TIndentSize;
}

/**
 * Группа чекбоксов с направлением по оси X.
 * Корневой элемент — div с фиксированной ролью group, на него указывает ref и приходят className и остальные props.
 */
export const CheckboxXGroup = React.forwardRef<HTMLDivElement, ICheckboxXGroupProps>((props, ref) => {
    const { children, className, errorText, indent = 12, ...rest } = props;

    const [errorId] = React.useState(() => uniqueId("triplex-next-checkbox-error-"));
    const describedBy = errorText ? errorId : rest["aria-describedby"];
    const invalid = errorText ? true : rest["aria-invalid"];
    const classNames = clsx(styles.checkboxXGroup, styles[`indent-${indent}`], className);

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

CheckboxXGroup.displayName = "CheckboxXGroup";
