import React, { useCallback, useMemo, useState } from "react";
import clsx from "clsx";
import { IslandWidgetLayoutContext } from "../IslandWidgetLayoutContext";
import styles from "../styles/IslandWidgetWrapper.module.less";

/** HTML-атрибуты корневого div. В children передаются IslandWidget и его IslandWidget.ExtraFooter. */
export interface IIslandWidgetWrapperProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * Объединяет виджет и его дополнительные подвалы. Виджет показывает тень,
 * пока в этой обёртке раскрыт хотя бы один IslandWidget.ExtraFooter.
 */
export const IslandWidgetWrapper = React.forwardRef<HTMLDivElement, IIslandWidgetWrapperProps>(
    ({ children, className, ...rest }, ref) => {
        const [openExtraFooterCount, setOpenExtraFooterCount] = useState(0);
        const hasExtraFooter = openExtraFooterCount > 0;

        const addOpenExtraFooter = useCallback(() => setOpenExtraFooterCount((count) => count + 1), []);
        const removeOpenExtraFooter = useCallback(() => setOpenExtraFooterCount((count) => Math.max(0, count - 1)), []);

        const context = useMemo(
            () => ({
                hasExtraFooter,
                addOpenExtraFooter,
                removeOpenExtraFooter,
            }),
            [hasExtraFooter, addOpenExtraFooter, removeOpenExtraFooter],
        );

        return (
            <IslandWidgetLayoutContext.Provider value={context}>
                <div className={clsx(styles.islandWidgetWrapper, className)} {...rest} ref={ref}>
                    {children}
                </div>
            </IslandWidgetLayoutContext.Provider>
        );
    },
);

IslandWidgetWrapper.displayName = "IslandWidgetWrapper";
