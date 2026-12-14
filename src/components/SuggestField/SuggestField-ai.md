---
component: SuggestField
category: TextFields
related: [Suggest, SelectField, MultiselectField, SelectExtendedField, TextField, FormField, Dropdown, Puller, LoaderSmall]
tokens: []
stories: stories/SuggestField/SuggestField.stories.tsx
version: "1.0"
---

# SuggestField

## Назначение

Готовое поле ввода с выпадающим списком и поиском по введённому значению: лейбл, статусы,
префикс/постфикс, лоадер, кнопка очистки и подсказка-Tooltip уже собраны. Компонент
**не фильтрует список сам** — он сообщает введённый текст через `onFilter`, а потребитель
возвращает новый `options`.

Адаптивный: на ширине экрана < 768px вместо десктопного поля с выпадающим списком рендерится
мобильный вариант — поле только для чтения, по тапу открывающее нижнюю шторку `Puller` с
собственным полем ввода. Переключение делает `MobileView`, потребителю ничего делать не нужно.

Используй когда: нужно поле с подсказками-опциями — поиск контрагента, счёта, адреса, в том
числе с асинхронной догрузкой (`loading`, `dropdownListLoading`, `onScrollEnd`).

Не используй когда:
- Список фиксированный и вводом не фильтруется — возьми `SelectField`.
- Нужен suggest-фильтр в ряду чипсов — возьми `ChipSuggest`.
- Нужна нестандартная разметка управляющего элемента или списка — собери своё на headless
  `Suggest`; `SuggestField` жёстко задаёт композицию `TextFieldBase` + `Dropdown`.

---

## Варианты и props

`ISuggestFieldProps<T>` расширяет `Omit<ITextFieldProps, "onSelect">`, поэтому всё из
`TextField` / `FormField` доступно: `status`, `size`, `active`, `label`, `description`,
`counter`, `prefix`, `postfix`, `className`, `data-*`, `inputProps`.

### Обязательные props

| Prop | Тип | Описание |
|---|---|---|
| `value` | `T \| undefined` | Выбранная опция. Контролируемое значение: при смене `value.id` поле ввода перезаписывается на `value.label` |
| `options` | `T[]` | Список опций. Фильтрует потребитель в ответ на `onFilter` — компонент список не фильтрует и не сортирует |
| `tooltipHint` | `string` | Текст подсказки («Ничего не найдено», «Введите более 3 символов»). Обязателен, даже если `tooltipOpen` всегда `false` |
| `tooltipOpen` | `boolean` | Показывать подсказку. Управляется снаружи: компонент сам не решает, когда список «пустой по делу» |
| `onSelect` | `(value: T \| undefined) => void` | Опция выбрана. Вызывается с `undefined`, когда значение сбрасывается, — на обеих платформах только кнопкой очистки (см. «Инварианты»). Blur на десктопе и закрытие дропдауна на мобильном значение не сбрасывают даже при пустом вводе. Не сбрасывай значение в `onFilter("")`: при `clearInputOnFocus` оба варианта зовут его уже на фокусе |
| `onFilter` | `(value: string) => void` | Текст поля ввода изменился. Ответ — обновлённый `options` |
| `inputProps` | `IFormFieldInputProps & { ref?: React.Ref<HTMLInputElement> }` | Свойства поля ввода. **Не опционально:** передавай хотя бы `{}`. Через `inputProps.ref` потребитель получает ref на `<input>` — собственного `forwardRef` у компонента нет |

### Опциональные props

| Prop | Тип | По умолчанию | Описание |
|---|---|---|---|
| `size` | `EComponentSize` | `EComponentSize.LG` | Размер поля; список для LG использует MD, для SM и MD — размер поля |
| `status` | `EFormFieldStatus` | `EFormFieldStatus.DEFAULT` | `DISABLED` блокирует ввод и подавляет Tooltip |
| `label` | `string` | — | Лейбл над полем ввода |
| `placeholder` | `string` | — | Подсказка в пустом поле |
| `loading` | `boolean` | — | Лоадер в постфиксе поля (десктоп) и в шапке дропдауна (мобильный) |
| `dropdownListLoading` | `boolean` | — | Догрузка списка: лоадер под уже загруженными опциями. Пока `true`, `onScrollEnd` не вызывается |
| `clearInputOnFocus` | `boolean` | `false` | Очищать поле ввода при получении фокуса (на мобильном — поле ввода шторки) и вызывать `onFilter("")`, если поле было непустым |
| `onScrollEnd` | `() => void` | — | Список прокручен до конца — грузи следующую страницу опций |
| `onClear` | `React.MouseEventHandler<HTMLButtonElement>` | — | Обработчик очистки. **Кнопка очистки рендерится, только если он передан** |
| `renderInput` | `(props: IFormFieldInputProps) => JSX.Element` | `FormFieldInput` | Замена поля ввода |
| `dropdownProps` | `ISuggestFieldDropdownProps` | — | Props `Dropdown`, кроме задаваемых компонентом (`children`, `opened`, `setOpened`, `targetRef`, `size`, `onSelect`), плюс `pullerProps` — props мобильной шторки `Puller`. На мобильной ширине применяются только `pullerProps`, `onOpen` и `onClose` (подробнее — в разделе «Инварианты») |

Только десктопный `SuggestFieldDesktop` дополнительно принимает `renderDropdown`,
`renderDropdownList`, `renderDropdownListItem`.

### Опция (`ISuggestFieldOption`)

`id` (уникальный; по нему сравнивается с `value` и строится ключ списка), `label` (текст в
поле ввода и в списке), `content` (кастомная разметка опции в списке вместо `label`),
`showNotificationIcon` (значок новых уведомлений).

Тип опции расширяется дженериком: `<SuggestField<IMyOption> ...>` протаскивает `IMyOption`
в `value`, `options` и `onSelect`.

### `SuggestField.Input`

Статическое поле — это `FormFieldInput`. Нужно, чтобы потребитель собирал собственный
`renderInput` из того же компонента: `renderInput={(props) => <SuggestField.Input {...props} />}`.

### Поведение десктопного варианта

| Действие | Что происходит |
|---|---|
| Фокус / mousedown по полю | Список открывается, если `options` не пуст |
| Появились опции, пока поле в фокусе | Список открывается автоматически |
| `options` стал пустым | Список закрывается |
| Ввод текста | `onFilter(value)`, список снова разрешён к автооткрытию |
| `Escape` при открытом списке | Список закрывается, всплытие останавливается, автооткрытие подавлено до следующего ввода или mousedown |
| Выбор опции | `onSelect(option)`, в поле подставляется `label`, автооткрытие подавлено |
| Blur | В поле возвращается `label` текущего `value` (пустая строка, если `value` не задан). `onSelect` не вызывается: введённый, но не выбранный текст отбрасывается, в том числе пустой |
| Клик по кнопке очистки | `onSelect(undefined)` (если было значение), `onFilter("")` (если поле не пустое), затем `onClear(event)` |

`inputProps.onFocus` / `onBlur` / `onKeyDown` / `onMouseDown` / `onChange` вызываются
**после** внутренних обработчиков — подменить их через `inputProps` нельзя. С остальными
свойствами наоборот: `value`, `placeholder`, `data-test-id` из `inputProps` спредятся после
внутренних значений и перекрывают их.

### Поведение мобильного варианта

Поле-триггер — `readOnly`, по тапу (click) или `ArrowDown` / `ArrowUp` открывается нижняя шторка
`Puller` с собственным полем ввода. `SuggestFieldMobileDropdown` рендерит `Puller`
напрямую, без адаптивного `Dropdown`: платформу уже выбрал `SuggestField`. При `tooltipOpen` вместо
списка — `SuggestFieldMobileDropdownHint` с текстом `tooltipHint`. Закрытие дропдауна без выбора опции
значение не сбрасывает, даже при пустом поле ввода: на закрытии поле ввода дропдауна возвращается
к `label` текущего `value`. Сброс завязан на любую смену `opened` (срабатывает при любом способе
закрытия, в том числе когда `opened` меняет потребитель): при повторном открытии во время анимации
закрытия содержимое ещё смонтировано, и начальное значение state не применяется. На открытии тот же
сброс подхватывает новый `label` у того же `value.id`. Поле ввода шторки получает фокус при каждом
открытии через `initialFocus` ловушки `Puller`, а не `autoFocus`: при повторном открытии во время
анимации закрытия `autoFocus` не сработал бы. Свой `initialFocus` в
`dropdownProps.pullerProps.focusTrapProps.focusTrapOptions` это поведение заменяет, а
`focusTrapProps={{ active: false }}` отключает вместе с ловушкой. При открытии
с `clearInputOnFocus` непустое поле очищается, когда получает фокус, и вызывается `onFilter("")`.
Без `clearInputOnFocus` фокус поле ввода шторки не трогает: введённый запрос сохраняется при
возврате фокуса (например, Shift+Tab с кнопки закрытия).
Кнопка очистки работает как на десктопе: `onSelect(undefined)` (если было значение), `onFilter("")`
(если у значения непустой `label` — его и показывает поле-триггер), затем `onClear(event)`. После закрытия
поле-триггер скроллится в центр экрана (в iOS открытие дропдауна уводит страницу вверх).
Фокус поля шторку не открывает: модальное окно по фокусу нарушает WCAG 3.2.1, а возвратный фокус
ловушки открыл бы её снова. При закрытии ловушка `Puller` возвращает фокус на элемент, бывший в фокусе
до открытия. Тап фокусирует поле (как у `SelectExtendedField.Target`), поэтому обычно это поле; при
программном `click()` — не обязательно. Цель задаёт `setReturnFocus` в
`dropdownProps.pullerProps.focusTrapProps.focusTrapOptions`.
`ArrowDown` / `ArrowUp` вызывают `preventDefault` против прокрутки страницы. `inputProps.onClick`
и `onKeyDown` вызываются после внутренних обработчиков. Пока шторка открыта, поле-триггер в состоянии
`active` (как `SelectExtendedField.Target`): фокус в это время в шторке, и без этого лейбл опускался бы
после открытия со стрелок. `active` потребителя это не отключает.

---

## Дизайн-токены

Собственных токенов нет. Единственный стиль компонента — `styles/SuggestFieldMobile.module.less` —
задаёт высоту тела мобильного дропдауна и отступ подсказки фиксированными значениями. Внешний вид
целиком определяют `FormField` / `TextField`, `Dropdown`, `Tooltip` и `Loader` — их токены
переопределяются через `ThemeProvider` в соответствующих AI.md.

---

## Инварианты

- **`forwardRef` на публичных компонентах семейства нет.** `SuggestField`, `SuggestFieldDesktop`
  и `SuggestFieldMobile` — обычные дженерик-функции: внутренний `ref` занят корневым
  `TextFieldBase`, и он же служит `targetRef` для `Dropdown` и `Tooltip`. `forwardRef` есть
  только у `SuggestFieldMobileDropdown`. Добавление `forwardRef` остальным — изменение
  публичного API, решение мейнтейнера. По той же причине `SuggestFieldMobileDropdown` намеренно
  оставлен без `displayName`: в React DevTools он виден как `ForwardRef(SuggestFieldMobileDropdownBase)`,
  и переименование наблюдаемо для потребителя.
- `SuggestField` — `Object.assign(SuggestFieldBase, { Input: FormFieldInput })`. Дженерик
  сохраняется только у самой функции; `SuggestField.Input` — часть публичного API.
- **Оба варианта получают все props.** `SuggestField.tsx` отдаёт `{...props}` и в
  `SuggestFieldDesktop`, и в `SuggestFieldMobile`. Не возвращай явный список props для мобильной
  ветки: пропущенный prop молча терялся бы на мобильной ширине (так до 1.49.0 терялись
  `className`, `id`, `data-test-id`, `active` и `renderInput`).
- **Значение сбрасывает только кнопка очистки — на обеих платформах.** Blur на десктопе и
  закрытие дропдауна на мобильном `onSelect(undefined)` не зовут, даже при пустом вводе: иначе
  при `clearInputOnFocus` значение терялось от простого фокуса без выбора. Кнопка очистки
  рендерится только при `onClear`, так что без него встроенного сброса нет. Возврат сброса в
  blur / закрытие дропдауна — изменение поведения, решение мейнтейнера.
- Видимость десктопного списка синхронизируется **во время рендера** (`if (inputFocused) {...}`),
  а не в `useEffect`. Так требует правило `react-hooks/set-state-in-effect`; возврат к эффекту
  вернёт и ошибку линтера, и лишний кадр рендера.
- **`options` — жёсткий инвариант, рантайм-подстраховки нет.** Оба дропдауна делают `options.map`
  без `?.`: prop обязателен по типу, а родитель ещё до рендера списка читает `options.length`, так
  что `undefined` упал бы всё равно выше. JS-потребитель без типов, передавший `options={undefined}`,
  получит TypeError, а не пустой список — это сознательное решение, а не упущение.
- `id` выпадающего списка генерируется через `uniqueId()` из `lodash-es`, а не `React.useId` —
  ветка `release-0` собирается на React 17.
- Ширина выпадающего списка по умолчанию `EDropdownWidth.TARGET` — по ширине поля. Переопределяется
  через `dropdownProps.width` (например, `MIN_TARGET` для длинных опций); `SuggestFieldDesktopDropdown`
  принимает `width` с тем же дефолтом.
- **`dropdownProps` не перекрывают внутренние props и не попадают в DOM.** Десктоп спредит их в
  `Dropdown` до `value`, `opened`, `targetRef` и прочих внутренних значений (`onMouseDown`
  вызывается после внутреннего `preventDefault`), а `pullerProps`, `onOpen` и `onClose` извлекает
  заранее. Мобильный вариант берёт только `pullerProps` (спредит их в шторку до её содержимого),
  `onOpen` и `onClose`; остальные поля отбрасывает, а не пропускает в `restProps` к `TextFieldBase`.
- **`dropdownProps.onOpen` / `onClose` вызывает сам `SuggestField`**, а не выпадающий список: через
  внутренний хук `Dropdown/useDropdownOpenCallbacks` (тот же, что в самом `Dropdown`) в эффекте на
  смену состояния открытия, не на первом рендере. Поэтому они работают и с кастомным
  `renderDropdown`. На десктопе отслеживается фактическое открытие: без опций список не
  показывается и `onOpen` не вызывается, пока они не появятся. На мобильном скролл поля-триггера
  после закрытия выполняется в том же внутреннем `onClose`, до `dropdownProps.onClose`.
- Выбор клавиатурой — **только `Enter`**: `keyCodesForSelection={[EVENT_KEY_CODES.ENTER]}`
  сужает дефолт `DropdownListItem` (`Space` + `Enter`), иначе пробел в поисковом запросе
  выбирал бы опцию вместо ввода пробела.
- `mousedown` по выпадающему списку отменяется (`preventDefault`) — иначе поле ввода потеряло бы
  фокус до того, как отработает выбор опции.
- Суффиксы `data-test-id` берутся из `DataTestId` и используются в e2e — не менять:
  поле ввода `{dataTestId}__input`, выпадающий список `{dataTestId}__dropdown`, элемент списка
  `{dataTestId}__dropdown__item`, тело подсказки `{dataTestId}__tooltip`. Все они появляются,
  только если потребитель передал `data-test-id`.
- Кастомный `renderDropdownListItem` должен рендерить `DropdownListItem` и передавать ему `id`
  из props: активность, размер и наведение пункт берёт из `DropdownList` сам. Пункт без
  `DropdownListItem` подсветку от списка не получает.

---

## Accessibility

Поле ввода — `role="combobox"` с `aria-autocomplete="list"`. Компонент сам проставляет:

- `aria-expanded` — открыт ли список. Считается как `dropdownOpen && options.length !== 0`,
  поэтому при пустом `options` остаётся `false`, даже если внутреннее состояние «открыто».
- `aria-controls` — `id` выпадающего списка, общий с `DropdownList`.
- `aria-activedescendant` — `id` опции, выделенной стрелками. Значение приходит из
  `DropdownListContext`, который `SuggestFieldDesktop` предоставляет (`useDropdownListKeyboard`),
  а `DropdownList` заполняет.
  Всегда указывает на опцию, которую выберет `Enter`; сбрасывается при закрытии списка.

Клавиатура: `ArrowUp` / `ArrowDown` — перемещение по списку (`DropdownList`), `Enter` — выбор
опции. Обе клавиши список получает из `onKeyDown` поля ввода. `Escape` — закрытие списка
со `stopPropagation`, чтобы событие не закрыло ещё и модальное окно вокруг. `Escape` при закрытом
списке всплывает наверх.

Подсказка (`tooltipHint`) рендерится в `Tooltip` и на десктопе показывается только пока поле
в фокусе и `status !== EFormFieldStatus.DISABLED`. Текст подсказки, `label` и `placeholder`
передаёт потребитель — библиотека мультиязычная и строк не хардкодит.

Мобильный вариант: поле-триггер `readOnly` с тем же `role="combobox"` и `aria-expanded`,
но вместо `aria-autocomplete` — `aria-haspopup="dialog"` (открывается шторка); список внутри
дропдауна — `role="listbox"` с опциями `role="option"` и `aria-selected`.

---

## Связанные компоненты

- `Suggest` — headless-основа той же задачи: состояние и контекст без разметки. `SuggestField`
  на него **не переведён** и держит собственную реализацию состояния (в `SuggestField.tsx`
  стоит `TODO: Переписать через useSuggest`).
- `SelectField` — та же задача с другим компромиссом: список фиксированный, ввода и фильтрации
  нет. Сюда же примыкают `MultiselectField` и `SelectExtendedField` — все трое ссылаются на
  `SuggestField` со своей стороны.
- `TextField` — `ISuggestFieldProps` наследует его props (`Omit<ITextFieldProps, "onSelect">`),
  а разметку поля даёт общий `TextFieldBase`.
- `FormField` — источник `FormFieldInput` (поле ввода и `SuggestField.Input`), `FormFieldClear`
  (кнопка очистки) и статусов `EFormFieldStatus`.
- `Dropdown` — выпадающий список: `DropdownDesktop` + `DropdownList` + `DropdownListItem` на
  десктопе. `ISuggestFieldDesktopDropdownProps` наследует `IDropdownDesktopProps`.
- `Puller` — нижняя шторка мобильного варианта (`PullerHeader`, `PullerInput`, `PullerList`, …).
  `ISuggestFieldMobileDropdownProps` наследует `Omit<IPullerProps, "onSelect">`.
- `LoaderSmall` — индикатор подгрузки подсказок: `SuggestFieldDesktop` и `SuggestFieldMobile`
  показывают его с темой `BRAND`, пока `loading`.
- `Tooltip` — подсказка `tooltipHint` у десктопного поля. В `related` не вынесен: связь узкая,
  а список адресатов и так шире ориентира 2–5.
- `MobileView` — переключает десктопный и мобильный варианты по ширине экрана. В `related` не
  вынесен по той же причине.
- `SuggestFieldDesktop` / `SuggestFieldMobile` — платформенные варианты, экспортируются из barrel
  и принимают те же props. Отдельных AI.md не имеют: их поведение описано выше. Бери их напрямую,
  только если адаптивное переключение `MobileView` не нужно.
- `SuggestFieldDesktopDropdown`, `SuggestFieldMobileDropdown`, `SuggestFieldMobileDropdownHint` —
  внутренние части композиции. Экспортируются из barrel, чтобы их можно было переиспользовать
  в `renderDropdown`, собственных AI.md не имеют.

---

## Stories

Основные истории: `stories/SuggestField/SuggestField.stories.tsx`
Файлы примеров: `stories/SuggestField/examples/`

| Story | Example file | Что демонстрирует |
|---|---|---|
| `Playground` | `PlaygroundExample.tsx` | Интерактивный контроль `size`, `status`, `label`, `placeholder`, `tooltipHint`, `loading`, `dropdownListLoading`, `clearInputOnFocus` и наличия префикса / постфикса / описания |
| `Default` | `DefaultExample.tsx` | Базовая связка: фильтрация `options` по вводу и `tooltipOpen` при пустом результате |
| `Sizes` | `SizesExample.tsx` | Размеры SM / MD / LG |
| `Statuses` | `StatusesExample.tsx` | Все значения `EFormFieldStatus`: default, disabled, error, warning |
| `Loading` | `LoadingExample.tsx` | Лоадер в постфиксе поля при `loading` |
| `Production` | `ProductionExample.tsx` | Боевая композиция: `HelpBox` в постфиксе, подсказка со ссылкой |
| `CustomOptions` | `CustomOptionsExample.tsx` | Опции с `content`: иконка, название и категория в строке списка |
| `Async` | `AsyncExample.tsx` | Асинхронный поиск: debounce, `loading`, постраничная догрузка по `onScrollEnd` и `dropdownListLoading` |
| `VisualTests` | `DefaultExample.tsx` | Скриншот-регрессия: рендерит `DefaultExample`, а `play` открывает выпадающий список кликом по полю |

---

## История изменений

| Дата | Изменение |
|---|---|
| 2026-09-23 | Создан документ |
| 2026-09-29 | Аудит симметрии `related` (TRI-156): добавлены обратные ссылки (`MultiselectField`, `SelectExtendedField`) и контракт по рендеру `LoaderSmall`. Публичный API и поведение не затронуты. |
| 2026-10-02 | Сброс значения только кнопкой очистки на обеих платформах: при `clearInputOnFocus` значение терялось от фокуса без выбора. Blur на десктопе и закрытие дропдауна на мобильном больше не вызывают `onSelect(undefined)`; мобильная кнопка очистки сама зовёт `onSelect(undefined)` и `onFilter("")` (последний — при непустом `label`), как десктопная; на закрытии мобильного дропдауна его поле ввода возвращается к `label`. `SuggestField` отдаёт мобильному варианту все props, как десктопному: на мобильной ширине больше не теряются `className`, `id`, `data-test-id`, `active` и `renderInput`. Обновлены `onSelect`, поведение обеих платформ и «Инварианты» |
| 2026-10-21 | Переход на `Puller` (TRIPLEX-961): мобильный вариант собран из частей нижней шторки `Puller` (бывший `DropdownMobile*`). |
| 2026-11-05 | TRIPLEX-1039: клавиши списку передаёт поле ввода через `useDropdownListKeyboard`: нажатия вне поля не двигают и не выбирают опции. `aria-activedescendant` больше не сбрасывается при вводе — указывает на опцию, которую выберет `Enter`; при фильтрации остаётся на той же опции. Кастомному `renderDropdownListItem` больше не нужен ref. |
| 2026-11-13 | TRIPLEX-1048: добавлен `dropdownProps` (с `pullerProps` для мобильной шторки), ширина списка по умолчанию `EDropdownWidth.TARGET`. Мобильная шторка — `Puller` без `Dropdown`; фокус не затирает запрос, `clearInputOnFocus` вызывает `onFilter("")`. |
| 2026-11-19 | Для размера LG выпадающий блок и список используют MD; размер управляющего элемента остаётся LG. |
| 2026-12-04 | TRIPLEX-1066: мобильную шторку открывают тап и `ArrowDown` / `ArrowUp`, а не фокус поля; при закрытии фокус по умолчанию возвращается на элемент, бывший в фокусе до открытия (после тапа — поле), а пока шторка открыта, поле в состоянии `active`. Мобильное поле-триггер — `aria-haspopup="dialog"` вместо `aria-autocomplete="list"`. Поле ввода шторки получает фокус при каждом открытии, в том числе повторном во время анимации закрытия, если ловушка `Puller` не отключена. |
