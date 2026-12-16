import React, { useContext } from "react";
import clsx from "clsx";
import { MobileView } from "../../MobileView";
import { ImageGalleryExtendedContext } from "../ImageGalleryExtendedContext";
import { ImageGalleryExtendedSlide } from "./ImageGalleryExtendedSlide";
import { ImageGalleryExtendedSwipeTrack } from "./ImageGalleryExtendedSwipeTrack";
import styles from "../styles/ImageGalleryExtendedMain.module.less";

/** Свойства ImageGalleryExtendedMain. */
export interface IImageGalleryExtendedMainProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Высота области изображения. По умолчанию "auto" — высота из стилей для текущей ширины экрана. */
    height?: "auto" | number | string;
    /** Показывать размытую копию изображения на фоне. По умолчанию false. */
    withBlur?: boolean;
    /** Обработчик клика по картинке. Получает её индекс в массиве items. */
    onImageClick?: (index: number) => void;
    /** Накладываемое поверх картинки содержимое — например, `ImageGalleryExtended.Nav` со стрелками. */
    children?: React.ReactNode;
}

interface IImageGalleryExtendedMainStyle extends React.CSSProperties {
    "--triplex-next-runtime-ImageGalleryExtended-Main_Height"?: string;
}

/**
 * Крупное изображение галереи: вьюпорт с изображением и накладываемым поверх
 * содержимым (`children` — например стрелки через `ImageGalleryExtended.Nav`).
 * Данные берёт из контекста `ImageGalleryExtended`. На десктопе — статичный слайд,
 * на мобильном (ширина < SM) — лента со свайпом prev/next (`ImageGalleryExtendedSwipeTrack`).
 */
export const ImageGalleryExtendedMain = React.forwardRef<HTMLDivElement, IImageGalleryExtendedMainProps>(
    ({ height = "auto", withBlur = false, onImageClick, className, children, style, ...rest }, ref) => {
        const { items, selectedIndex } = useContext(ImageGalleryExtendedContext);

        const item = items[selectedIndex];

        if (!item) {
            return null;
        }

        const heightValue = height === "auto" ? undefined : typeof height === "number" ? `${height}px` : height;
        const mainStyle: IImageGalleryExtendedMainStyle | undefined = heightValue
            ? { ...style, "--triplex-next-runtime-ImageGalleryExtended-Main_Height": heightValue }
            : style;
        const slide = (
            <ImageGalleryExtendedSlide
                item={item}
                withBlur={withBlur}
                onClick={onImageClick ? () => onImageClick(selectedIndex) : undefined}
            />
        );

        return (
            <div {...rest} ref={ref} className={clsx(styles.main, className)} style={mainStyle}>
                <MobileView fallback={slide}>
                    {items.length > 1 ? (
                        <ImageGalleryExtendedSwipeTrack withBlur={withBlur} onImageClick={onImageClick} />
                    ) : (
                        slide
                    )}
                </MobileView>

                {children}
            </div>
        );
    },
);

ImageGalleryExtendedMain.displayName = "ImageGalleryExtendedMain";
