import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EComponentSize } from "../../../enums/EComponentSize";
import { Badge } from "../Badge";
import { BadgeGroup } from "../BadgeGroup";

describe("BadgeGroup", () => {
    it("renders badges of different sizes as direct children", () => {
        const smallBadge = React.createRef<HTMLSpanElement>();
        const largeBadge = React.createRef<HTMLSpanElement>();

        render(
            <BadgeGroup size={EComponentSize.MD}>
                <Badge ref={smallBadge} size={EComponentSize.SM}>
                    First
                </Badge>
                <Badge ref={largeBadge} size={EComponentSize.LG}>
                    Second
                </Badge>
            </BadgeGroup>,
        );

        expect(Array.from(screen.getByRole("group").children)).toEqual([smallBadge.current, largeBadge.current]);
        expect(smallBadge.current).toHaveClass("sm");
        expect(largeBadge.current).toHaveClass("lg");
    });

    it.each(Object.values(EComponentSize))("applies the %s size class", (size) => {
        render(<BadgeGroup size={size} />);

        const group = screen.getByRole("group");
        expect(group).toHaveClass("badgeGroup", size);
        expect(group).not.toHaveAttribute("size");
    });

    it("forwards the ref, className and HTML attributes to the root element", () => {
        const ref = React.createRef<HTMLDivElement>();
        const onClick = vi.fn();

        render(
            <BadgeGroup
                size={EComponentSize.MD}
                ref={ref}
                className="custom-class"
                id="badge-group"
                aria-label="Statuses"
                onClick={onClick}
            />,
        );

        const group = screen.getByRole("group", { name: "Statuses" });
        expect(group).toBeInstanceOf(HTMLDivElement);
        expect(ref.current).toBe(group);
        expect(group).toHaveClass("badgeGroup", "md", "custom-class");
        expect(group).toHaveAttribute("id", "badge-group");

        fireEvent.click(group);
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(onClick).toHaveBeenCalledWith(expect.objectContaining({ target: group }));
    });
});
