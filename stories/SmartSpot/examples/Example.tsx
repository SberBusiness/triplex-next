import React from "react";
import { ESmartSpotAnimation, SmartSpot, type ISmartSpotComboKeyframe } from "@sberbusiness/triplex-next";
import styles from "./Example.module.less";

const FIRST_SPOT_KEYFRAMES: readonly ISmartSpotComboKeyframe[] = [
    { left: 166, bottom: 127, width: 385, height: 338 },
    { left: 385, bottom: 185, width: 385, height: 338 },
    { left: 284, bottom: 122, width: 334, height: 304 },
];

const SECOND_SPOT_KEYFRAMES: readonly ISmartSpotComboKeyframe[] = [
    { left: 61, bottom: 274, width: 297, height: 138 },
    { left: 121, bottom: 144, width: 364, height: 204 },
    { left: 175, bottom: 230, width: 323, height: 234 },
];

const THIRD_SPOT_KEYFRAMES: readonly ISmartSpotComboKeyframe[] = [
    { left: 281, bottom: 265, width: 522, height: 316 },
    { left: 44, bottom: 167, width: 562, height: 362 },
    { left: 121, bottom: 232, width: 643, height: 325 },
];

export const Example = () => {
    const [blur, setBlur] = React.useState(60);

    return (
        <>
            <label>
                Размытие · {blur} px
                <input
                    type="range"
                    min={0}
                    max={300}
                    value={blur}
                    aria-label="Размытие"
                    aria-valuetext={`${blur} px`}
                    onChange={(event) => setBlur(event.currentTarget.valueAsNumber)}
                />
            </label>
            <div className={styles.container}>
                <SmartSpot
                    animation={ESmartSpotAnimation.COMBO}
                    duration={6000}
                    comboKeyframes={FIRST_SPOT_KEYFRAMES}
                    blur={blur}
                    className={styles.figure}
                />
                <SmartSpot
                    animation={ESmartSpotAnimation.COMBO}
                    duration={6000}
                    comboKeyframes={SECOND_SPOT_KEYFRAMES}
                    blur={blur}
                    className={styles.figure}
                />
                <SmartSpot
                    animation={ESmartSpotAnimation.COMBO}
                    duration={6000}
                    comboKeyframes={THIRD_SPOT_KEYFRAMES}
                    blur={blur}
                    className={styles.figure}
                />
            </div>
        </>
    );
};
