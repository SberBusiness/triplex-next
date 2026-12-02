import React, { useContext } from "react";
import clsx from "clsx";
import styles from "../styles/IslandWidgetHeader.module.less";
import { Text, ETextSize, EFontType } from "@sberbusiness/triplex-next/components/Typography";
import { IslandWidgetContext } from "../IslandWidgetContext";
import { EComponentSize } from "../../../enums/EComponentSize";

/** Соответствие размера компонента размеру текста описания на десктопе. */
const SIZE_TO_TEXT_SIZE_MAP: Record<EComponentSize, ETextSize> = {
    [EComponentSize.SM]: ETextSize.B3,
    [EComponentSize.MD]: ETextSize.B3,
    [EComponentSize.LG]: ETextSize.B2,
};

/** Свойства компонента IslandWidgetHeaderDescription. */
export interface IIslandWidgetHeaderDescriptionProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * Описание в шапке виджета. Прижимается к правому краю на десктопе и переносится на свою строку в адаптиве.
 * Размер текста берётся из размера виджета: на десктопе по SIZE_TO_TEXT_SIZE_MAP, в адаптиве — всегда B3.
 */
export const IslandWidgetHeaderDescription: React.FC<IIslandWidgetHeaderDescriptionProps> = ({
    children,
    className,
    ...htmlDivAttributes
}) => {
    const { adaptive, size } = useContext(IslandWidgetContext);
    const textSize = adaptive ? ETextSize.B3 : SIZE_TO_TEXT_SIZE_MAP[size];

    return (
        <Text
            tag="div"
            size={textSize}
            type={EFontType.SECONDARY}
            {...htmlDivAttributes}
            className={clsx(styles.islandWidgetHeaderDescription, className)}
        >
            {children}
        </Text>
    );
};

IslandWidgetHeaderDescription.displayName = "IslandWidgetHeaderDescription";
