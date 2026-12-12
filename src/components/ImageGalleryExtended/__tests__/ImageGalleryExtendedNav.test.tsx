import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { ImageGalleryExtended } from "../ImageGalleryExtended";

describe("ImageGalleryExtended.Nav", () => {
    it("пересчитывает позицию и границы после изменения порядка и числа изображений", () => {
        const lake = { id: "lake", src: "/lake.jpg" };
        const park = { id: "park", src: "/park.jpg" };
        const onChange = vi.fn();
        const gallery = (items: (typeof lake)[]) => (
            <ImageGalleryExtended items={items} selectedId={park.id} onChange={onChange}>
                <ImageGalleryExtended.Nav>
                    {({ onPrev, onNext, isFirst, isLast, selectedIndex, itemsCount }) => (
                        <>
                            <button onClick={onPrev} disabled={isFirst}>
                                Назад
                            </button>
                            <span>
                                {selectedIndex + 1} из {itemsCount}
                            </span>
                            <button onClick={onNext} disabled={isLast}>
                                Вперёд
                            </button>
                        </>
                    )}
                </ImageGalleryExtended.Nav>
            </ImageGalleryExtended>
        );
        const { rerender } = render(gallery([lake, park]));
        const prev = screen.getByRole("button", { name: "Назад" });
        const next = screen.getByRole("button", { name: "Вперёд" });
        expect(screen.getByText("2 из 2")).toBeInTheDocument();
        expect(next).toBeDisabled();
        fireEvent.click(prev);
        expect(onChange).toHaveBeenCalledWith(lake.id);

        rerender(gallery([park, lake]));
        expect(screen.getByText("1 из 2")).toBeInTheDocument();
        expect(prev).toBeDisabled();
        expect(next).toBeEnabled();

        rerender(gallery([park]));
        expect(screen.getByText("1 из 1")).toBeInTheDocument();
        expect(prev).toBeDisabled();
        expect(next).toBeDisabled();
    });
});
