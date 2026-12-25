/** Размытие фигуры по умолчанию, px. */
export const DEFAULT_BLUR = 60;

/** Пресет Drift: фигура движется по эллипсу. */
export interface ISmartSpotDriftPreset {
    /** Радиус эллипса по горизонтали, px. */
    distance: number;
    /** Длительность цикла, мс. */
    duration: number;
}

/** Пресет Breathing: масштаб фигуры пульсирует на месте. */
export interface ISmartSpotBreathingPreset {
    /** Длительность цикла (min → max → min), мс. */
    duration: number;
    /** Амплитуда в долях от стартового размера. */
    amplitude: number;
}

/** Пресет анимации Drift по умолчанию. */
export const DRIFT_PRESET: ISmartSpotDriftPreset = {
    distance: 50,
    duration: 6000,
};

/** Пресет анимации Breathing по умолчанию. */
export const BREATHING_PRESET: ISmartSpotBreathingPreset = {
    duration: 6000,
    amplitude: 0.1,
};
