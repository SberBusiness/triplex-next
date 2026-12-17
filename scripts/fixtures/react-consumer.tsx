import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
    Button,
    ButtonDropdownExtended,
    ChipSuggest,
    DatePickerExtended,
    Dropdown,
    EButtonTheme,
    EComponentSize,
    LightBox,
    ModalWindow,
    Suggest,
    type ISuggestFieldDropdownProps,
    TopOverlay,
    ThemeProvider,
} from "@sberbusiness/triplex-next";

function recordRef(name: string) {
    function record(event: string) {
        const key = name + "Ref";
        document.body.dataset[key] = (document.body.dataset[key] ?? "") + event + " ";
    }

    return (node: HTMLDivElement | null) => {
        record(node ? "attach" : "null");
        if (node) {
            return () => record("cleanup");
        }
    };
}

const modalRef = recordRef("modal");
const pickerRef = recordRef("picker");
const buttonRef = recordRef("button");
const overlayRef = recordRef("overlay");
const sideOverlayRef = recordRef("sideOverlay");

// @ts-expect-error Обработчик догрузки задаётся на SuggestField, а не в настройках Dropdown.
export type DropdownScrollEnd = ISuggestFieldDropdownProps["onScrollEnd"];

// @ts-expect-error Обработчик догрузки задаётся на SuggestField, а не в настройках Puller.
export type PullerScrollEnd = NonNullable<ISuggestFieldDropdownProps["pullerProps"]>["onScrollEnd"];

const suggestRef = recordRef("suggest");
const chipRef = recordRef("chip");
const replacementChipRef = recordRef("replacement");
const dropdownProps = { "aria-label": "Suggestions", ref: recordRef("dropdown") };
const suggestProps = {
    value: undefined,
    options: [{ id: "first", label: "First option" }],
    size: EComponentSize.MD,
    onSelect: () => {},
    onFilter: () => {},
};

function Suggestions() {
    const [replaced, setReplaced] = useState(false);

    return (
        <>
            <Suggest {...suggestProps} ref={suggestRef} />
            <ChipSuggest
                {...suggestProps}
                label="Choose an option"
                ref={replaced ? replacementChipRef : chipRef}
                dropdownProps={dropdownProps}
            />
            <button onClick={() => setReplaced(true)}>Replace chip ref</button>
        </>
    );
}

function OverlayFallback() {
    const [panel, setPanel] = useState<"side" | "top">();
    const panelRef = useRef<HTMLDivElement>(null);
    const Panel = panel === "side" ? LightBox.SideOverlay : TopOverlay;
    const focusTrapOptions = {
        // При активации ловушки ref уже должен указывать на обёртку панели.
        fallbackFocus: () => panelRef.current!,
        onDeactivate: () => setPanel(undefined),
    };

    return (
        <>
            <button onClick={() => setPanel("side")}>Mount side panel</button>
            <button onClick={() => setPanel("top")}>Mount top panel</button>
            {panel && (
                <Panel
                    opened
                    ref={panelRef}
                    tabIndex={-1}
                    data-testid={panel}
                    focusTrapProps={panel === "top" ? { active: true, focusTrapOptions } : { focusTrapOptions }}
                />
            )}
        </>
    );
}

function Consumer() {
    const scopeRef = useRef<HTMLDivElement>(null);
    const targetRef = useRef<HTMLButtonElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [opened, setOpened] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(true);

    return (
        <div ref={scopeRef}>
            <ThemeProvider scopeRef={scopeRef}>
                <Button
                    ref={targetRef}
                    theme={EButtonTheme.GENERAL}
                    size={EComponentSize.MD}
                    onClick={() => setOpened(true)}
                >
                    Open
                </Button>
                <OverlayFallback />
                {showSuggestions && <Suggestions />}
                <button onClick={() => setShowSuggestions(false)}>Unmount suggestions</button>
                <Dropdown opened={false} setOpened={() => {}} targetRef={targetRef} />
                {opened && (
                    <>
                        <TopOverlay opened={false} ref={overlayRef} />
                        <LightBox.SideOverlay opened={false} hidden ref={sideOverlayRef} />
                        <DatePickerExtended
                            ref={pickerRef}
                            pickedDate={null}
                            onDateChange={() => {}}
                            renderTarget={() => null}
                            renderDropdownHeaderTarget={() => null}
                        />
                        <ButtonDropdownExtended
                            ref={buttonRef}
                            dropdownRef={dropdownRef}
                            renderButton={() => null}
                            renderDropdown={() => null}
                        />
                    </>
                )}
                <ModalWindow
                    ref={modalRef}
                    isOpen={opened}
                    closeButton={<button onClick={() => setOpened(false)}>Close</button>}
                >
                    <div>Content</div>
                </ModalWindow>
            </ThemeProvider>
        </div>
    );
}

createRoot(document.body.appendChild(document.createElement("div"))).render(<Consumer />);
