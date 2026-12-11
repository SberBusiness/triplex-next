import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EFormFieldStatus, FormField, FormFieldLabel, FormFieldTarget } from "@sberbusiness/triplex-next/components";
import { EComponentSize } from "@sberbusiness/triplex-next/enums/EComponentSize";

describe("FormFieldTarget", () => {
    it("counts zero as a value and restores the placeholder when the value is removed", () => {
        const field = (value: React.ReactNode) => (
            <FormField data-testid="field">
                <FormFieldTarget placeholder="Выберите ставку">{value}</FormFieldTarget>
            </FormField>
        );
        const { rerender } = render(field(0));
        expect(screen.getByText("0")).toBeInTheDocument();
        expect(screen.queryByText("Выберите ставку")).not.toBeInTheDocument();
        expect(screen.getByTestId("field")).toHaveClass("filled");

        rerender(field(false));
        expect(screen.getByText("Выберите ставку")).toBeInTheDocument();
        expect(screen.getByTestId("field")).not.toHaveClass("filled");
    });

    it("receives keyboard focus by label and forwards focus events from its root", async () => {
        const user = userEvent.setup();
        const ref = React.createRef<HTMLDivElement>();
        const onFocus = vi.fn();
        const onBlur = vi.fn();
        render(
            <FormField data-testid="field">
                <FormFieldLabel>Ставка</FormFieldLabel>
                <FormFieldTarget ref={ref} id="rate" className="rate" onFocus={onFocus} onBlur={onBlur} />
            </FormField>,
        );
        const target = screen.getByLabelText("Ставка");
        expect(ref.current).toBe(target);
        expect(target).toBeInstanceOf(HTMLDivElement);
        expect(target).toHaveAttribute("id", "rate");
        expect(target).toHaveClass("formFieldTarget", "rate");
        await user.tab();
        expect(target).toHaveFocus();
        expect(screen.getByTestId("field")).toHaveClass("active");
        expect(onFocus).toHaveBeenCalledWith(expect.objectContaining({ target, type: "focus" }));
        await user.tab();
        expect(screen.getByTestId("field")).not.toHaveClass("active");
        expect(onBlur).toHaveBeenCalledWith(expect.objectContaining({ target, type: "blur" }));
    });

    it("skips a disabled target in the tab order", async () => {
        const user = userEvent.setup();
        render(
            <>
                <FormField status={EFormFieldStatus.DISABLED}>
                    <FormFieldLabel>Ставка</FormFieldLabel>
                    <FormFieldTarget placeholder="Выберите ставку" />
                </FormField>
                <button>Далее</button>
            </>,
        );
        const target = screen.getByLabelText("Ставка");
        expect(target).toHaveAttribute("aria-disabled", "true");
        expect(target).toHaveAttribute("tabindex", "-1");
        await user.tab();
        expect(screen.getByRole("button", { name: "Далее" })).toHaveFocus();
    });

    it.each([EComponentSize.SM, EComponentSize.MD, EComponentSize.LG])("inherits size %s from FormField", (size) => {
        render(
            <FormField size={size}>
                <FormFieldTarget>Значение</FormFieldTarget>
            </FormField>,
        );
        expect(screen.getByText("Значение")).toHaveClass(size);
    });
});
