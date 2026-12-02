import React from "react";
import clsx from "clsx";
import { mergeRefs, useLatestRef } from "../../utils/refs";
import { DEFAULT_BLUR } from "./consts";
import { ESmartSpotAnimation, ESmartSpotShape } from "./enums";
import type { ISmartSpotComboKeyframe } from "./types";
import { getSmartSpotComboFrame, getSmartSpotDuration, getSmartSpotFrame } from "./utils";
import styles from "./styles/SmartSpot.module.less";

/** Свойства компонента SmartSpot. */
export interface ISmartSpotProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "color"> {
    /** CSS-стили фигуры. backgroundColor переопределяет токен заливки фигуры. */
    style?: React.CSSProperties;
    /** Пресет анимации. По умолчанию ESmartSpotAnimation.DRIFT. */
    animation?: ESmartSpotAnimation;
    /** Размытие фигуры, px. По умолчанию 60. */
    blur?: number;
    /** Кадры Combo. Переходы между ними и возврат к первому кадру делят цикл поровну. */
    comboKeyframes?: readonly ISmartSpotComboKeyframe[];
    /** Горизонтальный радиус эллипса, px. Применяется в Drift и Combo без ключевых кадров. @default 50 */
    distance?: number;
    /** Длительность одного цикла анимации, мс. По умолчанию 6000. Смена значения не перезапускает анимацию. @default 6000 */
    duration?: number;
    /** Форма пятна. По умолчанию ESmartSpotShape.CIRCLE. */
    shape?: ESmartSpotShape;
}

interface ISmartSpotStyle extends React.CSSProperties {
    "--triplex-next-runtime-SmartSpot-Blur_Sigma": string;
    "--triplex-next-runtime-SmartSpot-Spot_Color"?: string;
}

const getComboFrameStyle = ({ left, bottom, width, height }: ISmartSpotComboKeyframe) => ({
    "--triplex-next-runtime-SmartSpot-Figure_Left": `${left}px`,
    "--triplex-next-runtime-SmartSpot-Figure_Bottom": `${bottom}px`,
    "--triplex-next-runtime-SmartSpot-Figure_Width": `${width}px`,
    "--triplex-next-runtime-SmartSpot-Figure_Height": `${height}px`,
});

/** Отдельная декоративная фигура с настраиваемым цветом, размытием и анимацией. */
export const SmartSpot = React.forwardRef<HTMLDivElement, ISmartSpotProps>(
    (
        {
            animation = ESmartSpotAnimation.DRIFT,
            blur = DEFAULT_BLUR,
            comboKeyframes,
            distance,
            duration,
            shape = ESmartSpotShape.CIRCLE,
            className,
            style,
            ...restProps
        },
        ref,
    ) => {
        const rootRef = React.useRef<HTMLDivElement | null>(null);
        const moveRef = React.useRef<HTMLDivElement>(null);
        const combinedRef = React.useMemo(() => mergeRefs(rootRef, ref), [ref]);
        const firstComboKeyframe = animation === ESmartSpotAnimation.COMBO ? comboKeyframes?.[0] : undefined;
        const hasComboKeyframes = firstComboKeyframe !== undefined;
        // Параметры читаются в каждом кадре, чтобы их смена сохраняла прогресс цикла.
        const comboKeyframesRef = useLatestRef(comboKeyframes);
        const distanceRef = useLatestRef(distance);
        const durationRef = useLatestRef(duration);

        React.useEffect(() => {
            const root = rootRef.current;
            const move = moveRef.current;

            if (!root || !move) {
                return undefined;
            }

            // Стили кадра обновляются без ререндера React.
            const applyFrame = (t: number, period: number) => {
                const keyframes = comboKeyframesRef.current;
                if (hasComboKeyframes && keyframes?.length) {
                    const frame = getSmartSpotComboFrame(keyframes, t, period);
                    for (const [name, value] of Object.entries(getComboFrameStyle(frame))) {
                        root.style.setProperty(name, value);
                    }
                    return;
                }

                const frame = getSmartSpotFrame(animation, t, {
                    distance: distanceRef.current,
                    duration: durationRef.current,
                });

                move.style.setProperty("--triplex-next-runtime-SmartSpot-Move_X", `${frame.x}px`);
                move.style.setProperty("--triplex-next-runtime-SmartSpot-Move_Y", `${frame.y}px`);
                move.style.setProperty("--triplex-next-runtime-SmartSpot-Spot_Scale", String(frame.scale));
            };

            applyFrame(0, 0);

            if (animation === ESmartSpotAnimation.NONE) {
                return undefined;
            }

            // Прогресс цикла (0..1) накапливается по кадрам, поэтому при смене duration движение продолжается
            // с текущей точки, а не перескакивает.
            let progress = 0;
            let lastTime = performance.now();
            let rafId = requestAnimationFrame(function tick(now) {
                const period = getSmartSpotDuration(animation, durationRef.current);

                if (period > 0) {
                    // Метка первого кадра может оказаться раньше performance.now() на момент запуска.
                    progress = (progress + Math.max(0, now - lastTime) / period) % 1;
                }
                lastTime = now;
                applyFrame(progress * period, period);
                rafId = requestAnimationFrame(tick);
            });

            return () => cancelAnimationFrame(rafId);
        }, [animation, comboKeyframesRef, distanceRef, durationRef, hasComboKeyframes]);

        const { backgroundColor, ...layoutStyle } = style ?? {};
        const rootStyle: ISmartSpotStyle = {
            ...layoutStyle,
            ...(firstComboKeyframe && getComboFrameStyle(firstComboKeyframe)),
            "--triplex-next-runtime-SmartSpot-Blur_Sigma": `${blur}px`,
            "--triplex-next-runtime-SmartSpot-Spot_Color": backgroundColor,
        };

        return (
            <div
                {...restProps}
                className={clsx(
                    styles.smartSpot,
                    styles[shape],
                    { [styles.comboKeyframes]: hasComboKeyframes },
                    className,
                )}
                style={rootStyle}
                ref={combinedRef}
                aria-hidden="true"
            >
                <div className={styles.move} ref={moveRef}>
                    <span className={styles.spot} />
                </div>
            </div>
        );
    },
);

SmartSpot.displayName = "SmartSpot";
