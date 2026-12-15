import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { ImageGalleryExtended } from "../ImageGalleryExtended";

const ITEMS = [
    { id: "lake", src: "/lake.jpg", alt: "Озеро" },
    { id: "park", src: "/park.jpg", alt: "Парк" },
];

describe("ImageGalleryExtended.Thumbnails", () => {
    it("передаёт ref, класс и атрибуты на контейнер ленты даже без изображений", () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <ImageGalleryExtended items={[]} selectedId="" onChange={vi.fn()}>
                <ImageGalleryExtended.Thumbnails ref={ref} className="preview" role="group" aria-label="Миниатюры" />
            </ImageGalleryExtended>,
        );

        const strip = screen.getByRole("group", { name: "Миниатюры" });
        expect(ref.current).toBeInstanceOf(HTMLDivElement);
        expect(ref.current).toBe(strip);
        expect(strip).toHaveClass("thumbnails", "preview");
        expect(strip).toBeEmptyDOMElement();
    });

    it.each([
        { current: ITEMS[0], next: ITEMS[1], outward: "ArrowLeft", inward: "ArrowRight" },
        { current: ITEMS[1], next: ITEMS[0], outward: "ArrowRight", inward: "ArrowLeft" },
    ])("на краю ленты обрабатывает $outward без смены выбора", ({ current, next, outward, inward }) => {
        const onChange = vi.fn();
        const onKeyDown = vi.fn();
        render(
            <ImageGalleryExtended items={ITEMS} selectedId={current.id} onChange={onChange}>
                <ImageGalleryExtended.Thumbnails onKeyDown={onKeyDown} />
            </ImageGalleryExtended>,
        );

        const button = screen.getByRole("button", { name: current.alt });
        fireEvent.keyDown(button, { code: outward });
        expect(onChange).not.toHaveBeenCalled();
        expect(onKeyDown).toHaveBeenCalledWith(expect.objectContaining({ code: outward, defaultPrevented: true }));

        fireEvent.keyDown(button, { code: inward });
        expect(onChange).toHaveBeenCalledWith(next.id);
    });

    it("сохраняет фокус на дополнительной кнопке внутри ленты при смене выбора", () => {
        const gallery = (selectedId: string) => (
            <ImageGalleryExtended items={ITEMS} selectedId={selectedId} onChange={vi.fn()}>
                <ImageGalleryExtended.Thumbnails>
                    {({ item, ref, isActive, onSelect }) => (
                        <>
                            <ImageGalleryExtended.Thumb ref={ref} item={item} isActive={isActive} onClick={onSelect} />
                            <button type="button">Скачать {item.alt}</button>
                        </>
                    )}
                </ImageGalleryExtended.Thumbnails>
            </ImageGalleryExtended>
        );
        const { rerender } = render(gallery("lake"));
        const download = screen.getByRole("button", { name: "Скачать Озеро" });
        download.focus();

        rerender(gallery("park"));

        expect(download).toHaveFocus();
    });
});
