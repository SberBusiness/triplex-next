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

/** Опции focus-trap, с которыми отрендерился выпадающий блок. Если ловушек несколько, нужную передают явно. */
const getFocusTrapOptions = (trap: Element | null = screen.getByTestId("focus-trap")): Record<string, unknown> =>
    JSON.parse(trap?.getAttribute("data-focus-trap-options") || "{}");

describe("MultiselectFieldDropdown", () => {
    const mockSetOpened = vi.fn();
    const targetRef = React.createRef<HTMLDivElement>();

    const renderDropdown = (
        props: Partial<React.ComponentProps<typeof MultiselectFieldDropdown>> = {},
        contextValue?: IMultiselectFieldContext,
    ) => {
        const dropdown = (
            <MultiselectFieldDropdown opened setOpened={mockSetOpened} targetRef={targetRef} {...props}>
                <div data-testid="dropdown-content">Dropdown content</div>
            </MultiselectFieldDropdown>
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

        it("Should not return focus on desktop width with pullerProps when opened by mouse", () => {
            renderDropdown({ pullerProps: {} }, { size: EComponentSize.MD, mouseUsedRef: { current: true } });

            expect(getFocusTrapOptions()).toMatchObject({ returnFocusOnDeactivate: false });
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
                { scenario: "without pullerProps.focusTrapProps", pullerProps: {} },
                {
                    scenario: "when pullerProps.focusTrapProps has no active",
                    pullerProps: { focusTrapProps: { focusTrapOptions: { preventScroll: false } } },
                },
                {
                    scenario: "when pullerProps.focusTrapProps.active is undefined",
                    pullerProps: { focusTrapProps: { active: undefined } },
                },
            ])("Should disable the Puller focus trap for the dropdown children $scenario", ({ pullerProps }) => {
                renderDropdown({ pullerProps });

                expect(screen.getByRole("dialog")).not.toHaveAttribute("tabindex");
            });

            it("Should keep the Puller focus trap for custom pullerProps children", () => {
                renderDropdown({ pullerProps: { children: <div>Mobile content</div> } });

                expect(screen.getByRole("dialog")).toHaveAttribute("tabindex", "-1");
            });

            // С pullerProps.children в DOM только ловушка Puller: getFocusTrapOptions читает её опции.
            // Правило про мышь ей не передаётся: двойной тап скринридера тоже присылает mousedown.
            it("Should not disable focus return of the Puller focus trap after opening by mouse", () => {
                renderDropdown(
                    { pullerProps: { children: <div>Mobile content</div> } },
                    { size: EComponentSize.MD, mouseUsedRef: { current: true } },
                );

                // По умолчанию focus-trap возвращает фокус: опция либо не задана, либо true.
                expect(getFocusTrapOptions().returnFocusOnDeactivate).not.toBe(false);
            });

            // Без своих children шторки в DOM две ловушки: Puller и вложенная в неё ловушка дропдауна.
            it("Should return focus of the dropdown focus trap in the Puller after opening by mouse", () => {
                renderDropdown({ pullerProps: {} }, { size: EComponentSize.MD, mouseUsedRef: { current: true } });

                const dropdownTrap = screen.getByTestId("dropdown-content").closest('[data-testid="focus-trap"]');

                expect(getFocusTrapOptions(dropdownTrap)).toMatchObject({ returnFocusOnDeactivate: true });
            });

            it("Should pass pullerProps.focusTrapProps to the Puller focus trap", () => {
                renderDropdown({
                    pullerProps: {
                        children: <div>Mobile content</div>,
                        focusTrapProps: { focusTrapOptions: { returnFocusOnDeactivate: false } },
                    },
                });

                expect(getFocusTrapOptions()).toMatchObject({ returnFocusOnDeactivate: false });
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
