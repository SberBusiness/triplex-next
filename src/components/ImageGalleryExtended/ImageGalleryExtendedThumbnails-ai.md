---
component: ImageGalleryExtendedThumbnails
category: ImageGalleryExtended
related: [ImageGalleryExtended, ImageGalleryExtendedPageIndicators]
tokens:
  - ImageGallery.Accent_Color
  - ImageGallery.Thumb_Mask_Background
stories: stories/ImageGalleryExtended/ImageGalleryExtended.stories.tsx
version: "1.0"
---

# ImageGalleryExtendedThumbnails

## Назначение

Импортируй `ImageGalleryExtended` из `@sberbusiness/triplex-next` и размести `<ImageGalleryExtended.Thumbnails />` внутри галереи. Горизонтальная лента позволяет выбрать изображение по миниатюре. Если места мало, можно показать `ImageGalleryExtended.PageIndicators` через `MobileView`.

## Варианты и props

Без `children` лента выводит по одной кнопке `ImageGalleryExtended.Thumb` на изображение. Для собственного оформления передай функцию `children(state)`. Она вызывается для каждого элемента `items`.

| Поле состояния | Как использовать |
|---|---|
| `item`, `index` | Изображение и его позиция в текущем массиве, начиная с нуля. Стандартная миниатюра загружает `item.thumbSrc ?? item.src`. |
| `isActive` | Выдели выбранную кнопку и задай ей `aria-current="true"`. |
| `ariaLabel` | Доступное имя из `item.alt`. При отсутствии описания задай имя самостоятельно. |
| `onSelect` | Передай в `onClick` кнопки. Галерея передаст новый идентификатор в свой `onChange`. |
| `ref` | Передай на кнопку миниатюры, чтобы лента могла измерить её и перенести фокус. |

Например, для нумерации фотографий можно сохранить стандартную кнопку и изменить её доступное имя.

```tsx
<ImageGalleryExtended.Thumbnails>
    {({ item, index, isActive, onSelect, ref }) => (
        <ImageGalleryExtended.Thumb
            ref={ref}
            item={item}
            isActive={isActive}
            aria-label={`Фото ${index + 1}`}
            onClick={onSelect}
        />
    )}
</ImageGalleryExtended.Thumbnails>
```

## Дизайн-токены

Стандартная кнопка использует токены из [ImageGallery.ts](../DesignTokens/components/ImageGallery.ts). Переопределяй их через [ThemeProvider](../ThemeProvider/ThemeProvider-ai.md).

- `ImageGallery.Accent_Color` задаёт цвет рамки активной кнопки и рамки при клавиатурном фокусе.
- `ImageGallery.Thumb_Mask_Background` задаёт полупрозрачную маску. При наведении и на активной миниатюре маска скрыта.

## Инварианты

- Внешний `forwardRef<HTMLDivElement>` через `useImperativeHandle` указывает на прокручиваемый `div` ленты. Этот же узел получает HTML-атрибуты и пользовательский `className`. При пустом списке остаётся пустой контейнер.
- Ключом миниатюры служит уникальный `item.id`. Выбор определяет `selectedId` родителя. Повторный выбор текущего идентификатора не вызывает `onChange`.
- При монтировании и смене `selectedIndex` лента плавно прокручивается к центру активной кнопки. Браузер ограничивает прокрутку краями ленты. Без ссылки на выбранную кнопку центрирование и перенос фокуса пропускаются.

## Accessibility

Стандартная миниатюра — `button` с `type="button"` и декоративным изображением с `alt=""`. Укажи `item.alt`, иначе стандартная кнопка останется без доступного имени. При собственной разметке сохрани семантику кнопки и отметку текущего выбора.

Лента обрабатывает ← и → при нажатии на любом вложенном элементе, если событие дошло до контейнера. Она отменяет стандартное действие клавиши, запрашивает соседнее изображение без перехода с одного края на другой и затем вызывает переданный `onKeyDown`.

Если вложенный элемент использует ← и → для своего управления, вызови `event.stopPropagation()` в его обработчике `onKeyDown`. Например, в текстовом поле это сохранит перемещение курсора.

```tsx
<input
    aria-label="Комментарий к фото"
    onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.stopPropagation();
        }
    }}
/>
```

При смене индекса фокус переходит на активную миниатюру только с другой зарегистрированной кнопки миниатюры. Фокус на дополнительных действиях или за пределами ленты сохраняется.

## Связанные компоненты

- [ImageGalleryExtended](ImageGalleryExtended-ai.md) предоставляет список изображений, выбранный индекс и обработчик выбора.
- [ImageGalleryExtended.PageIndicators](ImageGalleryExtendedPageIndicators-ai.md) показывает компактный ряд индикаторов с тем же выбором.
- [ImageGalleryExtended.Thumb](ImageGalleryExtended-ai.md#imagegalleryextendedthumb) отвечает за разметку и оформление стандартной кнопки.

## Stories

Истории находятся в `stories/ImageGalleryExtended/ImageGalleryExtended.stories.tsx`. Для просмотра ленты в адаптивных примерах выбери ширину от 768 px.

Файлы примеров: `stories/ImageGalleryExtended/examples/`

| Story | Example file | Что демонстрирует |
|---|---|---|
| `Playground` | `Playground.tsx` | Лента под изображением с настраиваемой высотой. |
| `Default` | `Default.tsx` | Стандартные кнопки миниатюр в десктопной ветке. |
| `CustomLayout` | `CustomLayout.tsx` | Функция `children` передаёт кнопке имя, обработчик выбора и ссылку. |
| `ManyThumbnails` | `ManyThumbnails.tsx` | Прокрутка к выбранной кнопке в ленте из 20 изображений. |
| `VisualTestsArrows` | `VisualTests.tsx` | Ленты с выбранной первой и последней миниатюрами. |

## История изменений

| Дата | Изменение |
|---|---|
| 2026-12-15 | Создан документ AI-ready для `ImageGalleryExtendedThumbnails` (TRI-210). |
| 2026-12-15 | AI-рефакторинг (TRI-210), API и поведение не изменены. |
