---
component: MultiselectField
category: MultiselectField
related: [SelectField, SuggestField, SelectExtendedField, Dropdown, LoaderScreen]
tokens:
  - MultiselectField.Divider_Color
stories: stories/MultiselectField/MultiselectField.stories.tsx
version: "1.0"
---

# MultiselectField

## Назначение

Поле выбора нескольких значений: поле с тегами выбранного и выпадающий блок с
произвольным содержимым — списком чекбоксов, деревом, фильтром и кнопками
подтверждения.

Собственной разметки у компонента почти нет. Это надстройка над
`SelectExtendedField`, которая добавляет три вещи: раздачу размера частям
выпадающего блока через контекст, перехват фокуса внутри блока через `FocusTrap`
и правило «после открытия мышью фокус на поле не возвращается». Последние две
действуют только вне шторки: в ней фокусом управляет ловушка `Puller`.
Состоянием открытости, закрытием по `Escape` и по нажатию вне блока владеет
`SelectExtendedField`. Исключение — `Escape` при фокусе в шторке: его
обрабатывает `Puller` (см. «Accessibility»).

Используй когда: нужен множественный выбор — чекбоксы со счётчиком, дерево
категорий, фильтр с явным подтверждением — и выбранное показывается тегами в поле.

Не используй когда:

- нужен выбор одного значения из списка — используй `SelectField`;
- нужен поиск по вводу с подсказками — используй `SuggestField`;
- нужен множественный выбор в виде фильтр-чипа над таблицей — используй `ChipMultiselect` (он построен на этом компоненте);
- содержимое выпадающего блока стандартное, а перехват фокуса не нужен — используй `SelectExtendedField` напрямую;
- выпадающий блок не привязан к полю ввода — используй `Dropdown`.

---

## Варианты и props

### `MultiselectField`

`IMultiselectFieldProps` расширяет `ISelectExtendedFieldProps` единственным
собственным prop'ом `size`. Всё остальное — обязательные рендер-функции
`renderTarget` и `children`, колбэки `onOpen` / `onClose`, `closeOnTab` и
html-атрибуты корневого `<div>` — приходит из `SelectExtendedField`, см.
`SelectExtendedField-ai.md`.

| Prop | Тип | По умолчанию | Описание |
|---|---|---|---|
| `size` | `EComponentSize` | `EComponentSize.MD` | Размер. Раздаётся **только частям выпадающего блока** через контекст. Полю выбора размер нужно передать отдельно |
| `renderTarget` | `(props: ISelectExtendedFieldTargetProvideProps) => React.ReactNode` | — | Обязательный. Рендер-функция поля выбора. Получает `opened` и `setOpened` |
| `children` | `(props: ISelectExtendedFieldDropdownProvideProps) => React.ReactNode` | — | Обязательный. Рендер-функция выпадающего блока. Получает `opened`, `setOpened`, `targetRef`, `dropdownRef` |

### `MultiselectField.Target`

Это `SelectExtendedFieldTarget` — тот же компонент, что и у `SelectField` и
`ChipSelect`. Собственного варианта поля у `MultiselectField` нет. `size` и
`status` он берёт из своих props, а не из контекста мульти-списка, поэтому
`size` передаётся в него явно. Выбранные значения кладутся в `label` —
как правило `TagGroup` с `Tag` на каждое значение.

### `MultiselectField.Dropdown` (`MultiselectFieldDropdown`)

`IMultiselectFieldDropdownProps` расширяет `IDropdownProps` одним prop'ом
`focusTrapProps` (`FocusTrapProps` из `focus-trap-react`).

| Prop | Тип | По умолчанию | Описание |
|---|---|---|---|
| `focusTrapProps` | `FocusTrapProps` | — | Прокидывается в `FocusTrap` десктопной версии. `focusTrapOptions` мержатся поверх умолчаний компонента. В шторке не применяется: там фокус держит ловушка `Puller`, настраиваемая через `pullerProps.focusTrapProps` |
| `width` | `EDropdownWidth` | `EDropdownWidth.MIN_TARGET` | Умолчание задаёт компонент; потребитель может переопределить |
| `size` | `EComponentSize` | из контекста | Умолчание — `size` мульти-списка; явный prop имеет приоритет |
| `opened`, `setOpened`, `targetRef` | — | — | Обязательные, приходят из рендер-функции `children` |
| `pullerProps` | `Omit<IPullerProps, "opened" \| "setOpened">` | — | Мобильная версия — шторка `Puller`, содержимое — в `pullerProps.children`. Без prop'а на мобильной ширине — десктопный блок без ограничения высоты по viewport: `Footer` на низком экране может уйти за край (см. «Инварианты») |

Умолчания `focusTrapOptions` (только вне шторки): `clickOutsideDeactivates: true`,
`preventScroll: true`, `returnFocusOnDeactivate` — по признаку «блок открыт мышью».
Любое из них переопределяется через `focusTrapProps.focusTrapOptions`.

Ссылку на контейнер блока компонент принимает через обычный `ref` (в отличие от
`SelectExtendedField.Dropdown`, где для этого есть prop `forwardedRef`). В него
передаётся `dropdownRef` из рендер-функции.

### `MultiselectField.Dropdown.Header` / `.Content` / `.Footer`

Три слота выпадающего блока. Своих props, кроме перечисленных ниже, нет —
`className` мержится, остальные атрибуты уходят на корневой `<div>`.

| Часть | Своё | Описание |
|---|---|---|
| `Header` | — | Верхняя фиксированная область: поле фильтра |
| `Content` | `loading?: boolean` | Прокручиваемая область со списком. Максимальную высоту задаёт `size` из контекста (SM 208px / MD 266px / LG 296px). `loading` показывает `LoaderScreen` поверх содержимого |
| `Footer` | — | Нижняя фиксированная область: кнопки. Отделена разделителем |

---

## Дизайн-токены

Переопределяются через `ThemeProvider` (prop `tokens`) — см. `ThemeProvider-ai.md` →
«Как переопределять токены». Значения по умолчанию —
`src/components/DesignTokens/components/MultiselectField.ts`.

```text
MultiselectField.Divider_Color
```

Единственный собственный токен — цвет разделителя над `Footer`. Всё остальное
приходит из компонентов, на которых собран мульти-список: `FormField` (поле
выбора), `Dropdown` и `DropdownList` (выпадающий блок), `LoaderScreen` (загрузка
содержимого), `Tag` / `TagGroup` (выбранные значения), `Checkbox` /
`CheckboxTree` (опции).

---

## Инварианты

- `forwardRef` на `MultiselectField` и `MultiselectFieldDropdown` — не убирать. Ref `MultiselectField` указывает на корневой `<div>` `SelectExtendedField`, ref `MultiselectFieldDropdown` — на контейнер выпадающего блока (в него передаётся `dropdownRef`).
- Barrel `src/components/MultiselectField/index.ts` экспортирует только `MultiselectField` и `IMultiselectFieldProps`. Части выпадающего блока публичны **через статические свойства** (`MultiselectField.Dropdown.Header` и т.д.), а не через barrel. Их типы (`IMultiselectFieldDropdownProps`, `IMultiselectFieldDropdownContentProps`, ...) в публичный API не входят — выносить их туда без отдельного решения не нужно.
- Статические свойства `MultiselectField.Target`, `MultiselectField.Dropdown` и `MultiselectFieldDropdown.Header` / `.Content` / `.Footer` — часть публичного API.
- `MultiselectField.Target` — это `SelectExtendedFieldTarget` по ссылке (`MultiselectField.Target === SelectExtendedFieldTarget`). Правки в нём затрагивают также `SelectField` и `ChipSelect`.
- **Мобильная версия включается только через `pullerProps`.** `MultiselectFieldDropdown` передаёт prop в `Dropdown`, а тот включает шторку по его truthiness. Не подставлять заглушку вместо отсутствующего prop'а: без `pullerProps.children` в шторку попадают десктопные `Header` / `Content` / `Footer`, а они там прозрачны — у контейнера шторки нет фона. Содержимое шторки потребитель собирает из `PullerHeader` / `PullerBody` / `PullerFooter`.
- Признак «открыт мышью» живёт в `mouseUsedRef` в контексте: `MultiselectField` ставит его в `true` на `mousedown`, `MultiselectFieldDropdown` сбрасывает в `false`, когда блок закрылся. Он не state — переключение не должно вызывать перерисовку.
- В шторке (`pullerProps` и мобильная ширина) собственного `FocusTrap` нет: шторка получает `pullerProps.children || children` без обёртки, а ловушка оборачивает только десктопный блок (без `children` не рендерится). Шторку или десктоп выбирает `Dropdown` — его условие (`useMobileView`) в компоненте не дублировать. Фокус держит ловушка `Puller`, настраиваемая через `pullerProps.focusTrapProps`. Признак `mouseUsedRef` на шторку не распространять: тап, включая двойной тап скринридера, тоже присылает `mousedown`, и фокус после тапа перестал бы возвращаться.
- `size` из props раздаётся **только через контекст** и до поля выбора не доходит. Потребитель передаёт размер в `MultiselectField.Target` сам. Не «чинить» это без согласования: у поля и у выпадающего блока размеры могут различаться намеренно (в примерах фильтр внутри `Header` — размера SM при MD-поле).
- `Header` / `Content` / `Footer` объявлены как `React.FC` и `ref` **не пробрасывают** — в отличие от `MultiselectField` и `MultiselectField.Dropdown`. Перевод их на `forwardRef` обратно совместим по props, но меняет тип компонента, поэтому делается отдельной задачей, а не попутно.
- `Content` имеет `tabIndex={-1}`: он фокусируется программно (в том числе ловушкой фокуса), но не попадает в обход по `Tab`. Не убирать.
- Классы `sm` / `md` / `lg` в `MultiselectFieldDropdownContent.module.less` читаются через `createSizeToClassNameMap` — переименование класса ломает соответствие размеру.
- Компонент React 17-совместим (ветка `release-0`): не использовать `useId`, `useSyncExternalStore`, `useInsertionEffect` и поведение, зависящее от automatic batching.

---

## Accessibility

- Пока выпадающий блок открыт, фокус заперт внутри него: в десктопном блоке — `FocusTrap` из `focus-trap-react`, в шторке — ловушка `Puller`. Для `FocusTrap` содержимое обёрнуто в `<div role="presentation">`: обёртка нужна ему как единственный контейнер и не должна попадать в дерево доступности.
- `clickOutsideDeactivates: true` (вне шторки) — нажатие вне блока снимает перехват фокуса, после чего блок закрывает уже `SelectExtendedField` по своему `mousedown`-слушателю.
- В десктопном блоке возврат фокуса на поле при закрытии зависит от того, как блок открыли: после клавиатуры фокус возвращается, после мыши — нет (иначе клик вне блока повторно подсвечивал бы поле). Признак «открыт мышью» сбрасывается на каждое закрытие, поэтому следующее открытие оценивается заново.
- В шторке по умолчанию ловушка `Puller` при открытии ставит фокус на контейнер шторки, а не на первый tabbable (элемент с `autoFocus` остаётся в фокусе); после закрытия она возвращает фокус на элемент, бывший в фокусе до открытия (обычно поле), в том числе после тапа. С `pullerProps.focusTrapProps.active: false` фокус не удерживается и не возвращается.
- `aria-haspopup="listbox"` и `aria-expanded` выставляет `MultiselectField.Target` (то есть `SelectExtendedFieldTarget`). Клавиши открытия поля — `Space`, `Enter`, `ArrowDown`, `ArrowUp`, только когда фокус на самом поле, а не на кнопке тега.
- `Escape` закрывает блок из любого места страницы — слушатель `SelectExtendedField` висит на `window`. При фокусе внутри открытой шторки `Escape` обрабатывает `Puller`: закрывает блок через `setOpened`, переданный в `MultiselectField.Dropdown`, и не пускает событие до `window`.
- Роли и клавиатурную навигацию **внутри** блока компонент не задаёт: содержимое произвольное (чекбоксы, дерево, кнопки), `aria-controls` и `aria-label` на элементах — забота потребителя. Если в блоке есть `DropdownList`, клавиши поля передаются ему, а `aria-activedescendant` на `MultiselectField.Target` выставляет `SelectExtendedField.Target` из контекста `SelectExtendedField`.
- Компонент не хардкодит текстовые строки: `fieldLabel`, `placeholder`, подписи кнопок и заголовок мобильной версии передаёт потребитель — библиотека мультиязычная.
- В состоянии `loading` у `Content` `LoaderScreen` перекрывает содержимое подложкой, но элементы под ней остаются в DOM и в порядке обхода — если содержимое нужно отключить, потребитель делает это сам.

---

## Связанные компоненты

Отдельного AI.md нет ни у `MultiselectFieldDropdown`, ни у его частей — они
описаны здесь. По критериям `docs/ai/CONTEXT.md` → «Когда создавать
`{ComponentName}-ai.md`» отдельные документы им и не нужны: из barrel
`src/components/MultiselectField/index.ts` они не экспортируются и доступны
только как статические свойства.

**Внутри папки компонента:**

- `MultiselectFieldDropdown` (`MultiselectField.Dropdown`) — выпадающий блок: `Dropdown`, содержимое которого вне шторки обёрнуто в `FocusTrap`.
- `MultiselectFieldDropdownHeader` / `Content` / `Footer` — слоты блока; своя логика есть только у `Content` (размер из контекста, `loading`).
- `MultiselectFieldContext` — внутренний контекст (`size`, `mouseUsedRef`). Из barrel не экспортируется, в публичный API не выносить.

**Основа и альтернативы:**

- `SelectExtendedField` — база: состояние открытости, закрытие по `Escape` / нажатию вне блока / `Tab`. `IMultiselectFieldProps` наследует его props.
- `SelectField` — выбор одного значения из готового списка опций.
- `SuggestField` — поиск по вводу с подсказками; на `SelectExtendedField` не построен.
- `ChipMultiselect` — тот же множественный выбор, но в виде фильтр-чипа. Построен на `MultiselectField`: правки здесь затрагивают его.

**Инфраструктура:**

- `Dropdown` — выпадающее меню через `Portal`, позиционирование и мобильная версия в нижней шторке `Puller`.
- `LoaderScreen` — лоадер поверх содержимого при `Content loading`.
- `FormField` — визуальный контейнер поля выбора и поля фильтра в `Header`.
- `Tag` / `TagGroup`, `Checkbox`, `CheckboxTree` — типовое наполнение поля и выпадающего блока в примерах; частью компонента не являются.

---

## Stories

Основные истории: `stories/MultiselectField/MultiselectField.stories.tsx`
Файлы примеров: `stories/MultiselectField/examples/`

| Story | Example file | Что демонстрирует |
|---|---|---|
| `Playground` | `PlaygroundExample.tsx` | Интерактивный контроль: размер, статус, загрузка, префикс/постфикс, поле фильтра, кнопка очистки |
| `Default` | `DefaultExample.tsx` | Базовый сценарий: теги в поле, фильтр в `Header`, чекбоксы в `Content`, кнопки в `Footer`, мобильная версия |
| `Sizes` | `SizesExample.tsx` | Размеры SM / MD / LG |
| `Statuses` | `StatusesExample.tsx` | Состояния поля: DEFAULT / ERROR / WARNING / DISABLED |
| `Loading` | `LoadingExample.tsx` | Загрузка поля (лоадер вместо каретки) и загрузка содержимого (`Content loading`) |
| `DropdownWithoutInput` | `DropdownWithoutInputExample.tsx` | Выпадающий блок без поля фильтра — только список и кнопки |
| `WithClearButton` | `WithClearButtonExample.tsx` | Кнопка очистки значения в поле через `onClear` |
| `WithPrefixAndPostfix` | `WithPrefixAndPostfixExample.tsx` | Слоты `prefix` и `postfix` поля выбора |
| `Example` | `ProductionExample.tsx` | Приближенный к продуктовому сценарий (в Storybook — «Example: production») |
| `WithCheckboxTree` | `WithCheckboxTreeExample.tsx` | Дерево категорий вместо плоского списка чекбоксов (в Storybook — «Example: with CheckboxTree») |
| `VisualTests` | `PlaygroundExample.tsx` | Скриншот-регрессия: поле с выбранным значением и раскрытый блок |
| `VisualTestsNotFound` | `PlaygroundExample.tsx` | Скриншот-регрессия: пустой результат фильтра во всех размерах; на мобильной ширине — шторка `Puller` |

---

## История изменений

| Дата | Изменение |
|---|---|
| 2026-09-03 | Создан документ AI-ready для `MultiselectField` (TRI-61). |
| 2026-09-03 | AI-рефакторинг (TRI-61), API и поведение не изменены. |
| 2026-10-21 | **Breaking** (TRIPLEX-961): prop `mobileViewProps`, унаследованный от `Dropdown`, переименован в `pullerProps`. |
| 2026-10-29 | TRIPLEX-1028: клик и Enter / Space на кнопках тегов и других фокусируемых элементах внутри `MultiselectField.Target` больше не переключают выпадающий блок, `stopPropagation` в `onKeyDown` тегов для этого не нужен. Клавиши открытия — см. «Accessibility». `onClear` у `MultiselectField.Target` получает событие клика. |
| 2026-11-05 | TRIPLEX-1039: `MultiselectField.Target` выставляет `aria-activedescendant` из `DropdownListContext`, а клавиши поля передаются `DropdownList` в блоке, если он там есть (через `SelectExtendedField`). |
| 2026-11-29 | TRIPLEX-1064: без `pullerProps` на мобильной ширине рендерится десктопный блок вместо прозрачной шторки. |
| 2026-12-04 | TRIPLEX-1066: в мобильной шторке `MultiselectFieldDropdown` не рендерит собственный `FocusTrap`, фокус держит ловушка `Puller` (настройка — `pullerProps.focusTrapProps`); `focusTrapProps` компонента применяется только вне шторки. Без `children` десктопный блок рендерится без `FocusTrap`. По умолчанию после закрытия фокус возвращается на элемент, бывший в фокусе до открытия (обычно поле), в том числе после тапа. `Escape` при фокусе в шторке закрывает её через `Puller` без всплытия события. |
