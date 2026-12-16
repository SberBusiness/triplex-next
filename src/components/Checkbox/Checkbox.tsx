import React from "react";
import clsx from "clsx";
import { uniqueId } from "lodash-es";
import { CheckboxbulkStrokeSrvIcon24, CheckboxtickStrokeSrvIcon24 } from "@sberbusiness/icons-next";
import { EFontType, ETextSize, Text } from "../Typography";
import { EComponentSize } from "../../enums/EComponentSize";
import { createSizeToClassNameMap } from "../../utils/classNameMaps";
import styles from "./styles/Checkbox.module.less";

/** Свойства компонента Checkbox. */
export interface ICheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
    /** Атрибуты корневого label. Его className объединяется с className компонента. */
    labelAttributes?: React.LabelHTMLAttributes<HTMLLabelElement>;
    /** Признак частичного типа выбора: вместо галочки используется bulk-иконка. Её видимость, как и у галочки, определяется checked. По умолчанию false. */
    bulk?: boolean;
    /** Признак ошибки валидации. */
    error?: boolean;
    /** Текст ошибки под чекбоксом. */
    errorText?: string;
    /** Размер чекбокса. По умолчанию EComponentSize.MD. */
    size?: EComponentSize;
    /** Контент лейбла чекбокса. */
    children?: React.ReactNode;
}

/** Соответствие размера чекбокса размеру текста лейбла. */
const SIZE_TO_TEXT_SIZE_MAP: Record<EComponentSize, ETextSize> = {
    [EComponentSize.LG]: ETextSize.B2,
    [EComponentSize.MD]: ETextSize.B3,
    [EComponentSize.SM]: ETextSize.B4,
};

/** Соответствие размера чекбокса имени класса. */
const SIZE_TO_CLASS_NAME_MAP = createSizeToClassNameMap(styles);

/**
 * Чекбокс с описанием.
 * Корневой элемент — label, внутри него нативный input[type="checkbox"], на который указывает ref.
 * className применяется к корневому label, остальные props — к input.
 */
export const Checkbox = React.forwardRef<HTMLInputElement, ICheckboxProps>((props, ref) => {
    const {
        children,
        className,
        disabled,
        bulk,
        error,
        errorText,
        labelAttributes,
        size = EComponentSize.MD,
        ...inputAttributes
    } = props;

    const [errorId] = React.useState(() => uniqueId("triplex-next-checkbox-error-"));

    const invalid = error || Boolean(errorText);
    const describedBy = errorText ? errorId : inputAttributes["aria-describedby"];

    const labelClassName = clsx(
        styles.label,
        SIZE_TO_CLASS_NAME_MAP[size],
        { [styles.disabled]: !!disabled, [styles.nonempty]: !!children, [styles.withErrorText]: !!errorText },
        className,
        labelAttributes?.className,
    );
    const checkboxClassName = clsx(styles.checkbox, { [styles.error]: invalid });
    const labelTextClassName = errorText ? styles.labelText : undefined;

    const CheckmarkIcon = bulk ? CheckboxbulkStrokeSrvIcon24 : CheckboxtickStrokeSrvIcon24;

    return (
        <label {...labelAttributes} className={labelClassName} data-tx={process.env.npm_package_version}>
            <input
                type="checkbox"
                className={checkboxClassName}
                disabled={disabled}
                {...inputAttributes}
                aria-invalid={invalid || inputAttributes["aria-invalid"]}
                aria-describedby={describedBy}
                ref={ref}
            />
            <span className={styles.checkboxIcon} />

            <CheckmarkIcon className={styles.checkmarkIcon} paletteIndex={7} />
            {children && (
                <Text size={SIZE_TO_TEXT_SIZE_MAP[size]} tag="div" className={labelTextClassName}>
                    {children}
                </Text>
            )}

            {errorText && (
                <Text
                    tag="div"
                    size={ETextSize.B4}
                    type={EFontType.ERROR}
                    id={errorId}
                    className={styles.errorMessage}
                    aria-hidden="true"
                >
                    {errorText}
                </Text>
            )}
        </label>
    );
});

Checkbox.displayName = "Checkbox";
