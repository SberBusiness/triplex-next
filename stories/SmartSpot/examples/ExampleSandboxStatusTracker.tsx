import React from "react";
import { SpotSandbox } from "./ExampleSandbox";
import styles from "./ExampleSandbox.module.less";
import spotStyles from "./Spots.module.less";

const MOVEMENT_DURATION = 6000;
const STATUS_TRACKER_BREATHING = { duration: MOVEMENT_DURATION, scale: 4 };

const FIRST_SPOT_START = { left: -6, verticalPosition: -102, width: 255, height: 265 };
const FIRST_SPOT_FRAMES = [
    { progress: 0, ...FIRST_SPOT_START },
    { progress: 0.12, left: 44, verticalPosition: -105, width: 234, height: 244 },
    { progress: 0.54, left: 111, verticalPosition: -36, width: 227, height: 237 },
    { progress: 1, ...FIRST_SPOT_START },
].map((frame) => ({ ...frame, opacity: 100, rotation: 0 }));

const SECOND_SPOT_START = { left: 186, verticalPosition: 8, rotation: 0 };
const SECOND_SPOT_FRAMES = [
    { progress: 0, ...SECOND_SPOT_START },
    { progress: 0.12, left: 156, verticalPosition: 10, rotation: 0 },
    { progress: 0.54, left: 71, verticalPosition: 33, rotation: -16, opacity: 80 },
    { progress: 1, ...SECOND_SPOT_START },
].map((frame) => ({ width: 188, height: 125, opacity: 100, ...frame }));

const THIRD_SPOT_START = { left: 166, verticalPosition: -127, width: 235, height: 235 };
const THIRD_SPOT_FRAMES = [
    { progress: 0, ...THIRD_SPOT_START },
    { progress: 0.12, left: 135, verticalPosition: -118, width: 205, height: 205 },
    { progress: 0.54, left: -23, verticalPosition: -80, width: 385, height: 299, opacity: 75 },
    { progress: 1, ...THIRD_SPOT_START },
].map((frame) => ({ opacity: 100, rotation: 0, ...frame }));

const STATUS_TRACKER_SPOTS = [
    {
        className: spotStyles.statusTrackerFirstSpot,
        duration: MOVEMENT_DURATION,
        rotation: 0,
        frames: FIRST_SPOT_FRAMES,
        breathing: STATUS_TRACKER_BREATHING,
    },
    {
        className: spotStyles.statusTrackerSecondSpot,
        duration: MOVEMENT_DURATION,
        rotation: 55,
        frames: SECOND_SPOT_FRAMES,
        breathing: STATUS_TRACKER_BREATHING,
    },
    {
        className: spotStyles.statusTrackerThirdSpot,
        duration: MOVEMENT_DURATION,
        rotation: 0,
        frames: THIRD_SPOT_FRAMES,
        breathing: STATUS_TRACKER_BREATHING,
    },
];

export const ExampleSandboxStatusTracker = () => (
    <SpotSandbox
        spots={STATUS_TRACKER_SPOTS}
        containerClassName={styles.statusTrackerContainer}
        verticalEdge="top"
        defaultBlur={75}
    />
);
