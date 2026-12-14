import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, it, expect, beforeEach } from "vitest";
import { MonthYearField } from "../MonthYearField";
import { expectPullerReturnsFocusToTappedField, mockMobilePuller } from "../../../../test-utils/puller";
import { dateFormatYYYYMMDD } from "../../../consts/DateConst";
import { EFormFieldStatus } from "../../FormField";
import { EComponentSize } from "@sberbusiness/triplex-next/enums";

vi.mock("@sberbusiness/icons-next", () => ({
    CalendarStrokeSrvIcon16: () => <span data-testid="calendar-icon" />,
    CalendarStrokeSrvIcon20: () => <span data-testid="calendar-icon" />,
    CalendarStrokeSrvIcon24: () => <span data-testid="calendar-icon" />,
    CrossStrokeSrvIcon16: () => <span data-testid="cross-icon" />,
    CaretleftStrokeSrvIcon24: () => <span data-testid="caret-left-icon-24" />,
    CaretrightStrokeSrvIcon24: () => <span data-testid="caret-right-icon-24" />,
}));

describe("MonthYearField", () => {
    const defaultProps = {
        value: "19700101",
        placeholder: "Select month",
        onChange: vi.fn(),
        format: dateFormatYYYYMMDD,
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("renders input with correct value and placeholder", () => {
        render(<MonthYearField {...defaultProps} />);

        const input = screen.getByPlaceholderText("Select month");
        expect(input).toBeInTheDocument();
        expect(input).toHaveValue("Jan 1970");
    });

    it("renders empty input when value is empty", () => {
        render(<MonthYearField {...defaultProps} value="" />);

        const input = screen.getByPlaceholderText("Select month");
        expect(input).toHaveValue("");
    });

    it("calls onClear when clear button is clicked", async () => {
        const handleClear = vi.fn();
        render(<MonthYearField {...defaultProps} onClear={handleClear} />);

        const crossIcon = screen.getByTestId("cross-icon");
        const clearButton = crossIcon.closest("button");

        if (clearButton === null) {
            throw new Error("Clear button not found");
        }

        fireEvent.click(clearButton);
        expect(handleClear).toHaveBeenCalledTimes(1);
    });

    it("disables input when status is disabled", () => {
        render(<MonthYearField {...defaultProps} status={EFormFieldStatus.DISABLED} />);

        const input = screen.getByPlaceholderText("Select month");
        expect(input).toBeDisabled();
    });

    it("updates displayed value when value prop changes", () => {
        const { rerender } = render(<MonthYearField {...defaultProps} />);

        expect(screen.getByDisplayValue("Jan 1970")).toBeInTheDocument();

        rerender(<MonthYearField {...defaultProps} value="19700201" />);

        expect(screen.getByDisplayValue("Feb 1970")).toBeInTheDocument();
    });

    it("handles different date formats", () => {
        const { rerender } = render(<MonthYearField {...defaultProps} value="01/1970" format="MM/YYYY" />);

        expect(screen.getByDisplayValue("Jan 1970")).toBeInTheDocument();

        rerender(<MonthYearField {...defaultProps} value="1970.01" format="YYYY.MM" />);

        expect(screen.getByDisplayValue("Jan 1970")).toBeInTheDocument();
    });

    it("opens calendar dropdown when calendar button is clicked", async () => {
        render(<MonthYearField {...defaultProps} />);

        const calendarIcon = screen.getByTestId("calendar-icon");
        const calendarButton = calendarIcon.closest("button");

        if (calendarButton) {
            fireEvent.click(calendarButton);

            await waitFor(() => {
                const dialog = screen.getByRole("dialog");
                expect(dialog).toBeInTheDocument();
            });
        }
    });

    // Поле только для чтения и работает как select: повторный клик закрывает календарь.
    it("toggles the calendar on a click on the field", async () => {
        render(<MonthYearField {...defaultProps} />);
        const field = screen.getByRole("textbox");

        await userEvent.click(field);
        expect(await screen.findByRole("dialog")).toBeInTheDocument();

        await userEvent.click(field);
        await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    });

    it("applies custom className", () => {
        const { container } = render(<MonthYearField {...defaultProps} className="custom-class" />);

        expect(container.firstChild).toHaveClass("custom-class");
    });

    it("accepts custom target props", () => {
        render(
            <MonthYearField
                {...defaultProps}
                targetProps={{
                    inputProps: {
                        "data-testid": "custom-input",
                    },
                }}
            />,
        );

        expect(screen.getByTestId("custom-input")).toBeInTheDocument();
    });

    it("renders with different sizes", () => {
        const { rerender } = render(<MonthYearField {...defaultProps} size={EComponentSize.SM} />);

        const input = screen.getByPlaceholderText("Select month");
        expect(input).toBeInTheDocument();

        rerender(<MonthYearField {...defaultProps} size={EComponentSize.LG} />);

        expect(screen.getByPlaceholderText("Select month")).toBeInTheDocument();
    });

    describe("mobile puller", () => {
        beforeEach(() => {
            mockMobilePuller();
        });

        it("keeps the field active while open and returns focus to it, not to the previously focused field", async () => {
            render(<MonthYearField {...defaultProps} />);

            await expectPullerReturnsFocusToTappedField(screen.getByRole("textbox"));
        });
    });
});
