import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { ImageGalleryExtended } from "../ImageGalleryExtended";
import { mockMobileWidth } from "../../../../test-utils/mobileView";

const item = { id: "lake", src: "/lake.jpg", alt: "Озеро" };

describe("ImageGalleryExtended.Main", () => {
    it("сбрасывает пользовательскую высоту при возврате к auto", () => {
        const gallery = (height: number | string) => (
            <ImageGalleryExtended items={[item]} selectedId={item.id} onChange={vi.fn()}>
                <ImageGalleryExtended.Main
                    height={height}
                    className="preview"
                    data-testid="main"
                    style={{ width: "80%" }}
                />
            </ImageGalleryExtended>
        );
        const { rerender } = render(gallery(0));
        const main = screen.getByTestId("main");
        const property = "--triplex-next-runtime-ImageGalleryExtended-Main_Height";
        expect(main).toHaveClass("preview");
        expect(main.style.getPropertyValue(property)).toBe("0px");
        rerender(gallery("40vh"));
        expect(main.style.getPropertyValue(property)).toBe("40vh");
        rerender(gallery("auto"));
        expect(main.style.getPropertyValue(property)).toBe("");
        expect(main).toHaveStyle({ width: "80%" });
    });

    it("показывает один кликабельный слайд на мобильном и убирает его вместе с children при пустом списке", () => {
        mockMobileWidth();
        const onImageClick = vi.fn();
        const gallery = (items: (typeof item)[]) => (
            <ImageGalleryExtended items={items} selectedId={item.id} onChange={vi.fn()}>
                <ImageGalleryExtended.Main withBlur onImageClick={onImageClick}>
                    <span>Подпись</span>
                </ImageGalleryExtended.Main>
            </ImageGalleryExtended>
        );
        const { rerender } = render(gallery([item]));
        expect(screen.getAllByRole("img")).toHaveLength(1);
        fireEvent.click(screen.getByRole("button", { name: "Озеро" }));
        expect(onImageClick).toHaveBeenCalledWith(0);
        expect(screen.getByText("Подпись")).toBeInTheDocument();
        rerender(gallery([]));
        expect(screen.queryByRole("button")).not.toBeInTheDocument();
        expect(screen.queryByText("Подпись")).not.toBeInTheDocument();
    });
});
