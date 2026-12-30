import React from "react";
import { render, screen } from "@testing-library/react";
import { Display } from "../Display";
import { EDisplaySize, EFontType } from "../enums";

describe("Display", () => {
    it.each([
        [EDisplaySize.D0, "d0"],
        [EDisplaySize.D05, "d05"],
        [EDisplaySize.D1, "d1"],
    ])("renders size %s with the primary color by default", (size, sizeClassName) => {
        render(<Display size={size}>125 000,00 ₽</Display>);

        const display = screen.getByText("125 000,00 ₽");
        expect(display.tagName).toBe("SPAN");
        expect(display).toHaveClass("display", sizeClassName, "primary");
    });

    it("forwards the ref and applies typography props to the configured tag", () => {
        const ref = React.createRef<HTMLElement>();
        render(
            <Display
                size={EDisplaySize.D1}
                type={EFontType.SECONDARY}
                tag="p"
                className="custom-display"
                id="amount"
                underline
                strikethrough
                ref={ref}
            >
                125 000,00 ₽
            </Display>,
        );

        const display = screen.getByText("125 000,00 ₽");
        expect(ref.current).toBe(display);
        expect(display.tagName).toBe("P");
        expect(display).toHaveAttribute("id", "amount");
        expect(display).toHaveClass("custom-display", "secondary", "underlineStrikethrough");
    });
});
