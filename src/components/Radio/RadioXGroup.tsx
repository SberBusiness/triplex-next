import React from "react";
import clsx from "clsx";
import { uniqueId } from "lodash-es";
import { TIndentSize } from "@sberbusiness/triplex-next/consts/IndentConst";
import { EFontType, ETextSize, Text } from "../Typography";
import styles from "./styles/RadioXGroup.module.less";

/** Свойства компонента RadioXGroup. */
export interface IRadioXGroupProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Радио-кнопки группы. */
    children?: React.ReactNode;
    /** Текст ошибки под группой. */
    errorText?: string;
    /** Размер горизонтального отступа между радио-кнопками. По умолчанию 12. */
    indent?: TIndentSize;
}

/** Группа радио-кнопок с направлением по оси X. */
export const RadioXGroup = React.forwardRef<HTMLDivElement, IRadioXGroupProps>((props, ref) => {
    const { children, className, errorText, indent = 12, ...rest } = props;
    const [errorId] = React.useState(() => uniqueId("triplex-next-group-error-"));
    const describedBy = errorText ? errorId : rest["aria-describedby"];
    const classNames = clsx(styles.radioXGroup, styles[`indent-${indent}`], className);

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

RadioXGroup.displayName = "RadioXGroup";
