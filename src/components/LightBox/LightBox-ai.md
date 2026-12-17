---
component: LightBox
category: LightBox
related: [Page, TopOverlay, Portal, LoaderScreen, Button, ModalWindow, Overlay]
tokens:
  - LightBox.Backdrop_Background
  - LightBox.Content_Background
  - LightBox.SideOverlay_Background
stories: stories/LightBox/LightBox.stories.tsx
version: "1.0"
---

# LightBox

## Назначение

Полноэкранный диалог поверх страницы для отображения крупного контента: просмотр документа,
пошаговый сценарий, галерея. Рендерится через портал в отдельную DOM-ноду, блокирует скролл
страницы, держит фокус внутри (focus trap). Составной компонент: контентная область
(`LightBox.Content`), кнопки управления (`LightBox.Controls` — закрыть/назад/вперёд),
боковые панели-сайдбары (`LightBox.LeftSidebar` / `LightBox.RightSidebar`), выезжающая справа
панель (`LightBox.SideOverlay`) и верхняя панель (`LightBox.TopOverlay`).

Используй когда: контенту нужен весь экран и собственный сценарий навигации (листание,
вложенные панели).
Не используй когда: достаточно компактного диалога с кнопками действий — возьми `ModalWindow`;
нужна нотификация — возьми соответствующий компонент уведомлений.

Внутрь `LightBox.Content` кладётся `Page` (Header/Body/Footer). Если контента мало —
`Page.Body` типа `FIRST`; если много — тип `SECOND` с несколькими `Island` внутри.

---

## Варианты и props

### Размеры (`ELightBoxSize`)

Ограничивают максимальную ширину контентной области:

| Значение | Max-width контента |
|---|---|
| `SM` | 664px |
| `MD` (по умолчанию) | 864px |
| `LG` | 1064px |
| `XL` | 1264px |

### Обязательные props (`LightBox`)

| Prop | Тип | Описание |
|---|---|---|
| `children` | `React.ReactElement[]` | Массив элементов: `LightBox.Content` и опционально `LightBox.Controls`, сайдбары, оверлеи |

### Опциональные props (`LightBox`)

| Prop | Тип | По умолчанию | Описание |
|---|---|---|---|
| `size` | `ELightBoxSize` | `MD` | Максимальная ширина контента |
| `isLoading` | `boolean` | — | Состояние загрузки: деактивирует focus trap, добавляет модификатор на корневой элемент (кнопка закрытия поднимается над лоадером контента); `LightBox.Content` показывает `LoaderScreen` |
| `isSideOverlayOpened` | `boolean` | — | Флаг открытой боковой панели — добавляет модификатор на корневой элемент (блокирует скролл контента) |
| `isTopOverlayOpened` | `boolean` | — | Флаг открытой верхней панели — аналогичный модификатор |
| `focusTrapProps` | `IFocusTrapExtendedProps` | — | Переопределение настроек `FocusTrapExtended` |
| `forwardRef` | `React.MutableRefObject<HTMLElement \| null>` | — | Ref на корневой контейнер (исторически — prop, а не `React.forwardRef`) |
| `mountNode` | `HTMLDivElement` | нода `#LightBox-next-mount-node` (создаётся автоматически) | DOM-нода для портала |
| `lightBoxViewManagerNodeId` | `string` | `LightBox-next-view-manager-node` | Id DOM-элемента, задающего левую/правую визуальные границы лайтбокса (split-mode). Известная особенность: если элемента с кастомным id нет в DOM, fallback-нода создаётся с дефолтным id |

Открытие/закрытие управляется снаружи условным рендером: `{isOpen && <LightBox>...</LightBox>}` —
собственного prop `opened` нет.

### Ключевые props субкомпонентов

- `LightBox.Content`: `isLoading`, `loaderScreenProps`; автоматически добавляет `padding-top`
  на высоту `LightBox.Controls`.
- `LightBox.Controls.Close`: `onClick` (обязателен), `title` (по умолчанию «Закрыть»);
  срабатывает по Esc.
- `LightBox.Controls.Prev` / `Next`: `onClick` (обязателен), `clickByArrowLeft` /
  `clickByArrowRight` — клик по стрелкам клавиатуры, `dataTutorialId`.
- `LightBox.LeftSidebar` / `RightSidebar`: `fixed` (фиксация панели), `minVisibleWidth`
  (порог ширины в px, ниже которого содержимое скрывается; по умолчанию 100), `onShow`/`onHide`.
  Отслеживают собственную ширину через `ResizeObserver`.
- `LightBox.SideOverlay`: `opened` (управляется снаружи), `onOpen`/`onClose` (вызываются по
  окончании CSS-анимации), `isLoading`, `isTopLevelSideOverlayOpened` (открыт другой SideOverlay
  поверх), `isTopOverlayOpened`, `size` (`ELightBoxSize` SM/MD/LG/XL, по умолчанию MD),
  субкомпоненты `SideOverlay.CloseDesktop` / `SideOverlay.CloseMobile`.
- `LightBox.TopOverlay` — реэкспорт компонента `TopOverlay`.

Ширина панели `LightBox.SideOverlay` — 1200px, ограничена доступным пространством
(на десктопе с внешними отступами по 16px). Размер `size` задаёт ширину вложенного `Page`:

| Размер SideOverlay | Ширина Page | Ширина Page.Body без боковых отступов Page |
|---|---|---|
| `SM` | 584px | 520px |
| `MD` | 744px | 680px |
| `LG` | 864px | 800px |
| `XL` | 1056px | 992px |

Значения приведены для широкого экрана: `Page` включает отступы по 32px.
На узких экранах ширина ограничивается доступным пространством.

---

## Дизайн-токены

Переопределяются через `ThemeProvider` (prop `tokens`) — см. `ThemeProvider-ai.md` →
«Как переопределять токены». Значения по умолчанию — `src/components/DesignTokens/components/LightBox.ts`.

```text
LightBox.Backdrop_Background
LightBox.Content_Background
LightBox.SideOverlay_Background
```

Ширина скроллбара — не токен: `addClassNameWithScrollbarWidth` вешает на `<html>` класс
`scroll-{0|15|16|17}`, а `styles/LightBoxScroll.module.less` объявляет по нему локальную
css-переменную `--lightBox-scroll-width`, которую вычитают из ширины оверлеев. Ширины размеров
(`664/864/1064/1264`) заданы LESS-константами `@lightBox-content-max-width-*`.

Боковые отступы контента лайтбокса (`@lightBoxContentPaddingX`, 80px — место под кнопки
вперёд/назад, на экранах до 1024px включительно 0) публикуются css-переменной
`--lightBox-content-padding-x` на `.lightBoxContent`. По ней потомки выравниваются с колонкой
страницы — так это делает обёртка `TopOverlay`. Переменная объявлена именно на `.lightBoxContent`,
поэтому вне его поддерева (например в `LightBox.SideOverlay` — он сиблинг `LightBox.Content`,
а не его потомок) она не видна, и читающие её стили получают фолбэк 0.

---

## Инварианты

- **Публичный API**: имена props `ILightBoxProps`, значения `ELightBoxSize`, компаундные ключи
  `LightBox.Content` / `SideOverlay` / `TopOverlay` / `Controls` / `LeftSidebar` / `RightSidebar`
  и `Controls.Close` / `Prev` / `Next` — не переименовывать.
- **`forwardRef`-паттерн**: `LightBox` принимает ref через prop `forwardRef`
  (`MutableRefObject`) — не менять на `React.forwardRef` (breaking change);
  `LightBoxSideOverlay`, `LightBoxLeftSidebar`, `LightBoxRightSidebar` обёрнуты в
  `React.forwardRef` — не убирать.
- `LightBox.SideOverlay` передаёт во внешний ref корневой `div` с ролью `dialog`. На React 19
  при замене ref или размонтировании вызывается функция очистки, если её вернул callback.
- **Экспортируемые константы** `lightBoxMountNodeIdDefault` (`LightBox-next-mount-node`) и
  `lightBoxViewManagerNodeIdDefault` (`LightBox-next-view-manager-node`) — часть публичного API.
- **`data-lightbox-component="controls"`** на контейнере `LightBox.Controls` — по нему
  `LightBox.Content` вычисляет `padding-top`. Не удалять.
- При ширине окна до 767px включительно (`@screen-sm-max`) у `LightBox.Controls` нижний отступ 8px.
  Минимальная высота панели 64px (16px сверху + кнопка 40px + 8px снизу) сохраняет отступ
  без стрелок, когда кнопка закрытия позиционируется абсолютно. `LightBox.Content` учитывает
  полную высоту панели через `offsetHeight`. `LightBoxViewManager` отдельно определяет
  раскладку кнопок по ширине контейнера с базовым порогом 1024px.
- **`data-test-id`** `lightBox-prev` / `lightBox-next` на кнопках стрелок — используются
  автотестами потребителей.
- **Глобальные классы** `global-LB-less-or-equal-media-point-0` / `global-LB-more-media-point-0`
  (`LightBoxViewManagerConsts`) заменяют media query по ширине контейнера; связаны со стилями в
  `src/styles/components/lightbox.less`.
- Константы `LightBoxViewManagerConsts` (ширина стрелки 64, отступы 16/16, breakpoint 1024 +
  ширина скроллбара) синхронизированы с LESS — менять только парой.
- Пока смонтирован хотя бы один лайтбокс, на `document.documentElement` висит класс блокировки
  скролла; ведётся счётчик смонтированных лайтбоксов — класс снимается при размонтировании
  последнего (при переключении роутов второй лайтбокс может смонтироваться раньше, чем
  размонтируется первый). Аналогичный счётчик в `LightBoxViewManager` управляет классами
  mount-ноды (`LightBoxMountNodeViewManager`, `LB-*`).
- **Локальные z-index внутри лайтбокса** (стековый контекст создаёт `.lightBox`): контролы и
  sticky-шапка/футер `Page` — 100/101, лоадеры `LightBox.Content` и `LightBox.SideOverlay` — 201,
  `TopOverlay` — 500. `LoaderScreen` приходит с глобальным `@z-index-loader-screen` (10100),
  поэтому обе обёртки лоадера обязаны переопределять его локальным значением — иначе лоадер
  перекрывает `TopOverlay`.
- В состоянии загрузки (`isLoading` и без открытых оверлеев) контейнер контролов поднимается
  до 202 — иначе лоадер контента перекрывает кнопку закрытия. Поднимать нужно именно контейнер:
  `.lightBoxControls` — flex-элемент с собственным z-index, то есть создаёт стековый контекст,
  из которого z-index на самой кнопке уже не выберется.
- Баррел `index.ts` реэкспортирует `LightBox`, `enums`, `LightBoxSideOverlay` — сохранять.
- React 17 совместимость (синхронизация в release-0): React 18-only API не использовать.

---

## Accessibility

- Корневой элемент и `SideOverlay` — `role="dialog"` + `aria-modal="true"`.
- **Focus trap** (`FocusTrapExtended`): активен, пока `isLoading` не установлен; у `SideOverlay` —
  пока панель открыта и не анимируется. Начальный фокус — элемент с data-атрибутом
  `FocusTrapUtils.firstInteractionElementDataAttr` (потребитель помечает его сам, например
  заголовок с `tabIndex={-1}`).
- **Клавиатура**: Esc — клик по `Controls.Close`; ArrowLeft / ArrowRight — клик по
  `Controls.Prev` / `Controls.Next` при включённых `clickByArrowLeft` / `clickByArrowRight`.
  При открытом `SideOverlay` или `TopOverlay` клавиатурные триггеры контролов лайтбокса
  не активны (рендерится вариант кнопок без триггера). В состоянии загрузки Esc работает.
- Кнопки `Controls.Close` имеют `data-exclude-modal-focus` — исключаются из начального фокуса
  (у `Prev`/`Next` атрибута нет).
- `title` у `Controls.Close` по умолчанию «Закрыть» — для других языков потребитель передаёт
  свой `title`.

---

## Связанные компоненты

- `LightBoxContent` (`LightBoxContent.tsx`) — контентная область; следит за высотой контролов и шириной окна
- `LightBoxControls` + `LightBoxClose` / `LightBoxPrev` / `LightBoxNext` (`LightBoxControls/`) — кнопки управления; стрелки построены на общем внутреннем `LightBoxArrow` (не экспортируется)
- `LightBoxLeftSidebar` / `LightBoxRightSidebar` (`LightBoxSidebars/`) — сайдбары с автоскрытием содержимого по ширине (общий хук `useLightBoxSidebarVisibility`)
- `LightBoxSideOverlay` (`LightBoxSideOverlay/`) — выезжающая справа панель с собственным focus trap, лоадером и кнопками закрытия CloseDesktop/CloseMobile
- `FocusTrapExtended` (`src/components/FocusTrapExtended`) — focus trap окна и боковой панели; настраивается через `focusTrapProps` (`IFocusTrapExtendedProps`). Своего AI.md и строки в `docs/ai/ROADMAP.md` не имеет
- `LightBoxViewManager` (`LightBoxViewManager/`) — внутренний менеджер позиционирования: следит за границами view-manager-ноды, проставляет breakpoint-классы и CSS-переменные
- `TopOverlay` (`src/components/TopOverlay`) — верхняя панель, реэкспортируется как `LightBox.TopOverlay`
- `Page` (`src/components/Page`) — рекомендуемая структура содержимого `LightBox.Content`
- `ModalWindow` — альтернатива для компактных диалогов
- `Overlay` (`src/components/Overlay`) — части оверлея, используемые в `LightBox.SideOverlay`: `ILightBoxSideOverlayProps` берёт `opened` / `onClose` / `onOpen` из `IOverlayBaseProps`, подложку рисует `OverlayMask`
- `Portal` (`src/components/Portal`) — рендер содержимого в отдельный узел вне текущего DOM-поддерева
- `LoaderScreen` (`src/components/LoaderScreen`) — экран загрузки боковой панели, настраивается через `loaderScreenProps`
- `Button` (`src/components/Button`) — на нём построены кнопки управления: `LightBox.Controls` (закрытие и стрелки через общий `LightBoxArrow`) и кнопки закрытия `LightBox.SideOverlay`

---

## Stories

Основные истории: `stories/LightBox/LightBox.stories.tsx`
Файлы примеров: `stories/LightBox/examples/`
Визуальная регрессия: `stories/LightBox/LightBoxInitialOpened.stories.tsx` (лайтбокс, открытый
сразу при рендере — для скриншот-тестов; baseline в `__screenshots__/`). Весь набор
помечен `visual-test` и `!autodocs`: скрыт из сайдбара production-сборки и autodocs,
доступен локально и скриншотному test-runner.

| Story | Example file | Что демонстрирует |
|---|---|---|
| `Playground` | — | Интерактивный контроль size / isLoading / контролы / sticky header и footer |
| `Default` | `DefaultExample.tsx` | Базовая конфигурация с контролами и sticky-шапкой/футером |
| `Sizes` | `SizesExample.tsx` | Размеры SM / MD / LG / XL |
| `SmallContent` | `SmallContentExample.tsx` | Малый контент с `Page.Body` типа FIRST |
| `SplitMode` | `SplitModeExample.tsx` | Позиционирование по границам кастомной view-manager-ноды |
| `WithSidebars` | `WithSidebarsExample.tsx` | Левый и правый сайдбары |
| `WithFixedSidebars` | `WithFixedSidebarsExample.tsx` | Фиксированные сайдбары (`fixed`) |
| `WithOneSidebar` | `WithOneSidebarExample.tsx` | Только один сайдбар |
| `WithSideOverlay` | `WithSideOverlayExample.tsx` | Боковая выезжающая панель |
| `WithSideOverlayLoading` | `WithSideOverlayLoadingExample.tsx` | SideOverlay в состоянии загрузки |
| `WithTopOverlay` | `WithTopOverlayExample.tsx` | Верхняя панель |
| `WithTopOverlayInSideOverlay` | `WithTopOverlayInSideOverlayExample.tsx` | TopOverlay внутри SideOverlay |
| `LightBoxInitialOpened/Default` | — | Visual regression: лайтбокс, открытый сразу при рендере (`LightBoxInitialOpened.stories.tsx`, baseline в `__screenshots__/`) |
| `LightBoxInitialOpened/SideOverlaySMVisualTests`, `SideOverlayMDVisualTests`, `SideOverlayLGVisualTests`, `SideOverlayXLVisualTests` | `SideOverlayVisualTests.tsx` | Visual regression: отдельный снимок на XL для каждого размера SideOverlay и один общий снимок на XS для MD |

---

## История изменений

| Дата | Изменение |
|---|---|
| 2026-07-22 | Создан документ (Phase 1 AI-Ready). В том же изменении — AI-рефакторинг: JSDoc на props, общий `LightBoxArrow` для Prev/Next, хук `useLightBoxSidebarVisibility` для сайдбаров, устранение eslint-подавлений; публичный API не менялся |
| 2026-07-22 | Добавлен `export` к props-интерфейсам `ILightBoxControlsProps`, `ILightBoxCloseProps`, `ILightBoxPrevProps`, `ILightBoxNextProps`, `ILightBoxSideOverlayLoaderProps` (аддитивно, для консистентности с остальными интерфейсами компонента) |
| 2026-07-22 | Багфиксы по ревью PR #474: клавиатурные триггеры контролов целятся в видимую кнопку (стрелки не работали на desktop, Esc — на mobile); таймер-хак блокировки скролла заменён счётчиком смонтированных лайтбоксов; `LightBoxViewManager` снимает классы mount-ноды при размонтировании последнего менеджера |
| 2026-08-17 | Исправлено: `LightBox.TopOverlay` перекрывался лоадером `LightBox.Content`. У `.loadingContentOverlay` теперь локальный z-index (201) — выше sticky-шапки и футера `Page`, но ниже `TopOverlay` (500); раньше `LoaderScreen` шёл с глобальным `@z-index-loader-screen` (10100) |
| 2026-08-25 | Исправлено: в состоянии загрузки кнопка закрытия была недоступна для клика — её перекрывал лоадер `LightBox.Content`. Восстановлен модификатор `isLoading` на корневом элементе (терялся при переходе на CSS Modules): контролы поднимаются над лоадером, кнопки вперёд/назад скрываются. Esc в состоянии загрузки сохранён рабочим |
| 2026-09-21 | Боковые отступы `.lightBoxContent` вынесены в css-переменную `--lightBox-content-padding-x` (константа `@lightBoxContentPaddingX`). Нужна, чтобы `TopOverlay` выравнивался по колонке контента |
| 2026-09-29 | Аудит симметрии `related` (TRI-156): из `related` убраны имена без строки в `docs/ai/ROADMAP.md` (`FocusTrapExtended`); добавлены обратные ссылки (`Overlay`). Пояснения к убранным именам сохранены прозой в «Связанные компоненты»; публичный API и поведение не затронуты. |
| 2026-11-23 | Весь набор LightBoxInitialOpened скрыт из сайдбара production Storybook и autodocs тегами visual-test и !autodocs; скриншотные сценарии сохранены. |
| 2026-11-23 | Ширина SideOverlay увеличена с 1100 до 1200px; добавлен XL с шириной Page.Body 992px. Тип size изменён с EComponentSize на ELightBoxSize (SM/MD/LG/XL); размер по умолчанию MD сохранён. |
| 2026-11-23 | Добавлены скриншотные истории открытого SideOverlay на XL для SM/MD/LG/XL и на XS для MD. |
| 2026-11-24 | В мобильном SideOverlay сброшен верхний отступ HeaderTitleControls; верхний padding Page — 16px, кнопка закрытия располагается на 12px ниже верха острова заголовка (28px от верха панели). |
| 2026-11-25 | На экранах до 767px добавлен нижний отступ 8px у `LightBox.Controls`; минимальная высота 64px сохраняет отступ при наличии только кнопки закрытия. Описаны расчёт отступа контента и различие порогов адаптива |
| 2026-12-08 | `LightBox.SideOverlay` выставляет `opening` / `closing` в том же рендере, что и смену `opened`: ловушка фокуса не активируется в начале открытия, а обёртка не скрывается в начале закрытия (TRIPLEX-1070). |
| 2026-12-08 | AI-рефакторинг: из `LightBox.SideOverlay` убрана обёртка `OverlayBase`, подложка `OverlayMask` рендерится напрямую; публичный API и поведение не изменены (TRIPLEX-1070). |
| 2026-12-16 | TRI-283. На React 19 `LightBox.SideOverlay` вызывает функцию очистки callback-ref при замене ref или размонтировании панели. |
| 2026-12-17 | TRI-283. При монтировании открытой `LightBox.SideOverlay` внешний ref указывает на обёртку до вызова `fallbackFocus`. |
