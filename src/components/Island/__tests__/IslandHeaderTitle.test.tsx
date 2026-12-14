import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { EComponentSize } from "../../../enums/EComponentSize";
import { Island } from "../Island";

describe("IslandHeaderTitle", () => {
    it.each([
        [EComponentSize.SM, 3, "h3", "medium"],
        [EComponentSize.MD, 3, "h3", "medium"],
        [EComponentSize.LG, 2, "h2", "semibold"],
    ])(
        "uses the typography and forwards the heading ref for Island size %s",
        (size, level, titleClassName, weightClassName) => {
            const ref = React.createRef<HTMLElement>();

            render(
                <Island size={size}>
                    <Island.Header>
                        <Island.Header.Title ref={ref}>Island title</Island.Header.Title>
                    </Island.Header>
                </Island>,
            );

            const title = screen.getByRole("heading", { name: "Island title", level });

            expect(title).toHaveClass(titleClassName, weightClassName);
            expect(ref.current).toBe(title);
        },
    );

    it("uses the nearest Island size when Island components are nested", () => {
        render(
            <Island size={EComponentSize.LG}>
                <Island>
                    <Island.Header>
                        <Island.Header.Title>Nested title</Island.Header.Title>
                    </Island.Header>
                </Island>
            </Island>,
        );

        expect(screen.getByRole("heading", { name: "Nested title", level: 3 })).toHaveClass("h3", "medium");
    });

    it("uses the default typography and forwards attributes", () => {
        render(
            <Island.Header>
                <Island.Header.Title className="custom" id="island-title">
                    Island title
                </Island.Header.Title>
            </Island.Header>,
        );

        const title = screen.getByRole("heading", { name: "Island title", level: 3 });

        expect(title).toHaveClass("h3", "medium", "custom");
        expect(title).toHaveAttribute("id", "island-title");
    });
});
