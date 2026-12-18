import React, { useContext, useEffect } from "react";
import clsx from "clsx";
import { ExpandAnimation } from "../../ExpandAnimation/ExpandAnimation";
import { IslandWidgetLayoutContext } from "../IslandWidgetLayoutContext";
import styles from "../styles/IslandWidgetExtraFooter.module.less";

/** HTML-атрибуты корневого div и состояние дополнительного подвала IslandWidget.ExtraFooter. */
export interface IIslandWidgetExtraFooterProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Раскрывает содержимое подвала независимо от сворачивания виджета в адаптиве. По умолчанию false. */
    open?: boolean;
}

/**
 * Дополнительный подвал виджета, раскрывающийся под карточкой.
 * Рендерится вне IslandWidget — внутри общего IslandWidgetWrapper, через который сообщает виджету о своём состоянии.
 */
export const IslandWidgetExtraFooter: React.FC<IIslandWidgetExtraFooterProps> = ({
    children,
    className,
    open = false,
    ...htmlDivAttributes
}) => {
    const { addOpenExtraFooter, removeOpenExtraFooter } = useContext(IslandWidgetLayoutContext);

    useEffect(() => {
        if (!open) {
            return;
        }

        addOpenExtraFooter();

        // Снимаем подвал с учёта и при закрытии, и при размонтировании.
        return removeOpenExtraFooter;
    }, [open, addOpenExtraFooter, removeOpenExtraFooter]);

    return (
        <div {...htmlDivAttributes} className={clsx(styles.islandWidgetExtraFooter, className)}>
            <ExpandAnimation expanded={open}>{children}</ExpandAnimation>
        </div>
    );
};

IslandWidgetExtraFooter.displayName = "IslandWidgetExtraFooter";
