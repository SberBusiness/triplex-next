import React, { useContext } from "react";
import clsx from "clsx";
import { ImageGalleryExtendedContext } from "../ImageGalleryExtendedContext";
import { IPageIndicatorsProps, PageIndicators, TPageIndicatorPropsFactory } from "../../PageIndicators";
import styles from "../styles/ImageGalleryExtendedPageIndicators.module.less";

/**
 * Атрибуты корневого div и свойства кнопок `indicatorProps`.
 * Передай общий объект или функцию от `{ index, page, selected }` для каждой кнопки.
 * Явный `aria-label` в свойствах кнопки имеет приоритет над `item.alt`.
 */
export interface IImageGalleryExtendedPageIndicatorsProps extends Omit<
    IPageIndicatorsProps,
    "count" | "activeIndex" | "onChange" | "orientation"
> {}

/**
 * Горизонтальный ряд индикаторов для галереи из двух и более изображений.
 * Список изображений, активный индекс и обработчик выбора берёт из контекста `ImageGalleryExtended`.
 */
export const ImageGalleryExtendedPageIndicators = React.forwardRef<
    HTMLDivElement,
    IImageGalleryExtendedPageIndicatorsProps
>(({ className, indicatorProps, ...rest }, ref) => {
    const { items, selectedIndex, onSelect } = useContext(ImageGalleryExtendedContext);

    if (items.length <= 1) {
        return null;
    }

    const resolveIndicatorProps: TPageIndicatorPropsFactory = (args) => ({
        "aria-label": items[args.index]?.alt,
        ...(typeof indicatorProps === "function" ? indicatorProps(args) : indicatorProps),
    });

    return (
        <PageIndicators
            {...rest}
            ref={ref}
            className={clsx(styles.pageIndicators, className)}
            count={items.length}
            activeIndex={selectedIndex}
            onChange={onSelect}
            indicatorProps={resolveIndicatorProps}
        />
    );
});

ImageGalleryExtendedPageIndicators.displayName = "ImageGalleryExtendedPageIndicators";
