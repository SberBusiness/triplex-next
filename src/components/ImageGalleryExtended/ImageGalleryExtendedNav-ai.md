---
component: ImageGalleryExtendedNav
category: ImageGalleryExtended
related: [ImageGalleryExtended]
tokens: []
stories: stories/ImageGalleryExtended/ImageGalleryExtended.stories.tsx
version: "1.0"
---

# ImageGalleryExtendedNav

## Назначение

Импортируй `ImageGalleryExtended` из `@sberbusiness/triplex-next` и используй `<ImageGalleryExtended.Nav>` внутри галереи. Компонент передаёт состояние навигации в функцию `children`. Помести его внутрь `.Main` для стрелок поверх изображения или рядом с `.Main` для панели с кнопками и счётчиком.

## Варианты и props

Единственный обязательный prop — функция `children(state)`, возвращающая React-узлы. Поля её аргумента определены в `IImageGalleryNavState`.

| Поле состояния | Как использовать |
|---|---|
| `onPrev`, `onNext` | Передай в `onClick` кнопок. Контейнер вычислит соседнее изображение и вызовет свой `onChange` с его идентификатором, если выбор изменился. |
| `selectedIndex`, `itemsCount` | Индекс выбранного элемента с нуля и текущая длина массива. Для счётчика в непустой галерее показывай `selectedIndex + 1` из `itemsCount`. |
| `isFirst`, `isLast` | Передай в `disabled` кнопок «Назад» и «Вперёд» соответственно. При одном изображении оба флага истинны. |

## Дизайн-токены

Компонент возвращает результат `children` во фрагменте React. Оформление и токены определяют кнопки и другие элементы, созданные потребителем.

## Инварианты

- Позицию определяет ближайший `ImageGalleryExtended`. Для обновления выбранного изображения потребитель передаёт новый `selectedId` в ответ на `onChange`. При изменении порядка `items` индекс пересчитывается по идентификатору.
- Для пустой галереи ориентируйся на `itemsCount === 0` и верни `null`, если панель должна скрыться. Это важно для навигации, размещённой рядом с `.Main`: её render-функция по-прежнему вызывается.
- У компонента нет собственного DOM-узла. Для доступа к элементу панели передавай `ref` в разметке, которую возвращает `children`.

## Accessibility

Для действий используй нативные кнопки. Передай стрелкам доступные имена, например `aria-label="Следующее изображение"`, и выставляй `disabled` по флагам границ. Фокус и семантика принадлежат элементам, возвращённым из `children`. Навигацию клавишами ← и → при фокусе на корне галереи обрабатывает родительский `ImageGalleryExtended`.

## Связанные компоненты

- [ImageGalleryExtended](ImageGalleryExtended-ai.md) вычисляет индекс выбранного изображения и предоставляет обработчики переходов.
- [ImageGalleryExtended.Main](ImageGalleryExtendedMain-ai.md) служит областью позиционирования для `ImageGalleryExtended.Arrow`, если навигация вложена в изображение.

## Stories

Основные истории: `stories/ImageGalleryExtended/ImageGalleryExtended.stories.tsx`
Файлы примеров: `stories/ImageGalleryExtended/examples/`

| Story | Example file | Что демонстрирует |
|---|---|---|
| `Playground` | `Playground.tsx` | Стрелки внутри настраиваемой области изображения. |
| `Default` | `Default.tsx` | Передача обработчиков и флагов в штатные стрелки. |
| `MainOnly` | `MainOnly.tsx` | Переключение изображений стрелками без миниатюр. |
| `CustomLayout` | `CustomLayout.tsx` | Пользовательские кнопки и счётчик позиции рядом с изображением. |
| `ManyThumbnails` | `ManyThumbnails.tsx` | Стрелки и лента миниатюр с общим выбором. |
| `VisualTestsArrows` | `VisualTests.tsx` | Состояния стрелок в начале и конце галереи. |

## История изменений

| Дата | Изменение |
|---|---|
| 2026-12-10 | Создан документ (TRI-207). |
| 2026-12-10 | Подтверждён AI-рефакторинг навигации (TRI-207). |
