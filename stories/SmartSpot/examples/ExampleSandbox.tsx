import React from "react";
import clsx from "clsx";
import { ErrorStsIcon84 } from "@sberbusiness/icons-next";
import { ESmartSpotAnimation, SmartSpot } from "@sberbusiness/triplex-next";
import {
    DEFAULT_BLUR,
    DEFAULT_BREATHING_DURATION,
    DEFAULT_BREATHING_SCALE,
    SPOTS,
    type ISpotBreathingStyle,
} from "./spots";
import styles from "./ExampleSandbox.module.less";
import spotStyles from "./Spots.module.less";

interface ISpotOffset {
    x: number;
    y: number;
    rotation: number;
}

interface ISpotDrag {
    pointerId: number;
    startX: number;
    startY: number;
    offset: ISpotOffset;
}

const INITIAL_OFFSETS = Object.fromEntries(
    SPOTS.map(({ className, rotation }) => [className, { x: 0, y: 0, rotation }]),
);
const INITIAL_MOVEMENT_DURATIONS = Object.fromEntries(SPOTS.map(({ className, duration }) => [className, duration]));

const readSpotFrames = (spot: Element) => {
    const effect = spot.getAnimations()[0]?.effect;
    if (!(effect instanceof KeyframeEffect)) {
        return;
    }

    return effect.getKeyframes().map((frame) => ({
        progress: frame.computedOffset,
        left: parseFloat(String(frame.left)),
        bottom: parseFloat(String(frame.bottom)),
        width: parseFloat(String(frame.width)),
        height: parseFloat(String(frame.height)),
        opacity: Math.round(Number(frame.opacity ?? 1) * 100),
        rotation: parseFloat(String(frame.rotate ?? 0)),
    }));
};

export const ExampleSandbox = () => {
    const [blur, setBlur] = React.useState(DEFAULT_BLUR);
    const [movementDurations, setMovementDurations] = React.useState(INITIAL_MOVEMENT_DURATIONS);
    const [breathingDurations, setBreathingDurations] = React.useState<Partial<Record<string, number>>>({});
    const [breathingScales, setBreathingScales] = React.useState<Partial<Record<string, number>>>({});
    const [offsets, setOffsets] = React.useState(INITIAL_OFFSETS);
    const [draggedSpot, setDraggedSpot] = React.useState<string>();
    const [spotFrames, setSpotFrames] = React.useState<ReturnType<typeof readSpotFrames>[]>([]);
    const dragRef = React.useRef<ISpotDrag | null>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const frame = requestAnimationFrame(() => {
            const spots = Array.from(containerRef.current?.children ?? []).slice(0, SPOTS.length);
            setSpotFrames(spots.map(readSpotFrames));
        });
        return () => cancelAnimationFrame(frame);
    }, []);

    React.useLayoutEffect(() => {
        // Движение и дыхание используют одну временную шкалу CSS-анимаций.
        containerRef.current?.getAnimations({ subtree: true }).forEach((animation) => {
            animation.currentTime = 0;
        });
    }, [movementDurations, breathingDurations]);

    const positionedFrames = spotFrames.flatMap((frames, index) => {
        if (!frames) {
            return [];
        }

        const { className } = SPOTS[index];
        const { x, y, rotation } = offsets[className];
        const shiftedFrames = frames.map((frame) => ({
            ...frame,
            left: Number((frame.left + x).toFixed(2)),
            bottom: Number((frame.bottom - y).toFixed(2)),
            rotation: Number((frame.rotation + rotation).toFixed(2)),
        }));

        const duration = movementDurations[className];
        return [{ number: index + 1, frames: shiftedFrames, duration }];
    });

    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>, spot: string) => {
        if (event.pointerType !== "mouse" || event.button !== 0 || dragRef.current) {
            return;
        }

        event.currentTarget.setPointerCapture(event.pointerId);
        dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            offset: offsets[spot],
        };
        setDraggedSpot(spot);
    };

    const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>, spot: string) => {
        const drag = dragRef.current;
        if (drag?.pointerId !== event.pointerId) {
            return;
        }

        const offset = {
            x: drag.offset.x + event.clientX - drag.startX,
            y: drag.offset.y + event.clientY - drag.startY,
        };
        setOffsets((current) => ({ ...current, [spot]: { ...current[spot], ...offset } }));
    };

    const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
        if (dragRef.current?.pointerId === event.pointerId) {
            dragRef.current = null;
            setDraggedSpot(undefined);
        }
    };

    const changeRotation = (spot: string, rotation: number) => {
        setOffsets((current) => ({ ...current, [spot]: { ...current[spot], rotation } }));
    };

    const controls = [
        {
            title: "Поворот",
            min: -180,
            max: 180,
            step: 1,
            getValue: (spot: string) => offsets[spot].rotation,
            format: (value: number) => `${value}°`,
            change: changeRotation,
        },
        {
            title: "Длительность движения",
            min: 1000,
            max: 20000,
            step: 500,
            getValue: (spot: string) => movementDurations[spot],
            format: (value: number) => `${value} мс`,
            change: (spot: string, value: number) => setMovementDurations((current) => ({ ...current, [spot]: value })),
        },
        {
            title: "Длительность дыхания",
            min: 1000,
            max: 20000,
            step: 500,
            getValue: (spot: string) => breathingDurations[spot] ?? DEFAULT_BREATHING_DURATION,
            format: (value: number) => `${value} мс`,
            change: (spot: string, value: number) =>
                setBreathingDurations((current) => ({ ...current, [spot]: value })),
        },
        {
            title: "Масштаб дыхания",
            min: 0,
            max: 50,
            step: 1,
            getValue: (spot: string) => breathingScales[spot] ?? DEFAULT_BREATHING_SCALE,
            format: (value: number) => `±${value}%`,
            change: (spot: string, value: number) => setBreathingScales((current) => ({ ...current, [spot]: value })),
        },
    ];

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
            <button type="button" onClick={() => setOffsets(INITIAL_OFFSETS)}>
                Сбросить положение и поворот
            </button>
            <div className={styles.layout}>
                <div className={styles.preview}>
                    <div className={clsx(spotStyles.spotContainer, styles.sandboxContainer)} ref={containerRef}>
                        {SPOTS.map(({ className: spot }) => {
                            const { x, y, rotation } = offsets[spot];
                            const breathingDuration = breathingDurations[spot] ?? DEFAULT_BREATHING_DURATION;
                            const breathingScale = breathingScales[spot] ?? DEFAULT_BREATHING_SCALE;
                            const breathingStyle: ISpotBreathingStyle = {
                                animationDuration: `${breathingDuration}ms`,
                                "--smart-spot-example-breathing-amplitude": breathingScale / 100,
                            };

                            return (
                                <div
                                    key={spot}
                                    className={clsx(spot, styles.interactiveSpot)}
                                    style={{
                                        animationDuration: `${movementDurations[spot]}ms`,
                                        translate: `${x}px ${y}px`,
                                        transform: `rotate(${rotation}deg)`,
                                    }}
                                    data-dragging={draggedSpot === spot || undefined}
                                    onPointerDown={(event) => handlePointerDown(event, spot)}
                                    onPointerMove={(event) => handlePointerMove(event, spot)}
                                    onPointerUp={handlePointerEnd}
                                    onPointerCancel={handlePointerEnd}
                                    onLostPointerCapture={handlePointerEnd}
                                >
                                    <SmartSpot
                                        animation={ESmartSpotAnimation.NONE}
                                        blur={blur}
                                        className={clsx(spotStyles.figure, spotStyles.gradientFigure)}
                                        style={breathingStyle}
                                    />
                                </div>
                            );
                        })}
                        <ErrorStsIcon84 className={styles.statusIcon} />
                    </div>
                    <div className={styles.controls}>
                        {controls.map(({ title, min, max, step, getValue, format, change }) => (
                            <fieldset key={title} className={styles.controlGroup}>
                                <legend>{title}</legend>
                                {SPOTS.map(({ className: spot }, index) => {
                                    const value = getValue(spot);
                                    return (
                                        <label key={spot}>
                                            Пятно {index + 1} · {format(value)}
                                            <input
                                                type="range"
                                                min={min}
                                                max={max}
                                                step={step}
                                                value={value}
                                                aria-label={`${title} пятна ${index + 1}`}
                                                aria-valuetext={format(value)}
                                                onChange={(event) => change(spot, event.currentTarget.valueAsNumber)}
                                            />
                                        </label>
                                    );
                                })}
                            </fieldset>
                        ))}
                    </div>
                </div>
                <table className={styles.frameTable}>
                    <thead>
                        <tr>
                            <th scope="col">Пятно</th>
                            <th scope="col">Время, мс</th>
                            <th scope="col">Слева, px</th>
                            <th scope="col">Снизу, px</th>
                            <th scope="col">Ш × В, px</th>
                            <th scope="col">Непрозр., %</th>
                            <th scope="col">Поворот, °</th>
                        </tr>
                    </thead>
                    {positionedFrames.map(({ number, frames, duration }) => (
                        <tbody key={number}>
                            {frames.map(({ progress, left, bottom, width, height, opacity, rotation }, index) => (
                                <tr key={progress}>
                                    {index === 0 && (
                                        <th scope="rowgroup" rowSpan={frames.length}>
                                            {number}
                                        </th>
                                    )}
                                    <td>{Math.round(progress * duration)}</td>
                                    <td>{left}</td>
                                    <td>{bottom}</td>
                                    <td>
                                        {width} × {height}
                                    </td>
                                    <td>{opacity}</td>
                                    <td>{rotation}</td>
                                </tr>
                            ))}
                        </tbody>
                    ))}
                </table>
            </div>
        </>
    );
};
