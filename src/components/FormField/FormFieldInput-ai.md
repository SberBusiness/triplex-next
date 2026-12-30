---
component: FormFieldInput
category: FormField
related: [FormField, SuggestField]
tokens:
  - FormField.Input_Color_Default
  - FormField.Input_Color_Disabled
  - FormField.Placeholder_Color
stories: stories/FormField/FormField.stories.tsx
version: "1.0"
---

# FormFieldInput

## Назначение

`FormFieldInput` добавляет однострочный ввод в составной `FormField`. Он сообщает контейнеру о фокусе и заполненности, чтобы подпись и кнопка очистки реагировали на ввод. Для готового текстового поля с подписью используй `TextField`.

Именованный экспорт `FormFieldInput` и статическое поле `SuggestField.Input` указывают на один компонент. Оба доступны из `@sberbusiness/triplex-next`.

## Варианты и props

| Prop | Как использовать |
|---|---|
| `value`, `onChange` | Для управляемого ввода передай значение и обновляй его в обработчике. Новое значение из props также обновит заполненность поля. |
| `defaultValue` | Начальное значение неуправляемого поля. После монтирования заполненность следует за вводом пользователя. Число `0` считается заполненным значением. |
| `render` | По умолчанию рендерится `input`. Для своего элемента передай функцию, например `render={(props, ref) => <input {...props} ref={ref} type="search" />}`. Первый аргумент содержит в том числе `id`, классы, `disabled` и обработчики поля. |
| `id`, `className`, HTML-атрибуты | Явный `id` связывает поле с подписью. При отсутствии `id` компонент генерирует его. Пользовательский класс добавляется к классам поля. |

Размер оформления и блокировку задавай на `FormField` через `size` и `status`. Статус `EFormFieldStatus.DISABLED` передаёт нативный `disabled` элементу ввода. `placeholder` виден, когда поле активно: при фокусе или с `active` у `FormField`.

## Дизайн-токены

`FormField.Input_Color_Default` и `FormField.Input_Color_Disabled` задают цвет значения, `FormField.Placeholder_Color` — цвет подсказки. Переопределяй их через prop `tokens` у [ThemeProvider](../ThemeProvider/ThemeProvider-ai.md).

## Инварианты

- `forwardRef<HTMLInputElement>` ведёт на элемент ввода. В режиме `render` за передачу полученного ref на этот элемент отвечает потребитель.
- Идентификатор регистрируется как `targetId` в контексте ближайшего `FormField`. При смене `id` или размонтировании очищается только собственная регистрация.
- При вводе, фокусе и потере фокуса компонент читает текущее значение из DOM. Пользовательские обработчики получают исходное событие.
- Имена CSS-анимаций в LESS и обработчик `onAnimationStart` связаны. Начало автозаполнения выставляет `filled`, отмена пересчитывает его по текущему значению.

## Accessibility

Размести `FormFieldLabel` в том же `FormField`, чтобы поле получило доступное имя через `htmlFor` и `id`. При пользовательском рендере передай предоставленный `id` самому элементу ввода. Если видимой подписи нет, задай доступное имя через `aria-label` или `aria-labelledby`. Для текста ошибки передай полю `aria-invalid` и свяжи сообщение через `aria-describedby`.

## Связанные компоненты

- [FormField](FormField-ai.md) предоставляет размер и статус, принимает состояние ввода.
- [FormFieldLabel](FormFieldLabel-ai.md) использует опубликованный идентификатор и состояние контейнера.
- [SuggestField](../SuggestField/SuggestField-ai.md) предоставляет этот же атом как `SuggestField.Input` для настройки ввода в поле с подсказками.

## Stories

Основные истории: `stories/FormField/FormField.stories.tsx`
Файлы примеров: `stories/FormField/examples/`

| Story | Example file | Что демонстрирует |
|---|---|---|
| `Playground` | `PlaygroundExample.tsx` | Ввод с настраиваемыми параметрами контейнера. |
| `Default` | `DefaultExample.tsx` | Управляемый ввод с подписью. |
| `WithPrefixAndPostfix` | `WithPrefixAndPostfixExample.tsx` | Ввод с элементами по краям поля. |
| `WithClearButton` | `WithClearButtonExample.tsx` | Очистка управляемого значения. |
| `WithCounter` | `WithCounterExample.tsx` | Ограничение длины и счётчик символов. |
| `States` | `StatesExample.tsx` | Ввод в разных статусах, включая блокировку. |
| `Sizes` | `SizesExample.tsx` | Три размера контейнера. |
| `VisualTests` | `VisualTestsExample.tsx` | Пустые активные поля в трёх размерах. |

## История изменений

| Дата | Изменение |
|---|---|
| 2026-12-09 | Создан документ (TRI-197). |
| 2026-12-09 | Проведён AI-рефакторинг (TRI-197) с сохранением API и поведения. |
