import React, { useCallback, useEffect, useRef } from "react";
import clsx from "clsx";
import { EStatusType } from "../../../enums/EStatusType";
import { setForwardedRef } from "../../../helpers/setForwardedRef";
import { ESmartSpotAnimation, SmartSpot } from "../../SmartSpot";
import styles from "../styles/IslandStatusBackground.module.less";

interface IIslandStatusBackgroundProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    type: EStatusType;
}

interface ISpotsStyle extends React.CSSProperties {
    "--triplex-next-runtime-IslandStatus-Spots_Width": string;
    "--triplex-next-runtime-IslandStatus-Spots_Height": string;
}

const TYPE_TO_CLASS_NAME_MAP: Record<EStatusType, string> = {
    [EStatusType.DRAFT]: styles.draft,
    [EStatusType.WAITING]: styles.waiting,
    [EStatusType.WARNING]: styles.warning,
    [EStatusType.REJECTED]: styles.rejected,
    [EStatusType.APPROVED]: styles.approved,
};

const SPOT_CLASS_NAMES = [styles.firstSpot, styles.secondSpot, styles.thirdSpot];
const SPOT_BACKGROUND = "var(--triplex-next-runtime-IslandStatus-Spot_Background)";

const SPOTS_WIDTH = 800;
const SPOTS_HEIGHT = 400;
const SPOTS_STYLE: ISpotsStyle = {
    "--triplex-next-runtime-IslandStatus-Spots_Width": `${SPOTS_WIDTH}px`,
    "--triplex-next-runtime-IslandStatus-Spots_Height": `${SPOTS_HEIGHT}px`,
};

/** Декоративный фон из трёх пятен. */
export const IslandStatusBackground = React.forwardRef<HTMLDivElement, IIslandStatusBackgroundProps>(
    ({ type, className, ...rest }, forwardedRef) => {
        const backgroundRef = useRef<HTMLDivElement | null>(null);
        const spotsRef = useRef<HTMLDivElement>(null);

        const setBackgroundRef = useCallback(
            (element: HTMLDivElement | null) => {
                backgroundRef.current = element;
                setForwardedRef(forwardedRef, element);
            },
            [forwardedRef],
        );

        useEffect(() => {
            const spots = spotsRef.current;
            const background = backgroundRef.current;

            if (!spots || !background) {
                return;
            }

            const observer = new ResizeObserver((entries) => {
                const { width, height } = entries[0].contentRect;

                spots.style.setProperty(
                    "--triplex-next-runtime-IslandStatus-Spots_Scale",
                    `${width / SPOTS_WIDTH} ${height / SPOTS_HEIGHT}`,
                );
            });

            observer.observe(background);
            return () => observer.disconnect();
        }, []);

        return (
            <div
                className={clsx(styles.background, TYPE_TO_CLASS_NAME_MAP[type], className)}
                {...rest}
                ref={setBackgroundRef}
                aria-hidden="true"
            >
                <div className={styles.spots} ref={spotsRef} style={SPOTS_STYLE}>
                    {SPOT_CLASS_NAMES.map((spotClassName) => (
                        <div className={clsx(styles.spotContainer, spotClassName)} key={spotClassName}>
                            <SmartSpot
                                animation={ESmartSpotAnimation.NONE}
                                blur={60}
                                className={styles.spot}
                                color={SPOT_BACKGROUND}
                            />
                        </div>
                    ))}
                </div>
            </div>
        );
    },
);

IslandStatusBackground.displayName = "IslandStatusBackground";
