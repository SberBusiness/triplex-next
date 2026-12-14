---
component: HelpBox
category: HelpBox
related: [Tooltip, ButtonIcon, MobileView]
tokens: []
stories: stories/HelpBox/HelpBox.stories.tsx
version: "1.0"
---

# HelpBox

## Назначение

Иконка «?» (`QuestioncircleFilledSrvIcon16`) с всплывающей подсказкой (`Tooltip`). Объединяет `ButtonIcon`-триггер, `Tooltip` и `FocusTrap` в одном компоненте.

Используй когда: нужна контекстная подсказка рядом с элементом интерфейса.
Не используй когда: нужен полноценный попап с формой или сложным контентом — используй `Dropdown` или `Modal`.

---

## Варианты и props

### Обязательные props

| Prop | Тип | Описание |
|---|---|---|
| `tooltipSize` | `ETooltipSize` | Размер тултипа: `SM` или `LG` |
| `children` | `React.ReactNode` | Контент тела подсказки |

### Опциональные props

| Prop | Тип | По умолчанию | Описание |
|---|---|---|---|
| `isOpen` | `boolean` | — | Управляемое состояние открытия тултипа |
| `toggle` | `(open: boolean) => void` | — | Callback при открытии/закрытии |
| `onShow` | `(node: HTMLDivElement) => void` | — | Callback при появлении тултипа в DOM |
| `preferPlace` | `ETooltipPreferPlace` | — | Предпочтительное расположение: `ABOVE`, `BELOW`, `LEFT`, `RIGHT` |
| `mobileHeaderContent` | `React.ReactNode` | — | Контент заголовка в мобильной версии тултипа |
| `focusTrapProps` | `FocusTrapProps` | — | Свойства `focus-trap-react` для ловушки фокуса десктопной версии. В мобильной шторке не применяются |
| `tooltipAriaAttributes` | `TAriaHTMLAttributes` | — | Aria-атрибуты, пробрасываемые в Tooltip-контейнер |
| `tooltipDataAttributes` | `TDataHTMLAttributes` | — | Data-атрибуты, пробрасываемые в Tooltip-контейнер |
| `iconProps` | `ISingleColorIconProps` | — | Свойства иконки вопроса (например, `paletteIndex`; по умолчанию `paletteIndex` равен `5`) |
| `tooltipXButtonProps` | `ITooltipXButtonProps` | — | Свойства кнопки закрытия Tooltip (включая `aria-label`) |
| `className` | `string` | — | CSS-класс, пробрасывается на кнопку-триггер |
| `...rest` | `React.HTMLAttributes<HTMLButtonElement>` | — | Все стандартные атрибуты `<button>`, включая `aria-label`, пробрасываются на кнопку-триггер |

### Ограничения использования

- **Controlled / Uncontrolled**: если `isOpen` не передан — компонент сам управляет `openState`. При передаче `isOpen` обязательно передавать `toggle`, иначе компонент не сможет переключать состояние.
- `forwardRef` пробрасывает `ref` на внутренний `ButtonIcon` (кнопку-триггер). Внутренний `buttonRef` используется для позиционирования Tooltip через `targetRef`.
- HelpBox — обёртка над несколькими внутренними компонентами: `ButtonIcon` (`shape=CIRCLE`), `Tooltip` (`toggleType="hover"`, `role="dialog"`), `FocusTrap` (только desktop) и опциональный `TooltipMobileHeader` (рендерится только при наличии `mobileHeaderContent`).

---

## Дизайн-токены

Компонент не использует собственных CSS-переменных. Все визуальные стили наследуются от `ButtonIcon` и `Tooltip`.

---

## Инварианты

- **`forwardRef`** — обязателен, не убирать.
- **`IHelpBoxProps` интерфейс** — экспортируемый, часть публичного API.
- **`tooltipSize` prop** — обязательный, не делать optional.
- **Barrel export в `index.ts`** — не удалять.
- **`toggleType="hover"`** — Tooltip реагирует на наведение, не менять без согласования.
- **Ловушка фокуса не активируется при hover-открытии** — фокус пользователя не должен переезжать в подсказку от одного наведения курсора.
- **`uniqueId()` из `lodash-es`, а не `React.useId`** — код должен собираться в ветке
  `release-0` под React 17.

---

## Accessibility

- Кнопка-триггер — нативный `<button>` через `ButtonIcon`, `shape=CIRCLE`.
- **`aria-label` триггера** — не захардкожен. Потребитель **обязан** передать `aria-label` через `...rest` (например, `aria-label="Подсказка"`). Библиотека мультиязычная, текст не хардкодится.
- **`aria-label` кнопки закрытия** — передаётся через `tooltipXButtonProps={{ "aria-label": "Закрыть" }}`. Потребитель **обязан** указать значение на своём языке.
- Tooltip открывается с `role="dialog"`, `tabIndex={-1}`.
- FocusTrap удерживает фокус внутри открытого тултипа на desktop. При активации: `initialFocus` — элемент Tooltip (по ID), `clickOutsideDeactivates: true` — клик за пределами закрывает, `preventScroll: true`. Потребитель может расширить настройки через `focusTrapProps.focusTrapOptions`.
- **Ловушка фокуса не ставится, когда подсказку открыли мышью.** Признак вычисляется в момент открытия (`needFocusTrap`): ловушка нужна, если кнопка-триггер держит фокус (клавиатура) либо курсора над ней нет (программное открытие через `isOpen`). Клик мышью ловушку тоже не ставит — `mouseenter` открывает подсказку раньше клика, и второго `onShow` не происходит. Фокус при этом всё равно переходит на кнопку-триггер: это нативное поведение браузера при клике по `<button>`, к ловушке отношения не имеет.
- В мобильной версии собственной ловушки HelpBox нет: подсказка показывается в шторке `Puller`, и фокус держит её ловушка. Она удерживает фокус в шторке, при закрытии возвращает его на элемент, бывший в фокусе до открытия, а `Escape` при фокусе внутри шторки её закрывает (см. `Puller-ai.md`).
- `tooltipAriaAttributes` позволяет добавить aria-атрибуты к контейнеру Tooltip.

---

## Связанные компоненты

- `Tooltip` (`src/components/Tooltip/`) — всплывающая подсказка, основной визуальный элемент.
- `ButtonIcon` (`src/components/Button/ButtonIcon.tsx`) — кнопка-триггер.
- `MobileView` (`src/components/MobileView/`) — переключение desktop/mobile поведения.
- `FocusTrap` (npm: `focus-trap-react`) — ловушка фокуса для desktop.

---

## Stories

Основные истории: `stories/HelpBox/HelpBox.stories.tsx`
Файлы примеров: `stories/HelpBox/examples/`

| Story | Example file | Что демонстрирует |
|---|---|---|
| `Playground` | — | Интерактивный контроль всех props |
| `Default` | `Default.tsx` | Минимальное использование |
| `Sizes` | `Sizes.tsx` | Размеры тултипа `SM` / `LG` |
| `Placement` | `Placement.tsx` | Расположение: above, below, left, right |
| `WithMobileHeader` | `WithMobileHeader.tsx` | Мобильный заголовок |
| `Controlled` | `Controlled.tsx` | Управляемое состояние (`isOpen` + `toggle`) |
| `ChangeIconProps` | `ChangeIconProps.tsx` | Кастомизация иконки через `iconProps` |
| `VisualTests` | — | Скриншот-тест с открытым тултипом |

---

## История изменений

| Дата | Изменение |
|---|---|
| 2026-04-08 | Создан документ. Добавлен `forwardRef`. |
| 2026-04-27 | Приведён в соответствие с `docs/ai/template-ai.md`: убраны секции «Файловая структура» и «Ключевые особенности реализации», их содержимое перенесено в `Ограничения использования` и `Accessibility`, переставлены секции, добавлена колонка `Example file`. |
| 2026-07-08 | Актуализирована колонка `Example file`: имена файлов примеров приведены к фактическим (без постфикса `Example`). |
| 2026-09-08 | AI-рефакторинг: `useId` заменён на `uniqueId` (совместимость с React 17), callback-`ref` стабилизирован через `useCallback`, убраны `!` и `as`-каст в работе с `ref`, `TooltipMobileHeader` берётся из composition-API `Tooltip.MobileHeader`, `paletteIndex` иконки вынесен в константу. Добавлены unit-тесты (25 кейсов, включая мобильную версию). |
| 2026-09-10 | Ловушка фокуса больше не активируется при открытии подсказки наведением мыши (`needFocusTrap`): фокус остаётся в элементе, с которым работает пользователь. Добавлены unit-тесты на hover- и клавиатурный сценарии. |
| 2026-09-29 | Аудит симметрии `related` (TRI-156): из `related` убраны имена без строки в `docs/ai/ROADMAP.md` (`FocusTrap`). Пояснения к убранным именам сохранены прозой в «Связанные компоненты»; публичный API и поведение не затронуты. |
| 2026-12-04 | TRIPLEX-1066: в мобильной версии фокус удерживает ловушка шторки `Puller`: при закрытии он возвращается на элемент, бывший в фокусе до открытия, а `Escape` при фокусе внутри шторки её закрывает. `focusTrapProps` действует только на десктопе. |
