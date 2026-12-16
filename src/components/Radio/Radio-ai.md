---
component: Radio
category: Inputs
related: [RadioXGroup, RadioYGroup, Text]
tokens:
  - Radio.Background_Default
  - Radio.BorderColor_Default
  - Radio.Dot_Default
  - Radio.Background_Checked_Default
  - Radio.BorderColor_Checked_Default
  - Radio.Background_Hover
  - Radio.Background_Disabled
  - Radio.BorderColor_Disabled
  - Radio.Background_Error
  - Radio.BorderColor_Error
  - Radio.Background_Checked_Disabled
  - Radio.BorderColor_Checked_Disabled
  - Radio.Dot_Disabled
  - Radio.BorderColor_Focused
  - Radio.Background_Checked_Hover
stories: stories/Radio/Radio.stories.tsx
version: "1.0"
---

# Radio

## Назначение

Радио-кнопка с необязательной текстовой подписью в обёртке `<label>`. Выбор,
события и участие в форме обеспечивает нативный `<input type="radio">`;
компонент задаёт размеры и оформление выбранного, недоступного, наведённого
и сфокусированного состояния.

Используй когда: пользователь должен выбрать один вариант из нескольких.
Связывай варианты общим `name` и задавай каждому собственный `value`.

Не используй когда: требуется независимый выбор нескольких значений — нужен
`Checkbox`; для длинного списка вариантов удобнее `SelectField`.

---

## Варианты и props

### Обязательные props

Обязательных custom-props нет. Для доступного имени передавай видимую подпись
через `children` либо `aria-label` / `aria-labelledby` для самого input.

### Опциональные props

| Prop | По умолчанию | Описание |
|---|---|---|
| `size` | `EComponentSize.MD` | `SM` / `MD` / `LG`; диаметр индикатора 16 / 24 / 28px, текст `B4` / `B3` / `B2` соответственно |
| `children` | — | Содержимое подписи, отображаемое через `Text` с `tag="div"` |
| `labelAttributes` | — | HTML-атрибуты корневого `<label>`; его `className` объединяется с внутренними классами label |
| `className` | — | Дополнительный класс внутреннего `<input>`, а не корневого label |
| `checked` | — | Управляемый выбор; обновляй его в ответ на `onChange` либо передавай `readOnly` для фиксированного состояния |
| `defaultChecked` | — | Начальный выбор в неуправляемом режиме |
| `disabled` | `false` | Нативно блокирует выбор, исключает из Tab-навигации и меняет оформление; выбранность сохраняется |
| `error` | `false` | Помечает input как невалидный и включает рамку ошибки для доступной радио-кнопки. |
| `errorText` | — | Помечает input как невалидный и выводит сообщение под радио-кнопкой с отступом 8px во всех размерах. |
| `name`, `value` | — | Общий `name` связывает варианты в нативную группу, `value` определяет значение в событии и форме |
| `onChange` | — | Нативный React change-event; выбранный вариант доступен через `event.target.value` и `event.target.checked` |
| Остальные input-атрибуты | — | `id`, `required`, `aria-*`, обработчики и другие стандартные атрибуты уходят на input; `type` и HTML `size` исключены из API |

### Ограничения использования

- Собственного состояния выбора нет. Не смешивай `checked` и `defaultChecked`.
  Повторное нажатие на выбранный вариант не снимает выбор и не вызывает новый
  `onChange`.
- `RadioXGroup` и `RadioYGroup` задают компоновку и роль группы, но не управляют
  выбором. Даже внутри них общий `name` необходимо передать самим Radio.
- Класс `nonempty` и обёртка `Text` зависят от truthiness `children`. Без подписи
  дополнительный отступ не применяется. Существующая особенность: числовой `0`
  выводится React как текст без `Text` и класса `nonempty`; для числовой подписи
  передавай строку (`String(value)`).
- Темизация задаётся через `ThemeProvider`, отдельного prop `theme` у Radio нет.

---

## Дизайн-токены

Переопределяются через `ThemeProvider` (prop `tokens`) — см.
`src/components/ThemeProvider/ThemeProvider-ai.md` → «Как переопределять токены».
Значения по умолчанию — `src/components/DesignTokens/components/Radio.ts`.

```text
Radio.Background_Default
Radio.BorderColor_Default
Radio.Dot_Default
Radio.Background_Checked_Default
Radio.BorderColor_Checked_Default
Radio.Background_Hover
Radio.Background_Disabled
Radio.BorderColor_Disabled
Radio.Background_Error
Radio.BorderColor_Error
Radio.Background_Checked_Disabled
Radio.BorderColor_Checked_Disabled
Radio.Dot_Disabled
Radio.BorderColor_Focused
Radio.Background_Checked_Hover
```

`Background_Error` и `BorderColor_Error` задают фон и рамку ошибки для доступного невыбранного варианта. Цвет сообщения задаёт `Typography.Error_Color`.
Токены `BorderColor` содержат готовое значение `box-shadow`. `BorderColor_Focused` задаёт рамку клавиатурного фокуса через `:focus-visible`.

---

## Инварианты

- Сохраняй `forwardRef<HTMLInputElement>` и `displayName = "Radio"`.
  Ref указывает на input, корневой DOM-элемент остаётся label.
- DOM-порядок `label` → `input` + соседний `span.radioIcon` + необязательный
  `Text` важен: выбранность, недоступность и фокус индикатора стилизуются
  соседними CSS-селекторами.
- `className` относится к input, `labelAttributes.className` — к label.
  Не меняй распределение атрибутов между ними.
- Сохраняй публичные `IRadioProps`, значения `EComponentSize`, barrel-экспорты
  и существующие имена классов / дизайн-токенов.
- Классы размеров стоят на input и label. Не удаляй их при рефакторинге:
  вложенные элементы и подпись зависят от размера.
- Сохраняй нативную семантику `name`, `checked`, `defaultChecked`, `disabled`
  и событий; дополнительных обработчиков клавиатуры в компоненте нет.

---

## Accessibility

- `error` и непустой `errorText` выставляют `aria-invalid="true"` на нативном input. Для непустого `errorText` атрибут `aria-describedby` указывает на сообщение, которое читается отдельно от лейбла.

- Роль `radio` и состояние выбранности обеспечивает нативный input. Вложенный
  label связывает видимую подпись с input и делает её кликабельной.
- Без видимой подписи передавай `aria-label` либо корректную ссылку
  `aria-labelledby` на input; атрибуты label его доступное имя не заменяют.
- Tab, Space и навигацию внутри нативной группы обеспечивает браузер.
  Фокус индикатора показывается через `:focus-visible`.
- Для названия группы используй `fieldset` с `legend` либо именованный
  контейнер `role="radiogroup"`. Групповая роль сама по себе не заменяет
  общий `name` у Radio.
- `disabled` применяется к самому input. Компонент не хардкодит текст
  `aria-label` / `title`: локализацию задаёт потребитель.

---

## Связанные компоненты

- `RadioXGroup` — горизонтальная компоновка Radio с настраиваемым отступом
  и ролью `radiogroup`; см. `RadioXGroup-ai.md`.
- `RadioYGroup` — вертикальная компоновка Radio с ролью `radiogroup`;
  см. `RadioYGroup-ai.md`.
- `Text` — рендерится внутри Radio для подписи. Его размер зависит от `size`
  Radio: `SM` → `B4`, `MD` → `B3`, `LG` → `B2`.

---

## Stories

Основные истории: `stories/Radio/Radio.stories.tsx`
Файлы примеров: `stories/Radio/examples/`

| Story | Example file | Что демонстрирует |
|---|---|---|
| `Playground` | `Playground.tsx` | Controls для подписи, размера, выбранности, disabled, ошибки и её текста |
| `Default` | `Default.tsx` | Минимальная радио-кнопка с размером MD |
| `Sizes` | `Sizes.tsx` | Подписанные размеры SM / MD / LG |
| `States` | `States.tsx` | Управляемый выбор с общим `name`, отключённые варианты и ошибка до выбора |
| `WithoutLabel` | `WithoutLabel.tsx` | Все размеры и комбинации checked / disabled без видимой подписи, с aria-label |
| `VisualTests` | `VisualTests.tsx` | Клавиатурный фокус через play, hover невыбранного варианта, checked / disabled всех размеров и длинная подпись |
| `VisualTestsCheckedHover` | — | Тот же renderer, hover выбранного варианта |

Примеры компоновки Radio в группах — в stories `RadioXGroup` и `RadioYGroup`.

Visual-истории скрыты из autodocs и sidebar тегами `!autodocs` / `!dev`, но снимаются
test-runner'ом на viewport xs / xl. Из скриншот-тестов исключены Playground
(интерактивный) и Default (MD покрыт `Sizes`).

Для hover задан opt-in параметр `testRunner.hoverSelector`: synthetic
`userEvent.hover` из play не включает CSS `:hover`, поэтому test-runner
перемещает реальный указатель после каждого remount. Указатель в одном снимке
может стоять только над одним элементом, поэтому hover выбранного варианта
вынесен в `VisualTestsCheckedHover`. Baseline-файлы генерируются только
CI / Docker; локальные macOS-скриншоты не публикуются.

---

## История изменений

| Дата | Изменение |
|---|---|
| 2026-10-07 | Создан документ. Проведён AI-рефакторинг Radio, уточнён JSDoc, расширены тесты публичных контрактов; stories переведены на modern pattern (Default, Sizes, States, WithoutLabel) с визуальным покрытием размеров, checked / disabled, пустой и длинной подписи, клавиатурного фокуса и настоящего hover. |
| 2026-12-16 | Добавлены props `error` и `errorText` для состояния ошибки, текста под радио-кнопкой и связи с input через ARIA. |
