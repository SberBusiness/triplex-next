---
component: Checkbox
category: Inputs
related: [CheckboxXGroup, CheckboxYGroup, CheckboxTree, CheckboxTreeExtended]
tokens:
  - Checkbox.Background_Default
  - Checkbox.BorderColor_Default
  - Checkbox.Checkmark_Fill_Default
  - Checkbox.Background_Hover
  - Checkbox.BorderColor_Hover
  - Checkbox.Background_Checked_Default
  - Checkbox.BorderColor_Checked_Default
  - Checkbox.Background_Disabled
  - Checkbox.Background_Error
  - Checkbox.BorderColor_Disabled
  - Checkbox.BorderColor_Error
  - Checkbox.Background_Checked_Disabled
  - Checkbox.BorderColor_Checked_Disabled
  - Checkbox.Checkmark_Fill_Disabled
  - Checkbox.BorderColor_Focus
  - Checkbox.Background_Checked_Hover
stories: stories/Checkbox/Checkbox.stories.tsx
version: "1.0"
---

# Checkbox

## Назначение

Нативный чекбокс в обёртке `<label>`, который поддерживает визуальные состояния (default / checked / disabled / focus) и режим частичного выбора через `bulk`.

Используй когда: нужен чекбокс с текстовой подписью (`children`) и стандартным поведением `<input type="checkbox">`.
Не используй когда: нужен сложный многошаговый выбор или компонент с нестандартной семантикой (тогда лучше другой control).

---

## Варианты и props

### Обязательные props

Обязательных custom-props нет.

### Опциональные props

| Prop | Тип | По умолчанию | Описание |
|---|---|---|---|
| `checked` | `boolean` | — | Состояние чекбокса (controlled). Передаётся через стандартные props `<input>`. |
| `defaultChecked` | `boolean` | — | Состояние чекбокса (uncontrolled). Передаётся через стандартные props `<input>`. |
| `disabled` | `boolean` | `false` | Блокирует взаимодействие и меняет визуальное состояние. |
| `error` | `boolean` | `false` | Помечает input как невалидный и включает рамку ошибки для доступного чекбокса. |
| `errorText` | `string` | — | Непустой текст включает состояние ошибки и выводится под чекбоксом с отступом 8 px для каждого размера. |
| `bulk` | `boolean` | `false` | Влияет на отображаемую иконку (используется bulk-иконка). Видимость checkmark всё равно определяется состоянием `checked`. |
| `size` | `EComponentSize` | `EComponentSize.MD` | Размер: `SM` / `MD` / `LG`. |
| `children` | `React.ReactNode` | — | Контент лейбла рядом с чекбоксом. Если `children` нет — класс `.nonempty` не применяется. |
| `labelAttributes` | `React.LabelHTMLAttributes<HTMLLabelElement>` | — | Дополнительные HTML-атрибуты для корневого `<label>` (например, `className`, `onFocus`). `labelAttributes.className` объединяется с `className` компонента, а не заменяет его. |
| `...inputAttributes` | `Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" \| "size">` | — | Все стандартные атрибуты `<input type="checkbox">` (включая `name`, `onChange`, `aria-label` и т.д.). |

### Ограничения использования

- DOM-структура фиксирована: корневой `<label>` → `<input type="checkbox">` → декоративные `<span>` / `<svg>` для отрисовки фона и галочки.
- `ref` прокидывается на внутренний `<input type="checkbox">`.
- `className` попадает на корневой `<label>`, стандартные атрибуты `...inputAttributes` — на `<input>`.
- Размер задаёт классы только на `<label>`: внутренние элементы (`input`, фон, галочка) стилизуются от него как потомки.
- Сообщение начинается у левого края чекбокса и использует цвет `Typography.Error_Color`.

---

## Дизайн-токены

Переопределяются через `ThemeProvider` (prop `tokens`) — см. `ThemeProvider-ai.md` →
«Как переопределять токены». Значения по умолчанию — `src/components/DesignTokens/components/Checkbox.ts`.

```text
Checkbox.Background_Default
Checkbox.BorderColor_Default
Checkbox.Checkmark_Fill_Default
Checkbox.Background_Hover
Checkbox.BorderColor_Hover
Checkbox.Background_Checked_Default
Checkbox.BorderColor_Checked_Default
Checkbox.Background_Disabled
Checkbox.Background_Error
Checkbox.BorderColor_Disabled
Checkbox.BorderColor_Error
Checkbox.Background_Checked_Disabled
Checkbox.BorderColor_Checked_Disabled
Checkbox.Checkmark_Fill_Disabled
Checkbox.BorderColor_Focus
Checkbox.Background_Checked_Hover
```

---

## Инварианты

- `forwardRef` на компоненте обязателен и должен указывать на `<input>`.
- Корневой DOM-элемент компонента — `<label>`, внутри которого находится `<input>`.
- `className` и `size` — публичные части внешнего контрактного API: не менять семантику без согласования.
- Ховер-стили объявляются только внутри `@media (hover: hover)`: на тач-устройствах браузер эмулирует `:hover` при тапе и не снимает его, из-за чего чекбокс залипал бы в состоянии ховера.

---

## Accessibility

- `error` и непустой `errorText` выставляют `aria-invalid="true"` на нативном input. При непустом `errorText` атрибут `aria-describedby` указывает на сообщение, а подпись остаётся доступным именем. Пустой `errorText` оставляет переданный `aria-describedby`.

- Компонент использует нативный `<input type="checkbox">`, поэтому поддерживает стандартную клавиатурную навигацию (Tab + Space) и семантику формы.
- Библиотека мультиязычная: текст `aria-label` / `title` не захардкожен в компоненте. При необходимости потребитель передаёт `aria-*` через `...inputAttributes`.

---

## Связанные компоненты

- `CheckboxXGroup` — группировка чекбоксов по оси X.
- `CheckboxYGroup` — группировка чекбоксов по оси Y.
- `CheckboxTree` — декларативное дерево чекбоксов (обёртка над `CheckboxTreeExtended`), поддерживает bulk-логику и распространение состояния checked по родителям/детям.
- `CheckboxTreeExtended` — расширенное дерево чекбоксов на базе `CollapsibleTreeExtended` с `Node` / `Checkbox` подкомпонентами (использует нативный `Checkbox` внутри для каждого узла).

---

## Stories

Основные истории: `stories/Checkbox/Checkbox.stories.tsx`
Файлы примеров: `stories/Checkbox/examples/`

| Story | Example file | Что демонстрирует |
|---|---|---|
| `Playground` | `PlaygroundExample.tsx` | Интерактивный контроль основных props |
| `Default` | `DefaultExample.tsx` | Минимальное использование |
| `Sizes` | `SizesExample.tsx` | Размеры `SM` / `MD` / `LG` |
| `States` | `StatesExample.tsx` | Выбранное и отключённое состояния, сообщение об ошибке до выбора |
| `VisualTests` | `VisualTestsExample.tsx` | Состояния для visual regression: размеры `SM` / `MD` / `LG` в `checked` и `checked bulk` |

---

## История изменений

| Дата | Изменение |
|---|---|
| 2026-04-16 | Приведение `Checkbox` к AI-ready: соблюдены правила `docs/ai/codestyle.md`, добавлена AI-документация и unit-тест на передачу `className` корневому `label`. |
| 2026-04-27 | Приведён в соответствие с `docs/ai/template-ai.md`: убрана секция «Ключевые особенности реализации» (содержимое перенесено в `Ограничения использования`), переставлены секции (Accessibility после Инвариантов), добавлена колонка `Example file`. |
| 2026-08-14 | AI-рефакторинг: выбор иконки галочки через компонент-переменную вместо render-функции, с `<input>` убран не влияющий на стили класс размера, JSDoc на props дополнен дефолтами, расширено unit-покрытие (размеры, `bulk`, `labelAttributes`, `onChange`, `disabled`). |
| 2026-08-20 | Исправлено залипание ховера на тач-устройствах: правила `:hover` в `Checkbox.module.less` обёрнуты в `@media (hover: hover)`. |
| 2026-12-16 | Добавлены props `error` и `errorText` для оформления ошибки валидации и доступного сообщения под чекбоксом. |
