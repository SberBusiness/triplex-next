import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MultiselectField } from "../MultiselectField";
import { MultiselectFieldDropdown } from "../components/MultiselectFieldDropdown";
import { MultiselectFieldDropdownHeader } from "../components/MultiselectFieldDropdownHeader";
import { MultiselectFieldDropdownContent } from "../components/MultiselectFieldDropdownContent";
import { MultiselectFieldDropdownFooter } from "../components/MultiselectFieldDropdownFooter";
import { MultiselectFieldContext, IMultiselectFieldContext } from "../MultiselectFieldContext";
import { EComponentSize } from "../../../enums/EComponentSize";
import { mockMobileWidth } from "../../../../test-utils/mobileView";

/**
 * Минимальный контракт FocusTrap, нужный тесту. Тип объявляется локально, а не берётся из
 * focus-trap-react: в main (v11) он экспортируется как FocusTrapProps, в release-0 (v10) —
 * как FocusTrap.Props.
 */
interface IFocusTrapMockProps {
    children?: React.ReactNode;
    focusTrapOptions?: Record<string, unknown>;
}

// FocusTrap подменяется, чтобы проверить именно то, что вычисляет компонент — focusTrapOptions.
// Настоящий перехват фокуса — интеграция стороннего пакета, unit-тестами не покрывается.
// Мок отдаёт и named, и default экспорт: в main компонент импортирует { FocusTrap } (v11),
// в release-0 — default-импортом (v10).
vi.mock("focus-trap-react", () => {
    const FocusTrap = ({ children, focusTrapOptions }: IFocusTrapMockProps) => (
        <div data-testid="focus-trap" data-focus-trap-options={JSON.stringify(focusTrapOptions)}>
            {children}
        </div>
    );

    return { FocusTrap, default: FocusTrap };
});

/** Опции focus-trap, с которыми отрендерился выпадающий блок. */
const getFocusTrapOptions = (): Record<string, unknown> =>
    JSON.parse(screen.getByTestId("focus-trap").getAttribute("data-focus-trap-options") || "{}");

describe("MultiselectFieldDropdown", () => {
    const mockSetOpened = vi.fn();
    const targetRef = React.createRef<HTMLDivElement>();

    const renderDropdown = (
        props: Partial<React.ComponentProps<typeof MultiselectFieldDropdown>> = {},
        contextValue?: IMultiselectFieldContext,
    ) => {
        const dropdown = (
            <MultiselectFieldDropdown
                opened
                setOpened={mockSetOpened}
                targetRef={targetRef}
                // children можно переопределить через props, в том числе на undefined.
                children={<div data-testid="dropdown-content">Dropdown content</div>}
                {...props}
            />
        );

        return render(
            contextValue ? (
                <MultiselectFieldContext.Provider value={contextValue}>{dropdown}</MultiselectFieldContext.Provider>
            ) : (
                dropdown
            ),
        );
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("Should not render content when closed", () => {
        renderDropdown({ opened: false });

        expect(screen.queryByTestId("dropdown-content")).not.toBeInTheDocument();
    });

    it("Should render children through Portal when opened", () => {
        const { container } = renderDropdown();

        const content = screen.getByTestId("dropdown-content");

        expect(content).toBeInTheDocument();
        // Dropdown рендерится через Portal в document.body, вне контейнера рендера.
        expect(container).not.toContainElement(content);
    });

    it("Should wrap children into a presentation element inside focus trap", () => {
        renderDropdown();

        const presentation = screen.getByRole("presentation");

        expect(screen.getByTestId("focus-trap")).toContainElement(presentation);
        expect(presentation).toContainElement(screen.getByTestId("dropdown-content"));
    });

    it("Should not render focus trap without children", () => {
        renderDropdown({ children: undefined });

        expect(screen.queryByTestId("focus-trap")).not.toBeInTheDocument();
    });

    it("Should forward ref to the dropdown container", () => {
        const ref = React.createRef<HTMLDivElement>();

        renderDropdown({ ref });

        expect(ref.current).toBeInstanceOf(HTMLDivElement);
        expect(ref.current).toContainElement(screen.getByTestId("dropdown-content"));
    });

    it("Should pass through className and unknown html attributes", () => {
        renderDropdown({ className: "custom-dropdown", "data-testid": "custom-dropdown" } as Partial<
            React.ComponentProps<typeof MultiselectFieldDropdown>
        >);

        expect(screen.getByTestId("custom-dropdown")).toHaveClass("custom-dropdown");
    });

    describe("focusTrapOptions", () => {
        it("Should deactivate on outside click and prevent scroll", () => {
            renderDropdown();

            expect(getFocusTrapOptions()).toMatchObject({
                clickOutsideDeactivates: true,
                preventScroll: true,
            });
        });

        it("Should return focus on deactivate when the dropdown was not opened by mouse", () => {
            renderDropdown({}, { size: EComponentSize.MD, mouseUsedRef: { current: false } });

            expect(getFocusTrapOptions()).toMatchObject({ returnFocusOnDeactivate: true });
        });

        it("Should not return focus on deactivate when the dropdown was opened by mouse", () => {
            renderDropdown({}, { size: EComponentSize.MD, mouseUsedRef: { current: true } });

            expect(getFocusTrapOptions()).toMatchObject({ returnFocusOnDeactivate: false });
        });

        // pullerProps на десктопной ширине шторку не включают: правило «открыт мышью» действует.
        it("Should not return focus on desktop width with pullerProps when opened by mouse", () => {
            renderDropdown({ pullerProps: {} }, { size: EComponentSize.MD, mouseUsedRef: { current: true } });

            expect(getFocusTrapOptions()).toMatchObject({ returnFocusOnDeactivate: false });
        });

        it("Should let consumer options override the defaults", () => {
            renderDropdown({
                focusTrapProps: { focusTrapOptions: { clickOutsideDeactivates: false, initialFocus: false } },
            } as Partial<React.ComponentProps<typeof MultiselectFieldDropdown>>);

            expect(getFocusTrapOptions()).toMatchObject({
                clickOutsideDeactivates: false,
                initialFocus: false,
                preventScroll: true,
            });
        });
    });

    describe("mouseUsedRef", () => {
        it("Should reset the mouse flag when the dropdown is closed", () => {
            const mouseUsedRef = { current: true };

            renderDropdown({ opened: false }, { size: EComponentSize.MD, mouseUsedRef });

            expect(mouseUsedRef.current).toBe(false);
        });

        it("Should keep the mouse flag while the dropdown is opened", () => {
            const mouseUsedRef = { current: true };

            renderDropdown({ opened: true }, { size: EComponentSize.MD, mouseUsedRef });

            expect(mouseUsedRef.current).toBe(true);
        });
    });

    describe("mobile version", () => {
        // Мобильную версию узнаём по role="dialog": её ставит контент Puller, у десктопного блока такой роли нет.
        it("Should render the desktop version on desktop width", () => {
            renderDropdown();

            expect(screen.queryByRole("dialog")).toBeNull();
            expect(screen.getByTestId("dropdown-content")).toBeInTheDocument();
        });

        describe("on mobile width", () => {
            beforeEach(() => {
                mockMobileWidth();
            });

            // Шторку без pullerProps не включаем: десктопные части в ней прозрачны.
            it("Should render the desktop version without pullerProps", () => {
                renderDropdown();

                expect(screen.queryByRole("dialog")).toBeNull();
                expect(screen.getByTestId("dropdown-content")).toBeInTheDocument();
            });

            it("Should render pullerProps children instead of dropdown children", () => {
                renderDropdown({
                    pullerProps: { children: <div data-testid="mobile-content">Mobile content</div> },
                });

                expect(screen.getByRole("dialog")).toBeInTheDocument();
                expect(screen.getByTestId("mobile-content")).toBeInTheDocument();
                expect(screen.queryByTestId("dropdown-content")).not.toBeInTheDocument();
            });

            // У Puller по умолчанию tabindex="-1" ставится только при активной ловушке фокуса.
            it.each([
                { scenario: "the dropdown children", pullerProps: {} },
                { scenario: "pullerProps.children", pullerProps: { children: <div>Mobile content</div> } },
            ])("Should activate the Puller focus trap for $scenario", ({ pullerProps }) => {
                renderDropdown({ pullerProps });

                expect(screen.getByRole("dialog")).toHaveAttribute("tabindex", "-1");
            });

            it("Should render the dropdown children inside the Puller without its own focus trap", () => {
                renderDropdown({ pullerProps: {} });

                expect(screen.getByRole("dialog")).toContainElement(screen.getByTestId("dropdown-content"));
                // Мок FocusTrap общий: одна ловушка в DOM — это ловушка Puller, собственной у дропдауна нет.
                expect(screen.getAllByTestId("focus-trap")).toHaveLength(1);
            });

            it("Should not put its own focus trap into the Puller without any children", () => {
                renderDropdown({ pullerProps: {}, children: undefined });

                expect(screen.getByRole("dialog")).toBeInTheDocument();
                expect(screen.getAllByTestId("focus-trap")).toHaveLength(1);
            });

            it("Should not apply focusTrapProps of the dropdown in the Puller", () => {
                renderDropdown({
                    pullerProps: {},
                    // Опция-маркер: её не задаёт по умолчанию ни дропдаун, ни Puller.
                    focusTrapProps: { focusTrapOptions: { allowOutsideClick: true } },
                });

                expect(getFocusTrapOptions()).not.toHaveProperty("allowOutsideClick");
            });

            it("Should disable the Puller focus trap via pullerProps.focusTrapProps.active", () => {
                renderDropdown({ pullerProps: { focusTrapProps: { active: false } } });

                expect(screen.getByRole("dialog")).not.toHaveAttribute("tabindex");
            });
        });
    });

    it("Should expose Header, Content and Footer as static properties", () => {
        expect(MultiselectFieldDropdown.Header).toBe(MultiselectFieldDropdownHeader);
        expect(MultiselectFieldDropdown.Content).toBe(MultiselectFieldDropdownContent);
        expect(MultiselectFieldDropdown.Footer).toBe(MultiselectFieldDropdownFooter);
    });

    it("Should have displayName", () => {
        expect(MultiselectFieldDropdown.displayName).toBe("MultiselectFieldDropdown");
    });

    // Сквозная связка через MultiselectFieldContext: признак «открыт мышью» ставит
    // MultiselectField, а читает его выпадающий блок. Собственная нетривиальная логика
    // компонента, поэтому проверяется на реальной паре, а не на подставленном контексте.
    describe("integration with MultiselectField", () => {
        const renderField = () =>
            render(
                <MultiselectField
                    renderTarget={({ setOpened }) => (
                        <button type="button" onClick={() => setOpened(true)}>
                            Target
                        </button>
                    )}
                    data-testid="multiselect-field"
                >
                    {({ opened, setOpened, targetRef: fieldTargetRef, dropdownRef }) => (
                        <MultiselectField.Dropdown
                            opened={opened}
                            setOpened={setOpened}
                            targetRef={fieldTargetRef}
                            ref={dropdownRef}
                        >
                            <div data-testid="dropdown-content">Dropdown content</div>
                        </MultiselectField.Dropdown>
                    )}
                </MultiselectField>,
            );

        /** Открывает блок так же, как это делает поле выбора — через setOpened из рендер-функции. */
        const openDropdown = () => fireEvent.click(screen.getByRole("button", { name: "Target" }));

        it("Should return focus on deactivate when opened without mouse down on the field", () => {
            renderField();

            openDropdown();

            expect(getFocusTrapOptions().returnFocusOnDeactivate).toBe(true);
        });

        it("Should not return focus on deactivate when opened after mouse down on the field", () => {
            renderField();

            fireEvent.mouseDown(screen.getByTestId("multiselect-field"));
            openDropdown();

            expect(getFocusTrapOptions().returnFocusOnDeactivate).toBe(false);
        });
    });
});
