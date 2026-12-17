import React, { useState } from "react";
import { Player } from "@lottiefiles/react-lottie-player";
import { Button, EButtonTheme, EComponentSize, EStatusTrackerType, StatusTracker } from "@sberbusiness/triplex-next";

const STATUSES = [
    {
        type: EStatusTrackerType.WAITING,
        animation: new URL("../assets/waiting-84-mono-no-transition.json", import.meta.url).href,
        title: "Документ в обработке",
        description: "Документ ожидает ответ от банка.",
    },
    {
        type: EStatusTrackerType.WARNING,
        animation: new URL("../assets/warning-84-mono-no-transition.json", import.meta.url).href,
        title: "Требуется исправление",
        description: "Банк вернул документ на доработку.",
    },
    {
        type: EStatusTrackerType.REJECTED,
        animation: new URL("../assets/error-84-mono-no-transition.json", import.meta.url).href,
        title: "Документ отклонён банком",
        description: "Проверьте реквизиты и отправьте документ повторно.",
    },
    {
        type: EStatusTrackerType.APPROVED,
        animation: new URL("../assets/success-84-mono-no-transition.json", import.meta.url).href,
        title: "Документ исполнен",
        description: "Банк завершил обработку документа.",
    },
];

export const WithAnimatedIcon = () => {
    const [playback, setPlayback] = useState(0);

    return (
        <div style={{ display: "grid", gap: 16, maxWidth: 1328 }}>
            <div
                style={{
                    display: "grid",
                    gap: 16,
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))",
                }}
            >
                {STATUSES.map(({ type, animation, title, description }) => (
                    <StatusTracker key={type} type={type}>
                        <StatusTracker.Media aria-hidden="true">
                            <Player
                                key={playback}
                                src={animation}
                                renderer="svg"
                                autoplay
                                loop={false}
                                keepLastFrame
                                style={{ width: 84, height: 84, margin: "0 auto" }}
                            />
                        </StatusTracker.Media>
                        <StatusTracker.Header>
                            <StatusTracker.Header.Title>{title}</StatusTracker.Header.Title>
                            <StatusTracker.Header.Description>{description}</StatusTracker.Header.Description>
                        </StatusTracker.Header>
                    </StatusTracker>
                ))}
            </div>
            <Button
                theme={EButtonTheme.SECONDARY}
                size={EComponentSize.MD}
                onClick={() => setPlayback((previous) => previous + 1)}
                style={{ justifySelf: "start" }}
            >
                Перезапустить все анимации
            </Button>
        </div>
    );
};
