import React, { useEffect, useRef } from "react";
import clsx from "clsx";
import { DEFAULT_BLUR } from "./consts";
import { ESmartSpotAnimation, ESmartSpotShape } from "./enums";
import { getSmartSpotDuration, getSmartSpotFrame } from "./utils";
import { useLatestRef } from "../../utils/refs";
import styles from "./styles/SmartSpot.module.less";

/** Свойства компонента SmartSpot. */
export interface ISmartSpotProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "color" | "style"> {
    /** Определяет токен заливки фигуры. */
    color?: React.CSSProperties["backgroundColor"];
    /** Пресет анимации. */
    animation?: ESmartSpotAnimation;
    /** Размытие фигуры, px. */
    blur?: number;
    /** Отклонение масштаба от базового значения для анимации Breathing, доли единицы. */
    breathingAmplitude?: number;
    /** Дистанция движения фигуры (радиус эллипса по горизонтали) для анимации Drift, px. */
    driftDistance?: number;
    /** Длительность одного цикла анимации, мс. Смена значения не перезапускает анимацию. */
    duration?: number;
    /** Форма пятна. */
    shape?: ESmartSpotShape;
}

interface ISmartSpotStyle extends React.CSSProperties {
    "--triplex-next-runtime-SmartSpot-Blur": string;
    "--triplex-next-runtime-SmartSpot-Color"?: string;
}

/** Отдельная декоративная фигура с настраиваемым цветом, размытием и анимацией. */
export const SmartSpot = React.forwardRef<HTMLDivElement, ISmartSpotProps>(
    (
        {
            animation = ESmartSpotAnimation.DRIFT,
            blur = DEFAULT_BLUR,
            breathingAmplitude,
            driftDistance,
            duration,
            shape = ESmartSpotShape.CIRCLE,
            className,
            color,
            ...rest
        },
        ref,
    ) => {
        // Элемент, обновляющий смещения и масштаба фигуры по кадрам анимации
        const moveRef = useRef<HTMLDivElement>(null);
        const breathingAmplitudeRef = useLatestRef(breathingAmplitude);
        const driftDistanceRef = useLatestRef(driftDistance);
        const durationRef = useLatestRef(duration);

        const classNames = clsx(styles.smartSpot, styles[shape], className);

        useEffect(() => {
            const move = moveRef.current;

            if (!move) {
                return undefined;
            }

            const applyFrame = (t: number) => {
                // Кадр анимации в момент времени t, мс: сдвиг по осям и масштаб фигуры
                const frame = getSmartSpotFrame(animation, t, {
                    breathingAmplitude: breathingAmplitudeRef.current,
                    driftDistance: driftDistanceRef.current,
                    duration: durationRef.current,
                });

                move.style.setProperty("--triplex-next-runtime-SmartSpot-Move_X", `${frame.x}px`);
                move.style.setProperty("--triplex-next-runtime-SmartSpot-Move_Y", `${frame.y}px`);
                move.style.setProperty("--triplex-next-runtime-SmartSpot-Spot_Scale", String(frame.scale));
            };

            applyFrame(0);

            if (animation === ESmartSpotAnimation.NONE) {
                return undefined;
            }

            // Цикл анимации
            let progress = 0;
            let lastTime = performance.now();
            let rafId = requestAnimationFrame(function tick(now) {
                const period = getSmartSpotDuration(animation, durationRef.current);

                if (period > 0) {
                    // Какая доля цикла пройдена в момент времени now, [0; 1]
                    progress = (progress + Math.max(0, now - lastTime) / period) % 1;
                }

                lastTime = now;
                // Текущий кадр анимации, мс: доля цикла * длительность цикла
                applyFrame(progress * period);
                // Планирует следующий кадр анимации, если цикл не закончился
                rafId = requestAnimationFrame(tick);
            });

            return () => cancelAnimationFrame(rafId);
        }, [animation, breathingAmplitudeRef, driftDistanceRef, durationRef]);

        const rootStyle: ISmartSpotStyle = {
            "--triplex-next-runtime-SmartSpot-Blur": `${blur}px`,
            "--triplex-next-runtime-SmartSpot-Color": color,
        };

        return (
            <div className={classNames} {...rest} style={rootStyle} ref={ref} aria-hidden="true">
                <div className={styles.move} ref={moveRef}>
                    <span className={styles.spot} />
                </div>
            </div>
        );
    },
);

SmartSpot.displayName = "SmartSpot";
