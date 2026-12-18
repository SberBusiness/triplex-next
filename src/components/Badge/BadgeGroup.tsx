import React from "react";
import clsx from "clsx";
import { EComponentSize } from "../../enums/EComponentSize";
import { createSizeToClassNameMap } from "../../utils/classNameMaps";
import styles from "./styles/BadgeGroup.module.less";

/** Свойства компонента BadgeGroup. */
export interface IBadgeGroupProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Бейджи группы. */
    children?: React.ReactNode;
    /** Отступ между бейджами. */
    size: EComponentSize;
}

const SIZE_TO_CLASS_NAME_MAP = createSizeToClassNameMap(styles);

/** Горизонтальная группа бейджей с переносом строк и выравниванием по вертикальному центру. */
export const BadgeGroup = React.forwardRef<HTMLDivElement, IBadgeGroupProps>(
    ({ children, className, size, ...restProps }, ref) => (
        <div
            className={clsx(styles.badgeGroup, SIZE_TO_CLASS_NAME_MAP[size], className)}
            role="group"
            {...restProps}
            ref={ref}
        >
            {children}
        </div>
    ),
);

BadgeGroup.displayName = "BadgeGroup";
