import { BREATHING_PRESET, DRIFT_PRESET } from "./consts";
import { ESmartSpotAnimation } from "./enums";

/** Кадр анимации: сдвиг и масштаб фигуры. */
export interface ISmartSpotFrame {
    /** Сдвиг фигуры по горизонтали, px. */
    x: number;
    /** Сдвиг фигуры по вертикали, px. */
    y: number;
    /** Масштаб фигуры. */
    scale: number;
}

/** Параметры движения, переопределяющие значения пресета. */
export interface ISmartSpotMotion {
    /** Дистанция движения (радиус по горизонтали, по вертикали - вдвое меньше), px. */
    distance?: number;
    /** Длительность одного цикла анимации, мс. */
    duration?: number;
}

/** Какая доля цикла (period) пройдена в момент времени t, [0; 1]. */
const getCycleProgress = (t: number, period: number): number => (period > 0 ? (t % period) / period : 0);

/**
 * Длительность цикла анимации, мс.
 */
export const getSmartSpotDuration = (animation: ESmartSpotAnimation, duration?: number): number => {
    switch (animation) {
        case ESmartSpotAnimation.DRIFT:
            return duration ?? DRIFT_PRESET.duration;
        case ESmartSpotAnimation.BREATHING:
            return duration ?? BREATHING_PRESET.duration;
        default:
            return 0;
    }
};

/**
 * Возвращает кадр анимации в момент времени t, мс.
 */
export const getSmartSpotFrame = (
    animation: ESmartSpotAnimation,
    t: number,
    { distance, duration }: ISmartSpotMotion = {},
): ISmartSpotFrame => {
    const progress = getCycleProgress(t, getSmartSpotDuration(animation, duration));

    switch (animation) {
        case ESmartSpotAnimation.DRIFT: {
            const radiusX = distance ?? DRIFT_PRESET.distance;
            const radiusY = radiusX / 2;

            // Текущий угол фазы движения на данном кадре, отсчитывается от нижней точки эллипса.
            const angle = 2 * Math.PI * progress;

            return { x: Math.sin(angle) * radiusX, y: Math.cos(angle) * radiusY, scale: 1 };
        }
        case ESmartSpotAnimation.BREATHING: {
            const { minScale, maxScale } = BREATHING_PRESET;

            // Размер фигуры до середины цикла растет, после — уменьшается.
            const wave = 1 - Math.abs(2 * progress - 1);

            return { x: 0, y: 0, scale: minScale + (maxScale - minScale) * wave };
        }
        default:
            return { x: 0, y: 0, scale: 1 };
    }
};
