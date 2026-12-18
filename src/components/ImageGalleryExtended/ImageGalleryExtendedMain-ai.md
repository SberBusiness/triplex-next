---
component: ImageGalleryExtendedMain
category: ImageGalleryExtended
related: [ImageGalleryExtended, MobileView]
tokens: []
stories: stories/ImageGalleryExtended/ImageGalleryExtended.stories.tsx
version: "1.0"
---

# ImageGalleryExtendedMain

## Назначение

Импортируй `ImageGalleryExtended` из `@sberbusiness/triplex-next` и размести `<ImageGalleryExtended.Main />` внутри галереи. Компонент показывает крупное изображение, соответствующее `selectedId` родителя. Внутрь можно вложить стрелки или подпись поверх изображения.

## Варианты и props

| Prop | Контракт |
|---|---|
| `height` | По умолчанию `"auto"`: высота 504 px на десктопе и 264 px на мобильном. Число задаёт высоту в пикселях, строка принимает CSS-значение, например `"40vh"`. |
| `withBlur` | При `true` за изображением появляется его размытая копия, заполняющая свободное место по краям. По умолчанию выключено. |
| `onImageClick` | Делает изображение кнопкой. Обработчик получает индекс нажатого изображения в `items`, начиная с нуля. Для получения идентификатора используй `items[index].id`. |
| `children` | Разметка поверх изображения, например `ImageGalleryExtended.Nav` со стрелками. |
| `ref`, `className`, `style`, HTML-атрибуты | Применяются к корневому `div`. Пользовательский класс объединяется с классом области изображения. |

## Дизайн-токены

У области изображения нет собственных цветовых токенов. Высота передаётся в стили через внутреннюю переменную `--triplex-next-runtime-ImageGalleryExtended-Main_Height`. Для настройки экземпляра используй prop `height`. Цветовые токены стрелок в общем LESS-модуле относятся к `ImageGalleryExtended.Arrow`.

## Инварианты

- `forwardRef<HTMLDivElement>` указывает на область изображения. Если в контексте отсутствует выбранный элемент, компонент возвращает `null` вместе со всем вложенным содержимым.
- На десктопе рендерится один слайд. На мобильном при одном изображении используется тот же слайд, при нескольких — лента с соседними изображениями. Горизонтальный свайп в ленте запрашивает переход у родителя после завершения анимации.
- Явная высота переопределяет адаптивную высоту в обоих режимах. При возврате к `"auto"` применяются значения из LESS.

## Accessibility

Укажи содержательный `alt` в элементе массива `items`. При переданном `onImageClick` текст изображения задаёт доступное имя нативной кнопки. Декоративная размытая копия получает `alt=""` и `aria-hidden="true"`.

## Связанные компоненты

- [ImageGalleryExtended](ImageGalleryExtended-ai.md) предоставляет список изображений, выбранный индекс и обработчики переходов.
- [MobileView](../MobileView/MobileView-ai.md) выбирает между десктопным слайдом и мобильным представлением.
- [ImageGalleryExtended.Nav](ImageGalleryExtendedNav-ai.md) позволяет разместить кнопки перехода поверх изображения.

## Stories

Основные истории: `stories/ImageGalleryExtended/ImageGalleryExtended.stories.tsx`
Файлы примеров: `stories/ImageGalleryExtended/examples/`

| Story | Example file | Что демонстрирует |
|---|---|---|
| `Playground` | `Playground.tsx` | Настройка высоты и размытия. |
| `Default` | `Default.tsx` | Крупное изображение со стрелками. |
| `MainOnly` | `MainOnly.tsx` | Область с размытием и стрелками без миниатюр. |
| `CustomLayout` | `CustomLayout.tsx` | Высота 400 px и отдельная панель навигации. |
| `ManyThumbnails` | `ManyThumbnails.tsx` | Активное изображение над длинной лентой миниатюр. |
| `OpenFromAvatar` | `OpenFromAvatar.tsx` | Крупное изображение высотой 592 px в LightBox, открытом из аватара. |
| `VisualTestsArrows` | `VisualTests.tsx` | Первый и последний слайды со стрелками. |

## История изменений

| Дата | Изменение |
|---|---|
| 2026-12-10 | Создан документ (TRI-206). |
| 2026-12-10 | Проведён AI-рефакторинг рендера одиночного слайда (TRI-206). |
