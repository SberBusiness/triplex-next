---
component: FormFieldMaskedInput
category: FormField
related: [FormField, FormFieldInput]
tokens:
  - FormField.Placeholder_Color
  - FormField.Input_Color_Disabled
stories: stories/FormField/FormField.stories.tsx
version: "1.0"
---

# FormFieldMaskedInput

## Назначение

`FormFieldMaskedInput` форматирует однострочный ввод по маске и показывает, какие позиции осталось заполнить. Используй его при ручной сборке `FormField`. Для готового поля с подписью и описанием есть [MaskedField](../MaskedField/MaskedField-ai.md). Оба компонента экспортируются из `@sberbusiness/triplex-next`.

## Варианты и props

| Prop | Контракт |
|---|---|
| `value`, `onChange` | Поле управляемое. Передавай строку, для пустого поля — `""`. В обработчике сохраняй `event.target.value` с разделителями маски. |
| `mask` | Обязательный массив. Строка задаёт фиксированный символ, регулярное выражение принимает символ ввода. Готовые варианты находятся в `FormFieldMaskedInput.presets.masks`. |
| `placeholderMask`, `placeholderChar` | Вид оставшихся позиций. Например, `presets.placeholderMasks.date` показывает `дд.мм.гггг`. Символ-заполнитель по умолчанию — `"0"`. |
| `placeholder` | Обычная подсказка пустого input. Пустое активное поле (в фокусе или с `active` у `FormField`) показывает её, а если она не задана — подсказку маски. |
| `ref`, `className` | Применяются к корневому `div`. |
| `forwardedRef`, `id`, `aria-*` | Относятся к внутреннему `input`. Для программного фокуса используй `forwardedRef`. |

Для телефона и SWIFT передавай сам массив из `presets.masks.phone` или `presets.masks.swiftCode`. Встроенная обработка выбирается по ссылке на пресет. Телефон нормализуется для российского префикса, а SWIFT при вводе переводится в верхний регистр.

## Дизайн-токены

`FormField.Placeholder_Color` задаёт цвет незаполненной части маски, `FormField.Input_Color_Disabled` — её цвет при блокировке. Цвет введённого текста определяет вложенный `FormFieldInput`. Токены переопределяются через [ThemeProvider](../ThemeProvider/ThemeProvider-ai.md).

## Инварианты

- Сохраняй оба назначения ref и статическое свойство `FormFieldMaskedInput.presets`.
- Внутренний контролируемый input получает только `value`. При рендере нужно убрать `defaultValue`, который передаёт `react-text-mask`.
- Слой с подсказкой и поле используют одно нормализованное значение. Для телефонного пресета в input передаётся форматированный номер. Для остальных масок передаётся исходное значение, чтобы пользователь мог удалить автоматически добавленный разделитель.
- Размер и блокировку задаёт родительский `FormField`. При `EFormFieldStatus.DISABLED` внутренний input получает нативный `disabled`.

## Accessibility

Размести `FormFieldLabel` в том же `FormField`. Вложенный `FormFieldInput` регистрирует свой идентификатор для связи с подписью. Слой с подсказкой маски скрыт от скринридера через `aria-hidden`. Если пользователю нужно знать формат, добавь текстовую инструкцию и свяжи её с input через `aria-describedby`.

## Связанные компоненты

- [FormField](FormField-ai.md) предоставляет размер, статус, состояния активности и заполненности.
- `FormFieldInput` рендерит доступный элемент ввода и связывает его с контекстом поля.

## Stories

Основные истории: `stories/FormField/FormField.stories.tsx`
Файлы примеров: `stories/FormField/examples/`

| Story | Example file | Что демонстрирует |
|---|---|---|
| `MaskedInput` | `MaskedInputExample.tsx` | Управляемый ввод телефона и номера карты, текстовая подсказка и подсказка маски. |
| `VisualTests` | `VisualTestsExample.tsx` | Заполненная маска карты в трёх размерах поля. |

## История изменений

| Дата | Изменение |
|---|---|
| 2026-12-09 | Создан документ (TRI-198). |
| 2026-12-09 | Проведён AI-рефакторинг расчёта подсказки маски и передачи ref (TRI-198). Подсказка пересчитывается в том же рендере при изменении `value` или `mask`. |
| 2026-12-30 | TRIPLEX-1088: подсказка маски видна в активном поле (`active` у `FormField`), а не только при фокусе. |
