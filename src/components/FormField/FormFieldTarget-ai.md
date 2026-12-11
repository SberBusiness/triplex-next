---
component: FormFieldTarget
category: FormField
related: [FormField]
tokens:
  - FormField.Target_Color_Default
  - FormField.Target_Color_Disabled
  - FormField.Target_PlaceholderColor_Default
stories: stories/SelectExtendedField/SelectExtendedField.stories.tsx
version: "1.0"
---

# FormFieldTarget

## Назначение

`FormFieldTarget` показывает выбранное значение внутри `FormField` и принимает фокус с клавиатуры. Используй его при сборке поля выбора, где значение меняется через список или другой внешний элемент. Импортируй компонент из `@sberbusiness/triplex-next`.

## Варианты и props

| Prop | Контракт |
|---|---|
| `children` | Выбранное значение в виде React-узлов. Число `0` считается значением. `null`, `undefined` и логические значения пропускаются при подсчёте узлов. |
| `placeholder` | React-узел для пустого поля. Обёртка подсказки становится видимой при фокусе или активном состоянии `FormField`. |
| `id`, `className`, `ref` | Относятся к корневому `div`. При отсутствии `id` компонент генерирует его. Пользовательский класс объединяется с классами состояния и размера. |
| `onFocus`, `onBlur` | Получают исходное событие после передачи состояния фокуса в контекст поля. |

Размер, активность и статус задавай на `FormField`. В статусе `DISABLED` компонент применяет цвет заблокированного значения и исключает корень из последовательной навигации клавишей Tab.

## Дизайн-токены

`FormField.Target_Color_Default` задаёт цвет значения, `FormField.Target_Color_Disabled` — цвет в заблокированном состоянии, `FormField.Target_PlaceholderColor_Default` — цвет подсказки. Их можно переопределить через [ThemeProvider](../ThemeProvider/ThemeProvider-ai.md).

## Инварианты

- `forwardRef<HTMLDivElement>` ведёт на фокусируемый корень. На этот узел опираются компоненты выбора.
- Наличие значения определяется через `React.Children.toArray(children)`. Результат одновременно управляет выбором между значением и подсказкой и состоянием `filled` у родителя. Отображение подсказки само по себе поле не заполняет.
- Идентификатор корневого `div` не регистрируется как `targetId`. Подпись и выбранное значение связаны через `labelId` из контекста.

## Accessibility

Помести `FormFieldLabel` в тот же `FormField`: подпись рендерится как `span`, её идентификатор попадает в `aria-labelledby` цели. Компонент сам выставляет `aria-labelledby`, `aria-disabled` и `tabIndex` после остальных HTML-атрибутов. Обычному состоянию соответствует `tabIndex={0}`, заблокированному — `tabIndex={-1}`.

Корень — `div`. Обработку открытия списка с клавиатуры, блокировку действий и ARIA-атрибуты выпадающего списка задаёт компонент выбора. Например, это делает `SelectExtendedFieldTarget`.

## Связанные компоненты

- [FormField](FormField-ai.md) передаёт размер и статус, получает состояния фокуса и заполненности.
- [FormFieldLabel](FormFieldLabel-ai.md) предоставляет идентификатор подписи.
- `SelectExtendedFieldTarget` использует атом для выбранного значения и делегирует ему фокус. Композиция описана в [SelectExtendedField](../SelectExtendedField/SelectExtendedField-ai.md).

## Stories

Основные истории: `stories/SelectExtendedField/SelectExtendedField.stories.tsx`
Файлы примеров: `stories/SelectExtendedField/examples/`

Во всех примерах атом рендерится внутри `SelectExtendedFieldTarget`.

| Story | Example file | Что демонстрирует |
|---|---|---|
| `Playground` | `Playground.tsx` | Настройка размера и состояния поля выбора. |
| `Default` | `Default.tsx` | Подсказка пустого поля и значение выбранной опции. |
| `Sizes` | `Sizes.tsx` | Отображение значения в SM, MD и LG. |
| `Statuses` | `Statuses.tsx` | Статусы контейнера, в том числе заблокированное поле. |
| `Loading` | `Loading.tsx` | Значение поля при загрузке списка. |
| `WithClearButton` | `WithClearButton.tsx` | Возврат к подсказке после очистки выбора. |
| `WithPrefixAndPostfix` | `WithPrefixAndPostfix.tsx` | Выбранное значение между префиксом и постфиксом. |
| `Example` | `Example.tsx` | Отображение подтверждённого выбора категорий. |
| `VisualTests` | `VisualTests.tsx` | Активное поле с открытым списком и длинное значение. |

## История изменений

| Дата | Изменение |
|---|---|
| 2026-12-10 | Создан документ (TRI-203). |
| 2026-12-10 | Проведён AI-рефакторинг с сохранением API и поведения (TRI-203). |
