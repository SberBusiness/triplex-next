import React from "react";
import { SpotSandbox } from "./ExampleSandbox";
import { STATUS_TRACKER_BLUR, STATUS_TRACKER_SPOTS } from "./statusTrackerSpots";
import styles from "./ExampleSandbox.module.less";

export const ExampleSandboxStatusTracker = () => (
    <SpotSandbox
        spots={STATUS_TRACKER_SPOTS}
        containerClassName={styles.statusTrackerContainer}
        verticalEdge="top"
        defaultBlur={STATUS_TRACKER_BLUR}
    />
);
