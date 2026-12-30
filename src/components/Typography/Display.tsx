import React, { forwardRef } from "react";
import { clsx } from "clsx";
import { EDisplaySize, EFontType } from "./enums";
import { ITypographyProps } from "./types";
import { FONT_TYPE_TO_CLASS_NAME_MAP } from "./constants";
import { getTextDecorationClassName } from "./utils";
import styles from "./styles/Display.module.less";
import typographyStyles from "./styles/Typography.module.less";

/** Соответствие размера имени класса. */
const SIZE_TO_CLASS_NAME_MAP: Record<EDisplaySize, string> = {
    [EDisplaySize.D0]: styles.d0,
    [EDisplaySize.D05]: styles.d05,
    [EDisplaySize.D1]: styles.d1,
};

/** Свойства компонента Display. */
export type TDisplayProps<T extends keyof JSX.IntrinsicElements> = {
    /** Размер текста. */
    size: EDisplaySize;
} & ITypographyProps &
    JSX.IntrinsicElements[T];

/** Акцентные суммы и показатели. */
export const Display = forwardRef<HTMLElement, TDisplayProps<keyof JSX.IntrinsicElements>>(
    <T extends keyof JSX.IntrinsicElements = "span">(
        {
            children,
            className,
            size,
            type = EFontType.PRIMARY,
            underline,
            strikethrough,
            tag = "span" as T,
            ...props
        }: TDisplayProps<T>,
        ref: React.ForwardedRef<HTMLElement>,
    ): React.JSX.Element => {
        const classes = clsx(
            typographyStyles.typography,
            styles.display,
            SIZE_TO_CLASS_NAME_MAP[size],
            FONT_TYPE_TO_CLASS_NAME_MAP[type],
            getTextDecorationClassName(typographyStyles, underline, strikethrough),
            className,
        );

        const Tag = tag;

        return (
            <Tag ref={ref} className={classes} {...props}>
                {children}
            </Tag>
        );
    },
);

Display.displayName = "Display";
