import React, { useRef, useState } from "react";
import {
    Button,
    EButtonTheme,
    EComponentSize,
    Puller,
    PullerBody,
    PullerClose,
    PullerHeader,
    PullerInput,
    PullerList,
    PullerListItem,
    PullerLoader,
} from "@sberbusiness/triplex-next";

const OPTIONS = [
    { id: "with-input-option-1", label: "Moscow" },
    { id: "with-input-option-2", label: "Mombasa" },
    { id: "with-input-option-3", label: "Montreal" },
];

export const WithInput = () => {
    const [opened, setOpened] = useState(false);
    const [inputValue, setInputValue] = useState("Mo");
    const inputRef = useRef<HTMLInputElement>(null);
    // Фокус на поле при каждом открытии, в том числе повторном во время анимации закрытия: autoFocus сработал бы
    // только при монтировании. Поле фокусируется здесь же, до ловушки: уже сфокусированный узел она не трогает
    // и не выделяет его текст.
    const focusTrapProps = {
        focusTrapOptions: {
            initialFocus: () => {
                const input = inputRef.current;

                input?.focus({ preventScroll: true });

                return input ?? undefined;
            },
        },
    };

    const handleSelect = (label: string) => {
        setInputValue(label);
        setOpened(false);
    };

    return (
        <div>
            <Button
                theme={EButtonTheme.SECONDARY}
                size={EComponentSize.MD}
                aria-haspopup="dialog"
                aria-expanded={opened}
                onClick={() => setOpened(true)}
            >
                Open
            </Button>
            <Puller opened={opened} setOpened={setOpened} focusTrapProps={focusTrapProps} aria-label="City search">
                <PullerHeader
                    controlButtons={
                        <>
                            {/* В реальном сценарии лоадер показывается на время запроса подсказок. */}
                            <PullerLoader />
                            <PullerClose aria-label="Close" onClick={() => setOpened(false)} />
                        </>
                    }
                >
                    <PullerInput
                        ref={inputRef}
                        value={inputValue}
                        placeholder="Enter a city"
                        aria-label="City"
                        onChange={(event) => setInputValue(event.target.value)}
                    />
                </PullerHeader>
                <PullerBody>
                    <PullerList aria-label="Suggestions">
                        {OPTIONS.map((option) => (
                            <PullerListItem key={option.id} id={option.id} onSelect={() => handleSelect(option.label)}>
                                {option.label}
                            </PullerListItem>
                        ))}
                    </PullerList>
                </PullerBody>
            </Puller>
        </div>
    );
};
