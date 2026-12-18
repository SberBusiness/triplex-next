import React from "react";
import clsx from "clsx";
import { IslandHeaderDescription } from "./IslandHeaderDescription";
import { IslandHeaderTitle } from "./IslandHeaderTitle";
import styles from "../styles/IslandHeader.module.less";

/** Свойства компонента IslandHeader. */
export interface IIslandHeaderProps extends React.HTMLProps<HTMLDivElement> {}

/** Шапка острова. Отступ до следующего блока задаётся размером родительского Island. */
export const IslandHeader = Object.assign(
    React.forwardRef<HTMLDivElement, IIslandHeaderProps>(({ children, className, ...rest }, ref) => {
        return (
            <div className={clsx(styles.islandHeader, className)} ref={ref} {...rest}>
                {children}
            </div>
        );
    }),
    {
        Title: IslandHeaderTitle,
        Description: IslandHeaderDescription,
    },
);

IslandHeader.displayName = "IslandHeader";
