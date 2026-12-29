import React, { useState } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import { Button, EButtonTheme, EComponentSize } from "@sberbusiness/triplex-next";
import { GlassLayer } from "./liquid-glass/glass-layer";
import license from "./liquid-glass/LICENSE?raw";
import styles from "./Playground.module.less";

const VARIANTS = [
    { id: "plain", title: "Triplex", description: "Обычная кнопка" },
    { id: "frosted", title: "Матовое стекло", description: "CSS · Размытие" },
    { id: "tinted", title: "Цветное стекло", description: "GlassLayer · Цвет бренда" },
    { id: "clear", title: "Прозрачное стекло", description: "GlassLayer · Преломление" },
] as const;

interface IPlaygroundProps {
    size: EComponentSize;
}

export const Playground = React.forwardRef<HTMLDivElement, IPlaygroundProps>(({ size }, ref) => {
    const [flat, setFlat] = useState(false);
    const [tinted, setTinted] = useState<HTMLButtonElement | null>(null);
    const [clear, setClear] = useState<HTMLButtonElement | null>(null);

    return (
        <div ref={ref} className={styles.glassDemo}>
            <header>
                <h1>Стекло на кнопках</h1>
                <label>
                    <input type="checkbox" checked={flat} onChange={(event) => setFlat(event.target.checked)} />
                    Однотонный фон
                </label>
            </header>
            <p>Наведите курсор или нажмите на кнопку. Сравните, как меняются блики и фон у края.</p>
            <div className={styles.comparison}>
                {VARIANTS.map(({ id, title, description }) => {
                    const webgl = id === "tinted" || id === "clear";
                    const host = id === "tinted" ? tinted : clear;
                    return (
                        <article key={id}>
                            <div className={clsx(styles.scene, flat && styles.flat)} data-glass-scene="">
                                {!flat && (
                                    <>
                                        <span className={styles.teal} />
                                        <span className={styles.orange} />
                                    </>
                                )}
                                <Button
                                    ref={id === "tinted" ? setTinted : id === "clear" ? setClear : undefined}
                                    theme={EButtonTheme.GENERAL}
                                    size={size}
                                    className={clsx(styles.sample, styles[id])}
                                    data-glass-host={webgl ? id : undefined}
                                    aria-label={`Сохранить · ${title}`}
                                >
                                    Сохранить
                                </Button>
                                {/* Canvas должен находиться прямо в button, а Button оборачивает children в span. */}
                                {webgl &&
                                    host &&
                                    createPortal(
                                        <GlassLayer
                                            key={String(flat)}
                                            material={id}
                                            backdrop="[data-glass-scene]"
                                            swell={false}
                                            pull={false}
                                        />,
                                        host,
                                    )}
                            </div>
                            <h2>{title}</h2>
                            <small>{description}</small>
                            {webgl && (
                                <div className={styles.status}>
                                    <span className={styles.ready}>WebGL2 активен</span>
                                    <span className={styles.fallback}>Пока без WebGL2</span>
                                </div>
                            )}
                        </article>
                    );
                })}
            </div>
            <details>
                <summary>Liquid Glass · Лицензия MIT</summary>
                <pre>{license}</pre>
            </details>
        </div>
    );
});
Playground.displayName = "ButtonGlassPlayground";
