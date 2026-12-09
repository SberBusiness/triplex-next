import type { CSSProperties } from "react";
import styles from "./Spots.module.less";

export const SPOTS = [
    { className: styles.firstSpot, duration: 15000, rotation: 0 },
    { className: styles.secondSpot, duration: 20000, rotation: 10 },
    { className: styles.thirdSpot, duration: 13000, rotation: 0 },
];

export const DEFAULT_BLUR = 60;
export const DEFAULT_BREATHING_DURATION = 10000;
export const DEFAULT_BREATHING_SCALE = 10;

export interface ISpotBreathingStyle extends CSSProperties {
    "--smart-spot-example-breathing-amplitude": number;
}

export interface ISpotPosition {
    x: number;
    y: number;
}

interface ISpotMovementStyle extends CSSProperties {
    "--triplex-next-runtime-SmartSpotSandbox-Rotation": string;
}

export const getSpotBreathingStyle = (duration: number, scale: number): ISpotBreathingStyle => ({
    animationDuration: `${duration}ms`,
    "--smart-spot-example-breathing-amplitude": scale / 100,
});

export const getSpotMovementStyle = (
    duration: number,
    rotation: number,
    position?: ISpotPosition,
): ISpotMovementStyle => ({
    animationDuration: `${duration}ms`,
    translate: `${position?.x ?? 0}px ${position?.y ?? 0}px`,
    "--triplex-next-runtime-SmartSpotSandbox-Rotation": `${rotation}deg`,
});
