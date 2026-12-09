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

interface ISpotFrame {
    progress: number;
    left: number;
    verticalPosition: number;
    width: number;
    height: number;
    opacity: number;
    rotation: number;
}

interface ISandboxSpot {
    className: string;
    duration: number;
    rotation: number;
    offset?: Pick<ISpotOffset, "x" | "y">;
    frames?: ISpotFrame[];
    breathing?: false | { duration: number; scale: number };
}

interface ISpotMovementStyle extends React.CSSProperties {
    "--triplex-next-runtime-SmartSpotSandbox-Rotation": string;
}

interface ISpotSandboxProps {
    spots?: ISandboxSpot[];
    containerClassName?: string;
    verticalEdge?: "top" | "bottom";
    defaultBlur?: number;
}

const DEFAULT_BREATHING = { duration: DEFAULT_BREATHING_DURATION, scale: DEFAULT_BREATHING_SCALE };

const readSpotFrames = (spot: Element, verticalEdge: "top" | "bottom"): ISpotFrame[] | undefined => {
    const effect = spot.getAnimations()[0]?.effect;
    if (!(effect instanceof KeyframeEffect)) {
        return;
    }

    return effect.getKeyframes().map((frame) => ({
        progress: frame.computedOffset,
        left: parseFloat(String(frame.left)),
        verticalPosition: parseFloat(String(frame[verticalEdge])),
        width: parseFloat(String(frame.width)),
        height: parseFloat(String(frame.height)),
        opacity: Math.round(Number(frame.opacity ?? 1) * 100),
        rotation: parseFloat(String(frame.rotate ?? 0)),
    }));
};

export const SpotSandbox = ({
    spots = SPOTS,
    containerClassName,
    verticalEdge = "bottom",
    defaultBlur = DEFAULT_BLUR,
}: ISpotSandboxProps) => {
    const [blur, setBlur] = React.useState(defaultBlur);
    const [movementDurations, setMovementDurations] = React.useState(() =>
        Object.fromEntries(spots.map(({ className, duration }) => [className, duration])),
    );
    const [breathingDurations, setBreathingDurations] = React.useState<Partial<Record<string, number>>>({});
    const [breathingScales, setBreathingScales] = React.useState<Partial<Record<string, number>>>({});
    const [initialOffsets] = React.useState(() =>
        Object.fromEntries(
            spots.map(({ className, rotation, offset }) => [className, { x: 0, y: 0, ...offset, rotation }]),
        ),
    );
    const [offsets, setOffsets] = React.useState(initialOffsets);
    const [draggedSpot, setDraggedSpot] = React.useState<string>();
    const [spotFrames, setSpotFrames] = React.useState<ReturnType<typeof readSpotFrames>[]>([]);
    const dragRef = React.useRef<ISpotDrag | null>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const frame = requestAnimationFrame(() => {
            const spotElements = containerRef.current?.children;
            if (spotElements) {
                setSpotFrames(
                    spots.map(({ frames }, index) => frames ?? readSpotFrames(spotElements[index], verticalEdge)),
                );
            }
        });
        return () => cancelAnimationFrame(frame);
    }, [spots, verticalEdge]);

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

        const { className } = spots[index];
        const { x, y, rotation } = offsets[className];
        const verticalOffset = verticalEdge === "top" ? y : -y;
        const shiftedFrames = frames.map((frame) => ({
            ...frame,
            left: Number((frame.left + x).toFixed(2)),
            verticalPosition: Number((frame.verticalPosition + verticalOffset).toFixed(2)),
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

    const getBreathingDuration = ({ className, breathing }: ISandboxSpot) =>
        breathingDurations[className] ?? (breathing || DEFAULT_BREATHING).duration;
    const getBreathingScale = ({ className, breathing }: ISandboxSpot) =>
        breathingScales[className] ?? (breathing || DEFAULT_BREATHING).scale;

    const movementControls = [
        {
            title: "Поворот",
            min: -180,
            max: 180,
            step: 1,
            getValue: ({ className }: ISandboxSpot) => offsets[className].rotation,
            format: (value: number) => `${value}°`,
            change: changeRotation,
        },
        {
            title: "Длительность движения",
            min: 1000,
            max: 20000,
            step: 500,
            getValue: ({ className }: ISandboxSpot) => movementDurations[className],
            format: (value: number) => `${value} мс`,
            change: (spot: string, value: number) => setMovementDurations((current) => ({ ...current, [spot]: value })),
        },
    ];

    const breathingControls = [
        {
            title: "Длительность дыхания",
            min: 1000,
            max: 20000,
            step: 500,
            getValue: getBreathingDuration,
            format: (value: number) => `${value} мс`,
            change: (spot: string, value: number) =>
                setBreathingDurations((current) => ({ ...current, [spot]: value })),
        },
        {
            title: "Масштаб дыхания",
            min: 0,
            max: 50,
            step: 1,
            getValue: getBreathingScale,
            format: (value: number) => `±${value}%`,
            change: (spot: string, value: number) => setBreathingScales((current) => ({ ...current, [spot]: value })),
        },
    ];

    const numberedSpots = spots.map((spot, index) => ({ ...spot, number: index + 1 }));
    const breathingSpots = numberedSpots.filter(({ breathing }) => breathing !== false);
    const controls = [
        ...movementControls.map((control) => ({ ...control, controlSpots: numberedSpots })),
        ...breathingControls.map((control) => ({ ...control, controlSpots: breathingSpots })),
    ].filter(({ controlSpots }) => controlSpots.length > 0);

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
            <button type="button" onClick={() => setOffsets(initialOffsets)}>
                Сбросить положение и поворот
            </button>
            <div className={styles.layout}>
                <div className={styles.preview}>
                    <div
                        className={clsx(spotStyles.spotContainer, styles.sandboxContainer, containerClassName)}
                        ref={containerRef}
                    >
                        {spots.map((spotConfig) => {
                            const { className: spot, breathing } = spotConfig;
                            const { x, y, rotation } = offsets[spot];
                            const breathingStyle: ISpotBreathingStyle | undefined =
                                breathing === false
                                    ? undefined
                                    : {
                                          animationDuration: `${getBreathingDuration(spotConfig)}ms`,
                                          "--smart-spot-example-breathing-amplitude":
                                              getBreathingScale(spotConfig) / 100,
                                      };
                            const movementStyle: ISpotMovementStyle = {
                                animationDuration: `${movementDurations[spot]}ms`,
                                translate: `${x}px ${y}px`,
                                "--triplex-next-runtime-SmartSpotSandbox-Rotation": `${rotation}deg`,
                            };

                            return (
                                <div
                                    key={spot}
                                    className={clsx(spot, styles.interactiveSpot)}
                                    style={movementStyle}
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
                                        className={clsx(
                                            spotStyles.figure,
                                            spotStyles.gradientFigure,
                                            breathingStyle && spotStyles.breathingFigure,
                                        )}
                                        style={breathingStyle}
                                    />
                                </div>
                            );
                        })}
                        <ErrorStsIcon84 className={styles.statusIcon} />
                    </div>
                    <div className={styles.controls}>
                        {controls.map(({ title, min, max, step, getValue, format, change, controlSpots }) => (
                            <fieldset key={title} className={styles.controlGroup}>
                                <legend>{title}</legend>
                                {controlSpots.map((spot) => {
                                    const value = getValue(spot);
                                    return (
                                        <label key={spot.className}>
                                            Пятно {spot.number} · {format(value)}
                                            <input
                                                type="range"
                                                min={min}
                                                max={max}
                                                step={step}
                                                value={value}
                                                aria-label={`${title} пятна ${spot.number}`}
                                                aria-valuetext={format(value)}
                                                onChange={(event) =>
                                                    change(spot.className, event.currentTarget.valueAsNumber)
                                                }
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
                            <th scope="col">{verticalEdge === "top" ? "Сверху" : "Снизу"}, px</th>
                            <th scope="col">Ш × В, px</th>
                            <th scope="col">Непрозр., %</th>
                            <th scope="col">Поворот, °</th>
                        </tr>
                    </thead>
                    {positionedFrames.map(({ number, frames, duration }) => (
                        <tbody key={number}>
                            {frames.map(
                                ({ progress, left, verticalPosition, width, height, opacity, rotation }, index) => (
                                    <tr key={progress}>
                                        {index === 0 && (
                                            <th scope="rowgroup" rowSpan={frames.length}>
                                                {number}
                                            </th>
                                        )}
                                        <td>{Math.round(progress * duration)}</td>
                                        <td>{left}</td>
                                        <td>{verticalPosition}</td>
                                        <td>
                                            {width} × {height}
                                        </td>
                                        <td>{opacity}</td>
                                        <td>{rotation}</td>
                                    </tr>
                                ),
                            )}
                        </tbody>
                    ))}
                </table>
            </div>
        </>
    );
};

export const ExampleSandbox = () => <SpotSandbox />;
