import React, { useContext, useMemo, useLayoutEffect, useCallback } from "react";
import clsx from "clsx";
import { uniqueId } from "lodash-es";
import { FormFieldContext } from "../FormFieldContext";
import { EFormFieldStatus } from "../enums";
import { createSizeToClassNameMap } from "../../../utils/classNameMaps";
import styles from "../styles/FormFieldTarget.module.less";

/** Свойства компонента FormFieldTarget. */
export interface IFormFieldTargetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "placeholder"> {
    /** Подсказка для пустого поля. Видна при фокусе или активном состоянии FormField. */
    placeholder?: React.ReactNode;
}

const sizeToClassNameMap = createSizeToClassNameMap(styles);

/** Фокусируемый элемент для отображения выбранного значения. Синхронизирует фокус и заполненность с FormField. */
export const FormFieldTarget = React.forwardRef<HTMLDivElement, IFormFieldTargetProps>(
    ({ children, id: idProp, className, placeholder, onFocus, onBlur, ...restProps }, ref) => {
        const { size, status, active, labelId, setFilled, setFocused } = useContext(FormFieldContext);
        const id = useMemo(() => (idProp === undefined ? uniqueId("target_") : idProp), [idProp]);
        const hasValue = useMemo(() => React.Children.toArray(children).length > 0, [children]);
        const disabled = status === EFormFieldStatus.DISABLED;
        const classNames = clsx(styles.formFieldTarget, sizeToClassNameMap[size], className, {
            [styles.disabled]: disabled,
            [styles.placeholder]: Boolean(placeholder) && !hasValue && !disabled,
            [styles.active]: active,
        });

        useLayoutEffect(() => {
            setFilled(hasValue);
        }, [hasValue, setFilled]);

        const handleFocus = useCallback<React.FocusEventHandler<HTMLDivElement>>(
            (event) => {
                setFocused(true);
                onFocus?.(event);
            },
            [onFocus, setFocused],
        );

        const handleBlur = useCallback<React.FocusEventHandler<HTMLDivElement>>(
            (event) => {
                setFocused(false);
                onBlur?.(event);
            },
            [onBlur, setFocused],
        );

        return (
            <div
                {...restProps}
                id={id}
                className={classNames}
                tabIndex={disabled ? -1 : 0}
                aria-labelledby={labelId}
                aria-disabled={disabled}
                onBlur={handleBlur}
                onFocus={handleFocus}
                ref={ref}
            >
                {hasValue ? children : <span className={styles.placeholderWrapper}>{placeholder}</span>}
            </div>
        );
    },
);

FormFieldTarget.displayName = "FormFieldTarget";
