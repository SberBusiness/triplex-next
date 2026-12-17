---
component: IslandWidgetWrapper
category: Layout
related: [IslandWidget, IslandWidgetExtraFooter]
tokens: []
stories: stories/IslandWidget/IslandWidget.stories.tsx
version: "1.0"
---

# IslandWidgetWrapper

## Назначение

`IslandWidgetWrapper` размещает дополнительный подвал под карточкой. Карточка показывает тень, пока подвал раскрыт. Если нужен только обычный подвал внутри карточки, достаточно `renderFooter` у `IslandWidget`.

Импортируй `IslandWidgetWrapper` и `IslandWidget` из `@sberbusiness/triplex-next`. Для независимых карточек используй отдельные обёртки.

```tsx
<IslandWidgetWrapper style={{ height: 500 }}>
    <IslandWidget renderHeader={renderHeader} renderBody={renderBody} />
    <IslandWidget.ExtraFooter open={showDetails}>{details}</IslandWidget.ExtraFooter>
</IslandWidgetWrapper>
```

## Варианты и props

Обёртка принимает стандартные HTML-атрибуты `div`. У неё нет собственного свойства `open`.

| Prop | Как использовать |
|---|---|
| `children` | Размести `IslandWidget.ExtraFooter` сразу после `IslandWidget`. |
| `style`, `className` | Общую высоту задавай обёртке. Виджет занимает свободное место в колонке. Пользовательский класс добавляется к базовому. |
| `ref`, HTML-атрибуты | Относятся к корневому `div` обёртки. Для доступа к самой карточке передай отдельный `ref` в `IslandWidget`. |

## Дизайн-токены

Собственных токенов нет. Карточка использует `IslandWidget.ExtraFooter_Shadow` для тени, дополнительный подвал — `IslandWidget.ExtraFooter_Background` для фона. Оба токена настраиваются через [ThemeProvider](../ThemeProvider/ThemeProvider-ai.md).

## Инварианты

- `IslandWidgetWrapper` — самостоятельный именованный экспорт пакета. Сохраняй `forwardRef<HTMLDivElement>` и корневой `div` с вертикальной раскладкой.
- Внутренний `IslandWidgetLayoutContext` действует в пределах ближайшей обёртки. Карточка получает из него признак `hasExtraFooter`.
- Контекст вычисляет `hasExtraFooter` по счётчику регистраций и передаёт стабильные обработчики. Смена ссылок на обработчики повторно запустила бы эффект регистрации подвала.

## Accessibility

Обёртка не создаёт остановку Tab и не управляет фокусом. При необходимости задай группе роль и доступное имя через HTML-атрибуты. Состояние `aria-expanded` относится к кнопке, которая управляет конкретным подвалом.

## Связанные компоненты

- [IslandWidget](IslandWidget-ai.md) читает признак раскрытого подвала и рисует тень под карточкой.
- [IslandWidget.ExtraFooter](IslandWidgetExtraFooter-ai.md) регистрируется в ближайшей обёртке на время раскрытия.

## Stories

Истории находятся в `stories/IslandWidget/IslandWidget.stories.tsx`.

Файлы примеров: `stories/IslandWidget/examples/`

| Story | Example file | Что демонстрирует |
|---|---|---|
| `WithFooterAndExtraFooter` | `WithFooterAndExtraFooterExample.tsx` | Общая обёртка карточки с обычным подвалом и дополнительного блока. |
| `WithoutFooterAndWithExtraFooter` | `WithoutFooterAndWithExtraFooterExample.tsx` | Раскладка без обычного подвала. |
| `WithExtraFooterAndIslandWidgetHeight` | `WithExtraFooterAndIslandWidgetHeightExample.tsx` | Фиксированная высота обёртки 500 px. |
| `VisualTests` | `WithFooterAndExtraFooterExample.tsx` | Стык карточки и раскрытого подвала на двух ширинах экрана. |

## История изменений

| Дата | Изменение |
|---|---|
| 2026-12-15 | Создан документ AI-ready для `IslandWidgetWrapper` (TRI-216). |
| 2026-12-15 | AI-рефакторинг (TRI-216), API и поведение не изменены. |
