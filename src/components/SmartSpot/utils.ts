import { BREATHING_PRESET, DRIFT_PRESET } from "./consts";
import { ESmartSpotAnimation } from "./enums";
import type { ISmartSpotComboKeyframe } from "./types";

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
    /** Дистанция движения (радиус по горизонтали), px. */
    distance?: number;
    /** Длительность одного цикла, мс. */
    duration?: number;
}

/** Доля пройденного цикла в момент t, 0..1. Для неположительного периода — 0. */
const getCycleProgress = (t: number, period: number): number => (period > 0 ? (t % period) / period : 0);

/** Интерполирует положение и размер между соседними кадрами, включая переход от последнего кадра к первому. */
export const getSmartSpotComboFrame = (
    keyframes: readonly ISmartSpotComboKeyframe[],
    t: number,
    period: number,
): ISmartSpotComboKeyframe => {
    const position = getCycleProgress(t, period) * keyframes.length;
    const index = Math.floor(position);
    const start = keyframes[index];
    const end = keyframes[(index + 1) % keyframes.length];
    const progress = position - index;
    const interpolate = (from: number, to: number) => from + (to - from) * progress;

    return {
        left: interpolate(start.left, end.left),
        bottom: interpolate(start.bottom, end.bottom),
        width: interpolate(start.width, end.width),
        height: interpolate(start.height, end.height),
    };
};

/**
 * Длительность цикла анимации, мс: переданная или значение пресета. Для None — 0.
 */
export const getSmartSpotDuration = (animation: ESmartSpotAnimation, duration?: number): number => {
    switch (animation) {
        case ESmartSpotAnimation.DRIFT:
        case ESmartSpotAnimation.COMBO:
            return duration ?? DRIFT_PRESET.duration;
        case ESmartSpotAnimation.BREATHING:
            return duration ?? BREATHING_PRESET.duration;
        default:
            return 0;
    }
};

/**
 * Возвращает кадр анимации в момент t (мс).
 * Drift двигает фигуру по эллипсу, Breathing меняет её масштаб, Combo выполняет оба действия за один цикл.
 * None возвращает статичный кадр.
 * distance и duration переопределяют значения пресета; пропорции эллипса сохраняются.
 */
export const getSmartSpotFrame = (
    animation: ESmartSpotAnimation,
    t: number,
    { distance, duration }: ISmartSpotMotion = {},
): ISmartSpotFrame => {
    const progress = getCycleProgress(t, getSmartSpotDuration(animation, duration));
    const frame: ISmartSpotFrame = { x: 0, y: 0, scale: 1 };

    if (animation === ESmartSpotAnimation.DRIFT || animation === ESmartSpotAnimation.COMBO) {
        const { ratioY, startAngle, direction } = DRIFT_PRESET;
        const radiusX = distance ?? DRIFT_PRESET.distance;
        // Ось y направлена вниз, поэтому положительное direction — движение по часовой стрелке на экране.
        const theta = startAngle + direction * 2 * Math.PI * progress;

        frame.x = Math.cos(theta) * radiusX;
        frame.y = Math.sin(theta) * radiusX * ratioY;
    }

    if (animation === ESmartSpotAnimation.BREATHING || animation === ESmartSpotAnimation.COMBO) {
        const { minScale, maxScale } = BREATHING_PRESET;
        // Треугольная волна 0 → 1 → 0: первая половина цикла — рост, вторая — уменьшение.
        const wave = 1 - Math.abs(2 * progress - 1);

        frame.scale = minScale + (maxScale - minScale) * wave;
    }

    return frame;
};
