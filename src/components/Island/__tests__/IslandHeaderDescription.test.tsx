import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { EComponentSize } from "../../../enums/EComponentSize";
import { Island } from "../Island";

describe("IslandHeaderDescription", () => {
    it.each([
        [EComponentSize.SM, "b3"],
        [EComponentSize.MD, "b3"],
        [EComponentSize.LG, "b2"],
    ])("uses the typography for Island size %s", (size, textClassName) => {
        render(
            <Island size={size}>
                <Island.Header>
                    <Island.Header.Description>Description</Island.Header.Description>
                </Island.Header>
            </Island>,
        );

        expect(screen.getByText("Description")).toHaveClass(textClassName, "regular", "secondary");
    });

    it("uses the default typography and forwards attributes", () => {
        render(
            <Island.Header>
                <Island.Header.Description className="custom" id="island-description">
                    Description
                </Island.Header.Description>
            </Island.Header>,
        );

        const description = screen.getByText("Description");

        expect(description).toHaveClass("b3", "regular", "custom");
        expect(description).toHaveAttribute("id", "island-description");
    });
});
