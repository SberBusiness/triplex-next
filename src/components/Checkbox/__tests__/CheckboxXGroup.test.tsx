import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Checkbox } from "../Checkbox";
import { CheckboxXGroup } from "../CheckboxXGroup";
import type { TIndentSize } from "../../../consts/IndentConst";

const getGroup = () => screen.getByRole("group");

describe("CheckboxXGroup", () => {
    it("describes the invalid group with an error message after the options", () => {
        const { rerender } = render(
            <>
                <span id="hint">Group hint</span>
                <CheckboxXGroup id="choices" aria-describedby="hint" errorText="Choose an option">
                    <Checkbox>Option</Checkbox>
                </CheckboxXGroup>
            </>,
        );
        const option = screen.getByRole("checkbox");
        const group = screen.getByRole("group");

        expect(group).toHaveAttribute("aria-invalid", "true");
        expect(group).toHaveAttribute("id", "choices");
        expect(group).toHaveAccessibleDescription("Choose an option");
        expect(group.lastElementChild).toBe(screen.getByText("Choose an option"));

        rerender(
            <>
                <span id="hint">Group hint</span>
                <CheckboxXGroup id="choices" aria-describedby="hint" errorText="">
                    <Checkbox>Option</Checkbox>
                </CheckboxXGroup>
            </>,
        );

        expect(group).not.toHaveAttribute("aria-invalid");
        expect(group).toHaveAccessibleDescription("Group hint");
        expect(screen.queryByText("Choose an option")).not.toBeInTheDocument();
        expect(screen.getByRole("checkbox")).toBe(option);
    });

    it("Should render children inside group", () => {
        render(
            <CheckboxXGroup>
                <Checkbox>First</Checkbox>
                <Checkbox>Second</Checkbox>
            </CheckboxXGroup>,
        );
        const group = getGroup();

        expect(group).toBeInTheDocument();
        expect(group.tagName).toBe("DIV");
        expect(screen.getAllByRole("checkbox")).toHaveLength(2);
    });

    it("Should apply base class", () => {
        render(<CheckboxXGroup />);

        expect(getGroup()).toHaveClass("checkboxXGroup");
    });

    it("Should apply indent 12 class by default", () => {
        render(<CheckboxXGroup />);

        expect(getGroup()).toHaveClass("indent-12");
    });

    it.each<TIndentSize>([12, 16, 20, 24, 28, 32])("Should apply indent class for %s", (indent) => {
        render(<CheckboxXGroup indent={indent} />);

        expect(getGroup()).toHaveClass(`indent-${indent}`);
    });

    it("Should not pass indent to root element as attribute", () => {
        render(<CheckboxXGroup indent={16} />);

        expect(getGroup()).not.toHaveAttribute("indent");
    });

    it("Should merge className into root element", () => {
        render(<CheckboxXGroup className="customClassName" />);

        expect(getGroup()).toHaveClass("checkboxXGroup", "indent-12", "customClassName");
    });

    it("Should pass rest props to root element", () => {
        const handleClick = vi.fn();
        render(<CheckboxXGroup id="groupId" aria-label="Group label" data-test-id="group" onClick={handleClick} />);
        const group = getGroup();

        expect(group).toHaveAttribute("id", "groupId");
        expect(group).toHaveAttribute("data-test-id", "group");
        expect(screen.getByRole("group", { name: "Group label" })).toBe(group);

        fireEvent.click(group);
        expect(handleClick).toHaveBeenCalledTimes(1);
        expect(handleClick).toHaveBeenCalledWith(expect.objectContaining({ target: group }));
    });

    it("Should keep group role when role comes with rest props", () => {
        const rest: React.HTMLAttributes<HTMLDivElement> = { role: "list" };
        render(<CheckboxXGroup {...rest} />);

        expect(getGroup()).toBeInTheDocument();
        expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });

    it("Should forward ref to root element", () => {
        const ref = React.createRef<HTMLDivElement>();
        render(<CheckboxXGroup ref={ref} />);

        expect(ref.current).toBeInstanceOf(HTMLDivElement);
        expect(ref.current).toBe(getGroup());
    });
});
