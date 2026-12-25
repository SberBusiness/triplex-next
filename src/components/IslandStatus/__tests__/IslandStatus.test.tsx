import React, { createRef } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EComponentSize } from "../../../enums/EComponentSize";
import { EStatusType } from "../../../enums/EStatusType";
import { Island } from "../../Island";
import { IslandStatus } from "../IslandStatus";

describe("IslandStatus", () => {
    it("renders with the required status prop", () => {
        render(<IslandStatus type={EStatusType.WAITING}>Платёж в обработке</IslandStatus>);

        expect(screen.getByText("Платёж в обработке")).toBeInTheDocument();
    });

    it("forwards the ref, className and HTML props to the Island root", () => {
        const ref = createRef<HTMLDivElement>();
        const onClick = vi.fn();

        render(
            <IslandStatus
                type={EStatusType.APPROVED}
                ref={ref}
                className="custom"
                role="region"
                aria-label="Статус платежа"
                onClick={onClick}
            />,
        );

        const card = screen.getByRole("region", { name: "Статус платежа" });
        expect(ref.current).toBe(card);
        expect(card).toHaveClass("island", "islandStatus", "custom");
        fireEvent.click(card);
        expect(onClick).toHaveBeenCalledOnce();
    });

    it("reuses Island sections and preserves sizing, loading and the order of the content", () => {
        expect(IslandStatus.Header).toBe(Island.Header);
        expect(IslandStatus.Body).toBe(Island.Body);
        expect(IslandStatus.Footer).toBe(Island.Footer);

        render(
            <IslandStatus
                type={EStatusType.DRAFT}
                size={EComponentSize.LG}
                loading={true}
                loaderScreenProps={{ description: "Загрузка документа" }}
                withoutPaddings={true}
                role="region"
            >
                <IslandStatus.Header>
                    <IslandStatus.Header.Title>Черновик</IslandStatus.Header.Title>
                </IslandStatus.Header>
                <IslandStatus.Body>Содержимое</IslandStatus.Body>
                <IslandStatus.Footer>Действия</IslandStatus.Footer>
            </IslandStatus>,
        );

        const card = screen.getByRole("region");
        const title = within(card).getByRole("heading", { name: "Черновик", level: 2 });
        const body = within(card).getByText("Содержимое");
        const footer = within(card).getByText("Действия");
        expect(card).toHaveClass("lg", "withoutPaddings");
        expect(title.parentElement?.nextElementSibling).toBe(body);
        expect(body.nextElementSibling).toBe(footer);
        expect(within(card).getByText("Загрузка документа")).toBeInTheDocument();
    });

    it.each(Object.values(EStatusType))("renders three decorative spots for %s", (type) => {
        render(<IslandStatus type={type} role="region" />);

        const background = screen.getByRole("region").firstElementChild;
        expect(background).toHaveClass(type);
        expect(background).toHaveAttribute("aria-hidden", "true");
        expect(background?.querySelectorAll(".smartSpot")).toHaveLength(3);
    });

    it("scales the spot layer when the card width or height changes", () => {
        const resizeObserver = vi.spyOn(window, "ResizeObserver");

        try {
            render(<IslandStatus type={EStatusType.WAITING} role="region" />);

            const background = screen.getByRole("region").firstElementChild as HTMLDivElement;
            const spots = background.firstElementChild as HTMLDivElement;
            expect(resizeObserver).toHaveBeenCalledOnce();
            const [[onResize]] = resizeObserver.mock.calls;
            const [observer] = resizeObserver.mock.instances;
            const scaleProperty = "--triplex-next-runtime-IslandStatus-Spots_Scale";

            const resize = (width: number, height: number) =>
                onResize(
                    [
                        {
                            target: background,
                            contentRect: new DOMRectReadOnly(0, 0, width, height),
                            borderBoxSize: [],
                            contentBoxSize: [],
                            devicePixelContentBoxSize: [],
                        },
                    ],
                    observer,
                );

            resize(800, 400);
            expect(spots.style.getPropertyValue(scaleProperty)).toBe("1 1");
            resize(400, 400);
            expect(spots.style.getPropertyValue(scaleProperty)).toBe("0.5 1");
            resize(400, 200);
            expect(spots.style.getPropertyValue(scaleProperty)).toBe("0.5 0.5");
        } finally {
            resizeObserver.mockRestore();
        }
    });
});
