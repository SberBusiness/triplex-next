---
component: ImageGalleryExtendedPageIndicators
category: ImageGalleryExtended
related: [ImageGalleryExtended, ImageGalleryExtendedThumbnails, PageIndicators]
tokens: []
stories: stories/ImageGalleryExtended/ImageGalleryExtended.stories.tsx
version: "1.0"
---

# ImageGalleryExtendedPageIndicators

## Назначение

Импортируй `ImageGalleryExtended` из `@sberbusiness/triplex-next` и размести `<ImageGalleryExtended.PageIndicators />` внутри галереи. Горизонтальный ряд показывает положение выбранного изображения и позволяет перейти к другому. Используй его, когда для миниатюр мало места. Ширину экрана компонент сам не проверяет.

## Варианты и props

Обязательных props нет. Настройки ряда и отдельных кнопок передаются раздельно.

| Prop | Как использовать |
|---|---|
| `indicatorProps` | Передай объект атрибутов для всех кнопок или функцию от `{ index, page, selected }`. Индекс в `items` начинается с 0, номер страницы с 1. Флаг `selected` отмечает выбранное изображение. |
| `ref`, `className`, HTML-атрибуты | Применяются к корневому `div`. Например, `aria-label` на компоненте задаёт имя всего ряда. Пользовательский класс добавляется к классам ряда. |

Если в `items` нет описаний, задай имя каждой кнопки через функцию.

```tsx
<ImageGalleryExtended.PageIndicators
    aria-label="Фотографии квартиры"
    indicatorProps={({ page }) => ({ "aria-label": `Фото ${page}` })}
/>
```

## Дизайн-токены

Собственных токенов нет. Стили галереи центрируют ряд. Цвета кнопок и обводку фокуса задают токены [PageIndicators](../PageIndicators/PageIndicators-ai.md#дизайн-токены).

## Инварианты

- При нуле или одном изображении компонент возвращает `null`. При двух и более `forwardRef<HTMLDivElement>` указывает на корневой элемент ряда.
- `count`, `activeIndex` и `onChange` определяет контекст галереи. Выбор индикатора передаёт индекс в `onSelect`. Родитель вызывает `onChange` с новым идентификатором, а потребитель обновляет `selectedId`.
- Публичные props исключают `orientation`. Ряд использует горизонтальную ориентацию по умолчанию.
- `indicatorProps` дополняет атрибуты кнопки. Явный `aria-label` имеет приоритет над `item.alt`.

## Accessibility

Ряд имеет роль `tablist`, кнопки — `tab`. Текущая кнопка отмечена `aria-selected="true"`. Одновременно видно до пяти индикаторов, остальные скрыты через `aria-hidden`. Задавай различимые имена через `item.alt` или `indicatorProps`.

При входе по Tab фокус получает выбранная кнопка. Если она отключена, фокус получает ближайшая доступная кнопка в видимом окне. При настройке `disabled` через `indicatorProps` оставь хотя бы один доступный индикатор в видимом окне. Если все видимые индикаторы отключены, Tab пропускает весь ряд, даже если за пределами окна есть доступные индикаторы.

Клавиши ← и → выбирают соседний доступный индикатор относительно выбранного, Home и End — первый и последний доступные. Навигация пропускает кнопки с `disabled`. Если при смене индекса фокус уже внутри ряда, он переходит на кнопку, доступную для входа по Tab.

## Связанные компоненты

- [ImageGalleryExtended](ImageGalleryExtended-ai.md) предоставляет изображения и управляет выбором через `selectedId`.
- [ImageGalleryExtended.Thumbnails](ImageGalleryExtendedThumbnails-ai.md) позволяет выбрать изображение по миниатюре. В примерах `MobileView` переключает эти два представления.
- [PageIndicators](../PageIndicators/PageIndicators-ai.md) отрисовывает кнопки и обрабатывает клавиатуру. Используй его отдельно для навигации вне галереи.

## Stories

Истории находятся в `stories/ImageGalleryExtended/ImageGalleryExtended.stories.tsx`. Для просмотра индикаторов выбери ширину до 767 px включительно.

Файлы примеров: `stories/ImageGalleryExtended/examples/`

| Story | Example file | Что демонстрирует |
|---|---|---|
| `Playground` | `Playground.tsx` | Индикаторы под изображением с настраиваемой высотой. |
| `Default` | `Default.tsx` | Мобильная ветка галереи с индикаторами. |
| `CustomLayout` | `CustomLayout.tsx` | Общий выбор у индикаторов и панели навигации со счётчиком. |
| `ManyThumbnails` | `ManyThumbnails.tsx` | Окно индикаторов для 20 изображений. |

## История изменений

| Дата | Изменение |
|---|---|
| 2026-12-15 | Создан документ AI-ready для `ImageGalleryExtendedPageIndicators` (TRI-208). |
| 2026-12-15 | AI-рефакторинг (TRI-208), API и поведение не изменены. |
