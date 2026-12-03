import React from "react";
import { ErrorStsIcon84 } from "@sberbusiness/icons-next";
import { ESmartSpotAnimation, SmartSpot } from "@sberbusiness/triplex-next";
import styles from "./Example.module.less";

const SPOTS = [styles.firstSpot, styles.secondSpot, styles.thirdSpot];
const DEFAULT_MOVEMENT_DURATION = 13000;
const DEFAULT_BREATHING_DURATION = 13000;
const DEFAULT_BREATHING_SCALE = 10;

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

interface ISpotStyle extends React.CSSProperties {
    "--smart-spot-example-shift-x": string;
    "--smart-spot-example-shift-y": string;
    "--smart-spot-example-rotation": string;
    "--smart-spot-example-breathing-scale": number;
}

const INITIAL_OFFSET: ISpotOffset = { x: 0, y: 0, rotation: 0 };
const ARROW_OFFSETS: Partial<Record<string, Pick<ISpotOffset, "x" | "y">>> = {
    ArrowLeft: { x: -10, y: 0 },
    ArrowRight: { x: 10, y: 0 },
    ArrowUp: { x: 0, y: -10 },
    ArrowDown: { x: 0, y: 10 },
};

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

export const Example = () => {
    const [blur, setBlur] = React.useState(0);
    const [movementDurations, setMovementDurations] = React.useState<Partial<Record<string, number>>>({});
    const [breathingDurations, setBreathingDurations] = React.useState<Partial<Record<string, number>>>({
        [styles.firstSpot]: 11000,
        [styles.thirdSpot]: 16000,
    });
    const [breathingScales, setBreathingScales] = React.useState<Partial<Record<string, number>>>({
        [styles.secondSpot]: 5,
    });
    const [offsets, setOffsets] = React.useState<Partial<Record<string, ISpotOffset>>>({});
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

    React.useEffect(() => {
        const elements = containerRef.current?.children;
        SPOTS.forEach((spot, index) => {
            const duration = movementDurations[spot] ?? DEFAULT_MOVEMENT_DURATION;
            elements?.[index]?.getAnimations()[0]?.updatePlaybackRate(DEFAULT_MOVEMENT_DURATION / duration);
        });
    }, [movementDurations]);

    const positionedFrames = spotFrames.flatMap((frames, index) => {
        if (!frames) {
            return [];
        }

        const { x, y, rotation } = offsets[SPOTS[index]] ?? INITIAL_OFFSET;
        const shiftedFrames = frames.map((frame) => ({
            ...frame,
            left: Number((frame.left + x).toFixed(2)),
            bottom: Number((frame.bottom - y).toFixed(2)),
            rotation: Number((frame.rotation + rotation).toFixed(2)),
        }));

        const duration = movementDurations[SPOTS[index]] ?? DEFAULT_MOVEMENT_DURATION;
        return [{ number: index + 1, frames: shiftedFrames, duration }];
    });

    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>, spot: string) => {
        if (event.button !== 0 || dragRef.current) {
            return;
        }

        event.currentTarget.setPointerCapture(event.pointerId);
        dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            offset: offsets[spot] ?? INITIAL_OFFSET,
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
        setOffsets((current) => ({ ...current, [spot]: { ...(current[spot] ?? INITIAL_OFFSET), ...offset } }));
    };

    const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
        if (dragRef.current?.pointerId === event.pointerId) {
            dragRef.current = null;
            setDraggedSpot(undefined);
        }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>, spot: string) => {
        const step = ARROW_OFFSETS[event.key];
        if (!step) {
            return;
        }

        event.preventDefault();
        setOffsets((current) => {
            const offset = current[spot] ?? INITIAL_OFFSET;
            const nextOffset = { ...offset, x: offset.x + step.x, y: offset.y + step.y };
            return { ...current, [spot]: nextOffset };
        });
    };

    const changeRotation = (spot: string, rotation: number) => {
        setOffsets((current) => ({ ...current, [spot]: { ...(current[spot] ?? INITIAL_OFFSET), rotation } }));
    };

    const controls = [
        {
            title: "Поворот",
            min: -180,
            max: 180,
            step: 1,
            getValue: (spot: string) => offsets[spot]?.rotation ?? 0,
            format: (value: number) => `${value}°`,
            change: changeRotation,
        },
        {
            title: "Длительность движения",
            min: 1000,
            max: 20000,
            step: 500,
            getValue: (spot: string) => movementDurations[spot] ?? DEFAULT_MOVEMENT_DURATION,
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
            <button type="button" onClick={() => setOffsets({})}>
                Сбросить положение и поворот
            </button>
            <div className={styles.layout}>
                <div className={styles.preview}>
                    <div className={styles.container} ref={containerRef}>
                        {SPOTS.map((spot, index) => {
                            const { x, y, rotation } = offsets[spot] ?? INITIAL_OFFSET;
                            const breathingDuration = breathingDurations[spot] ?? DEFAULT_BREATHING_DURATION;
                            const breathingScale = breathingScales[spot] ?? DEFAULT_BREATHING_SCALE;
                            const style: ISpotStyle = {
                                "--smart-spot-example-shift-x": `${x}px`,
                                "--smart-spot-example-shift-y": `${y}px`,
                                "--smart-spot-example-rotation": `${rotation}deg`,
                                "--smart-spot-example-breathing-scale": breathingScale / DEFAULT_BREATHING_SCALE,
                            };

                            return (
                                <div
                                    key={spot}
                                    className={spot}
                                    style={style}
                                    role="group"
                                    tabIndex={0}
                                    aria-label={`Пятно ${index + 1}`}
                                    aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
                                    data-dragging={draggedSpot === spot || undefined}
                                    onPointerDown={(event) => handlePointerDown(event, spot)}
                                    onPointerMove={(event) => handlePointerMove(event, spot)}
                                    onPointerUp={handlePointerEnd}
                                    onPointerCancel={handlePointerEnd}
                                    onLostPointerCapture={handlePointerEnd}
                                    onKeyDown={(event) => handleKeyDown(event, spot)}
                                >
                                    <SmartSpot
                                        animation={ESmartSpotAnimation.BREATHING}
                                        duration={breathingDuration}
                                        blur={blur}
                                        className={styles.figure}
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
                                {SPOTS.map((spot, index) => {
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
