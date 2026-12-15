import React, { useContext } from "react";
import clsx from "clsx";
import { EComponentSize } from "../../../enums/EComponentSize";
import { EFontWeightTitle, ETitleSize, Title } from "../../Typography";
import { IslandContext } from "../IslandContext";
import { createSizeToClassNameMap } from "../../../utils";
import styles from "../styles/IslandHeader.module.less";

/** Соответствие размера имени класса. */
const SIZE_TO_CLASS_NAME_MAP = createSizeToClassNameMap(styles);

/** Соответствие размера компонента размеру текста заголовка. */
const SIZE_TO_TITLE_SIZE_MAP: Record<EComponentSize, ETitleSize> = {
    [EComponentSize.SM]: ETitleSize.H3,
    [EComponentSize.MD]: ETitleSize.H3,
    [EComponentSize.LG]: ETitleSize.H2,
};

/** Соответствие размера компонента начертанию текста заголовка. */
const SIZE_TO_FONT_WEIGHT_MAP: Record<EComponentSize, EFontWeightTitle> = {
    [EComponentSize.SM]: EFontWeightTitle.MEDIUM,
    [EComponentSize.MD]: EFontWeightTitle.MEDIUM,
    [EComponentSize.LG]: EFontWeightTitle.SEMIBOLD,
};

/** Свойства компонента IslandHeaderTitle. */
export interface IIslandHeaderTitleProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
}

/** Заголовок шапки. */
export const IslandHeaderTitle = React.forwardRef<HTMLElement, IIslandHeaderTitleProps>(
    ({ children, className, ...htmlDivAttributes }, ref) => {
        const size = useContext(IslandContext);

        return (
            <Title
                size={SIZE_TO_TITLE_SIZE_MAP[size]}
                weight={SIZE_TO_FONT_WEIGHT_MAP[size]}
                {...htmlDivAttributes}
                ref={ref}
                className={clsx(styles.islandHeaderTitle, SIZE_TO_CLASS_NAME_MAP[size], className)}
            >
                {children}
            </Title>
        );
    },
);

IslandHeaderTitle.displayName = "IslandHeaderTitle";
