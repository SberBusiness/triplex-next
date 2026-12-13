---
component: FormFieldLabel
category: FormField
related: [FormField]
tokens:
  - FormField.Label_Color_Default
  - FormField.Label_Color_Disabled
stories: stories/FormField/FormField.stories.tsx
version: "1.0"
---

# FormFieldLabel

## Назначение

`FormFieldLabel` подписывает элемент ввода или выбора внутри `FormField`. Размести подпись рядом с `FormFieldInput`, `FormFieldTextarea`, `FormFieldMaskedInput` или `FormFieldTarget` в одном контейнере. Компонент доступен как именованный экспорт из `@sberbusiness/triplex-next`.

## Варианты и props

| Prop | Как использовать |
|---|---|
| `children` | Текст подписи внутри корневого элемента. |
| `floating` | По умолчанию вычисляется как `filled \|\| active` из контекста. Явные `true` и `false` имеют приоритет. В плавающем состоянии текст поднимается и уменьшается в размере LG, а в SM и MD скрывается. |
| `id` | Собственный идентификатор подписи, доступный в контексте как `labelId`. При отсутствии prop компонент генерирует его. |
| `style`, `className` | Горизонтальные отступы учитывают ширину префикса и постфикса. По умолчанию с каждой стороны 12 px. Пользовательский `style` может переопределить позиции. `className` добавляется к корневому элементу. |

Размер и статус подпись получает от `FormField`. Состояние `active` контейнера включает как фокус поля, так и явно заданный prop `active`.

## Дизайн-токены

`FormField.Label_Color_Default` задаёт цвет текста в обычном состоянии, `FormField.Label_Color_Disabled` — при блокировке поля. Оба переопределяются через prop `tokens` у [ThemeProvider](../ThemeProvider/ThemeProvider-ai.md).

## Инварианты

- Корневой тег определяется наличием `targetId` в контексте. До регистрации элемента ввода рендерится `span`. После регистрации корень заменяется на `label` до отрисовки браузером.
- `forwardRef<HTMLElement>` указывает на текущий корень. Потребитель ref должен учитывать, что при замене тега меняется и DOM-узел.
- `floating` управляет только оформлением. Связь с элементом ввода определяется его идентификатором.

## Accessibility

С `FormFieldInput`, `FormFieldMaskedInput` и `FormFieldTextarea` компонент рендерит `label` с `htmlFor`, равным зарегистрированному `id` поля. При смене идентификатора связь обновляется.

С `FormFieldTarget` подпись остаётся `span`: доступное имя задаёт сам `FormFieldTarget`, передавая `labelId` в `aria-labelledby`. Для собственной цели на базе `div` передай подписи явный `id` и укажи его в `aria-labelledby` цели.

## Связанные компоненты

- [FormField](FormField-ai.md) хранит идентификаторы, состояние поля и размеры префикса и постфикса.
- [FormFieldInput](FormFieldInput-ai.md) регистрирует идентификатор для нативной связи с подписью.

## Stories

Основные истории: `stories/FormField/FormField.stories.tsx`
Файлы примеров: `stories/FormField/examples/`

| Story | Example file | Что демонстрирует |
|---|---|---|
| `Playground` | `PlaygroundExample.tsx` | Настраиваемая подпись. |
| `Default` | `DefaultExample.tsx` | Подпись однострочного поля. |
| `WithPrefixAndPostfix` | `WithPrefixAndPostfixExample.tsx` | Положение подписи между префиксом и постфиксом. |
| `WithClearButton` | `WithClearButtonExample.tsx` | Подпись поля с кнопкой очистки. |
| `WithCounter` | `WithCounterExample.tsx` | Подпись и отдельный счётчик символов. |
| `States` | `StatesExample.tsx` | Подпись в обычном и заблокированном поле, при ошибке и предупреждении. |
| `Textarea` | `TextareaExample.tsx` | Подпись многострочного поля. |
| `Sizes` | `SizesExample.tsx` | Подписи в SM, MD и LG. |
| `MaskedInput` | `MaskedInputExample.tsx` | Подписи полей с масками телефона и карты. |
| `VisualTests` | `VisualTestsExample.tsx` | Плавающие подписи заполненных и активных полей в трёх размерах. |

## История изменений

| Дата | Изменение |
|---|---|
| 2026-12-09 | Создан документ (TRI-199). |
| 2026-12-09 | Проведён AI-рефакторинг (TRI-199) с сохранением API и поведения. |
