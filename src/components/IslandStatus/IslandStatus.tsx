import React from "react";
import clsx from "clsx";
import { EStatusType } from "../../enums/EStatusType";
import { Island, IIslandProps } from "../Island";
import { IslandStatusBackground } from "./components/IslandStatusBackground";
import styles from "./styles/IslandStatus.module.less";

/** Свойства компонента IslandStatus. */
export interface IIslandStatusProps extends Omit<IIslandProps, "type"> {
    /** Статус, определяющий цвет декоративного фона. */
    type: EStatusType;
}

/** Карточка с анимированным фоном для отображения статуса. */
export const IslandStatus = Object.assign(
    React.forwardRef<HTMLDivElement, IIslandStatusProps>(({ type, className, children, ...rest }, ref) => (
        <Island className={clsx(styles.islandStatus, className)} ref={ref} {...rest}>
            <IslandStatusBackground type={type} />
            {children}
        </Island>
    )),
    {
        Header: Island.Header,
        Body: Island.Body,
        Footer: Island.Footer,
    },
);

IslandStatus.displayName = "IslandStatus";
