import React, { useContext, useMemo, useLayoutEffect } from "react";
import clsx from "clsx";
import { uniqueId } from "lodash-es";
import { FormFieldContext } from "../FormFieldContext";
import { createSizeToClassNameMap } from "../../../utils/classNameMaps";
import { EFormFieldStatus } from "../enums";
import { TARGET_PADDING_X_DEFAULT } from "../consts";
import styles from "../styles/FormFieldLabel.module.less";

/** Свойства компонента FormFieldLabel. */
export interface IFormFieldLabelProps extends React.HTMLAttributes<HTMLElement> {
    /** Переводит подпись в плавающее состояние. По умолчанию включено для активного или заполненного поля. */
    floating?: boolean;
}

/** Соответствие размера имени класса. */
const SIZE_TO_CLASS_NAME_MAP = createSizeToClassNameMap(styles);

/**
 * Лейбл поля ввода/селекта.
 *
 * В плавающем состоянии подпись поднимается в размере LG и скрывается в SM и MD.
 * Собственный идентификатор публикуется в контекст как labelId.
 *
 * Тег зависит от того, есть ли в поле labelable-элемент (input, textarea, select).
 */
export const FormFieldLabel = React.forwardRef<HTMLElement, IFormFieldLabelProps>(
    ({ children, id: idProp, className, style, floating: floatingProp, ...restProps }, ref) => {
        const { targetId, size, status, filled, active, prefixWidth, postfixWidth, setLabelId } =
            useContext(FormFieldContext);
        const id = useMemo(() => (idProp === undefined ? uniqueId("label_") : idProp), [idProp]);
        const floating = floatingProp ?? (filled || active);

        const classNames = clsx(
            styles.formFieldLabel,
            SIZE_TO_CLASS_NAME_MAP[size],
            {
                [styles.floating]: floating,
                [styles.disabled]: status === EFormFieldStatus.DISABLED,
            },
            className,
        );

        const labelStyle = {
            // Позиции по краям учитывают ширину префикса и постфикса, чтобы лейбл не перекрывался иконками.
            left: prefixWidth || TARGET_PADDING_X_DEFAULT,
            right: postfixWidth || TARGET_PADDING_X_DEFAULT,
            ...style,
        };

        useLayoutEffect(() => {
            setLabelId(id);
        }, [id, setLabelId]);

        // <label> без htmlFor и без вложенного поля браузер считает несвязанным лейблом,
        // поэтому в полях без labelable-элемента рендерится <span>.
        const Tag = targetId === undefined ? "span" : "label";

        return (
            <Tag
                {...restProps}
                id={id}
                className={classNames}
                htmlFor={targetId}
                style={labelStyle}
                // Tag — объединение тегов, поэтому ref приводится к типу более узкого из них.
                ref={ref as React.Ref<HTMLLabelElement>}
            >
                <span className={styles.formFieldLabelText}>{children}</span>
            </Tag>
        );
    },
);

FormFieldLabel.displayName = "FormFieldLabel";
