---
component: IslandWidgetExtraFooter
category: Layout
related: [IslandWidget, IslandWidgetWrapper, ExpandAnimation]
tokens:
  - IslandWidget.ExtraFooter_Background
stories: stories/IslandWidget/IslandWidget.stories.tsx
version: "1.0"
---

# IslandWidgetExtraFooter

## Назначение

`IslandWidget.ExtraFooter` раскрывает дополнительный блок под карточкой. Используй его, когда содержимое должно открываться независимо от основного виджета. Для постоянных действий внутри карточки подходит `renderFooter` с `IslandWidget.Footer`.

Импортируй `IslandWidget` и `IslandWidgetWrapper` из `@sberbusiness/triplex-next`. Размести дополнительный подвал сразу после виджета в общей обёртке.

```tsx
<IslandWidgetWrapper>
    <IslandWidget renderHeader={renderHeader} renderBody={renderBody} />
    <IslandWidget.ExtraFooter open={showDetails}>{details}</IslandWidget.ExtraFooter>
</IslandWidgetWrapper>
```

## Варианты и props

| Prop | Как использовать |
|---|---|
| `open` | Управляет раскрытием на любой ширине экрана. По умолчанию `false`. Состояние хранит потребитель. |
| `children` | Содержимое внутри `ExpandAnimation`. При закрытии остаётся в DOM. |
| `className`, `style`, HTML-атрибуты | Применяются к внешнему `div`. Пользовательский класс добавляется к базовому. |

## Дизайн-токены

`IslandWidget.ExtraFooter_Background` задаёт фон дополнительного подвала. Тень над ним рисует сам виджет с помощью `IslandWidget.ExtraFooter_Shadow`. Значения определены в [IslandWidget.ts](../DesignTokens/components/IslandWidget.ts) и переопределяются через [ThemeProvider](../ThemeProvider/ThemeProvider-ai.md).

## Инварианты

- Публичный путь — статическое поле `IslandWidget.ExtraFooter`. У части нет отдельного именованного экспорта из пакета и нет поддержки `ref`. Корневой элемент — `div`.
- При `open={true}` эффект регистрирует подвал в ближайшем `IslandWidgetWrapper`. При закрытии или размонтировании эффект снимает регистрацию. Пока открыт другой подвал, тень остаётся.
- Без обёртки раскрытие работает, но карточка не получает сигнал для отображения тени.
- Верхний отступ −24 px и внутренний отступ 24 px позволяют фону заходить под скруглённые углы карточки. Вставка промежутка между соседями нарушит стык.

## Accessibility

Кнопку раскрытия добавляет потребитель. Передай ей `aria-expanded={showDetails}` и свяжи `aria-controls` с уникальным `id` подвала. Оставь кнопку доступной при закрытом подвале. После завершения сворачивания `ExpandAnimation` скрывает содержимое через `visibility: hidden`. Если закрытие инициировано изнутри, позаботься о возврате фокуса на кнопку.

## Связанные компоненты

- [IslandWidget](IslandWidget-ai.md) показывает тень под карточкой. Сворачивание тела виджета на мобильном экране не управляет `open` дополнительного подвала.
- [IslandWidgetWrapper](IslandWidgetWrapper-ai.md) связывает карточку и раскрытые подвалы через контекст.
- [ExpandAnimation](../ExpandAnimation/ExpandAnimation-ai.md) анимирует высоту содержимого при изменении `open`.

## Stories

Истории находятся в `stories/IslandWidget/IslandWidget.stories.tsx`.

Файлы примеров: `stories/IslandWidget/examples/`

| Story | Example file | Что демонстрирует |
|---|---|---|
| `WithFooterAndExtraFooter` | `WithFooterAndExtraFooterExample.tsx` | Обычный подвал и управляемый дополнительный блок. |
| `WithoutFooterAndWithExtraFooter` | `WithoutFooterAndWithExtraFooterExample.tsx` | Раскрытие без `renderFooter`. |
| `WithExtraFooterAndIslandWidgetHeight` | `WithExtraFooterAndIslandWidgetHeightExample.tsx` | Раскрытие при фиксированной высоте обёртки. |
| `VisualTests` | `WithFooterAndExtraFooterExample.tsx` | Открытый подвал и тень под карточкой после нажатия кнопки. |

## История изменений

| Дата | Изменение |
|---|---|
| 2026-12-15 | Создан документ AI-ready для `IslandWidgetExtraFooter` (TRI-211). |
| 2026-12-15 | AI-рефакторинг (TRI-211), API и поведение не изменены. |
