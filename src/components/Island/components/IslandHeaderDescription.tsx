import React, { useContext } from "react";
import clsx from "clsx";
import { EComponentSize } from "../../../enums/EComponentSize";
import { EFontType, ETextSize, Text } from "../../Typography";
import { IslandContext } from "../IslandContext";
import { createSizeToClassNameMap } from "../../../utils";
import styles from "../styles/IslandHeader.module.less";

/** Соответствие размера имени класса. */
const SIZE_TO_CLASS_NAME_MAP = createSizeToClassNameMap(styles);

/** Соответствие размера компонента размеру текста описания. */
const SIZE_TO_TEXT_SIZE_MAP: Record<EComponentSize, ETextSize> = {
    [EComponentSize.SM]: ETextSize.B3,
    [EComponentSize.MD]: ETextSize.B3,
    [EComponentSize.LG]: ETextSize.B2,
};

/** Свойства компонента IslandHeaderDescription. */
export interface IIslandHeaderDescriptionProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
}

/** Описание шапки. */
export const IslandHeaderDescription = React.forwardRef<HTMLDivElement, IIslandHeaderDescriptionProps>(
    ({ children, className, ...htmlDivAttributes }, ref) => {
        const size = useContext(IslandContext);

        return (
            <Text
                size={SIZE_TO_TEXT_SIZE_MAP[size]}
                type={EFontType.SECONDARY}
                {...htmlDivAttributes}
                tag="div"
                ref={ref}
                className={clsx(styles.islandHeaderDescription, SIZE_TO_CLASS_NAME_MAP[size], className)}
            >
                {children}
            </Text>
        );
    },
);

IslandHeaderDescription.displayName = "IslandHeaderDescription";
