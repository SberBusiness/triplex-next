---
component: ModalWindow
category: ModalWindow
related: [LightBox, Portal, Page, HeaderPage, FooterPage, Island, LoaderScreen]
tokens:
  - ModalWindow.Backdrop_Background
  - ModalWindow.Background
stories: stories/ModalWindow/ModalWindow.stories.tsx
version: "1.0"
---

# ModalWindow

## Назначение

Модальное окно поверх контента страницы с затемнённым backdrop, ловушкой фокуса и блокировкой скролла `body`. Рендерится через `Portal` в собственный wrapper (`#ufs-modal-window-wrapper`), позиционируется по координатам, которые вычисляет вспомогательный `ModalWindowViewManager` (CSS-переменные `--modalWindow-screen-*`).

Используй когда: нужно вывести критичный контент (форму, подтверждение, мастер-форму), который должен прервать взаимодействие со страницей и удержать фокус.

---

## Варианты и props

`ModalWindow` принимает все стандартные `React.HTMLAttributes<HTMLDivElement>` (они пробрасываются на корневой `role="dialog"` элемент) плюс собственные props.

### Обязательные props

| Prop | Тип | Описание |
|---|---|---|
| `isOpen` | `boolean` | Открыто ли окно. Управляет монтированием Portal и анимацией `CSSTransition`. |
| `children` | `React.ReactElement` | Контент окна. Обычно — `ModalWindowContent` с вложенными `ModalWindowHeader`, `ModalWindowBody`, `ModalWindowFooter`. |
| `closeButton` | `React.ReactNode` | Кнопка закрытия (обычно `ModalWindowClose`). Рендерится внутри корневого dialog-элемента поверх контента. |

### Опциональные props

| Prop | Тип | По умолчанию | Описание |
|---|---|---|---|
| `size` | `EComponentSize` | `EComponentSize.MD` | Размер окна: `SM` / `MD` / `LG`. Определяет максимальную ширину контента и минимальную высоту карточки. |
| `topPosition` | `number` | `100` | Отступ от верхней границы экрана, px. Прокидывается в CSS-переменную `--modal-window-top`. |
| `containerClassName` | `string` | — | Кастомный класс на контейнер (внешний `div` с `position: fixed`, который содержит backdrop и dialog). |
| `className` | `string` | — | Кастомный класс на корневой `role="dialog"` элемент. |
| `focusTrapProps` | `FocusTrapProps` | — | Свойства `focus-trap-react`. Внутренние `allowOutsideClick: true` и `preventScroll: true` мерджатся с пользовательскими `focusTrapOptions`. |
| `onExited` | `() => void` | — | Callback после завершения анимации закрытия (`CSSTransition.onExited`). |

### Ограничения использования

- Минимальная высота карточки составляет 400 px для `SM`, 450 px для `MD` и 600 px для `LG` в вариантах с футером и без него. Тело занимает свободное место внутри карточки. При длинном содержимом высота карточки увеличивается.
- **Controlled-only.** Состояние открытия полностью контролируется потребителем через `isOpen`. Компонент сам не закрывается на клик по backdrop'у — обработчик `Escape` живёт в `ModalWindowClose`, не в `ModalWindow`.
- **`children` — единый `React.ReactElement`.** Это требование `CSSTransition` для анимирования одного дочернего узла. Не передавай массив или фрагмент — оборачивай контент в `ModalWindowContent`.
- **Rendering lifecycle.** При первом рендере синхронно создаётся локальный `mountNode` под `#ufs-modal-window-wrapper` (через `useState` lazy initializer) — это нужно, чтобы `FocusTrap` нашёл tabbable-узлы при активации. Сама модалка показывается/скрывается через `CSSTransition` (`mountOnEnter` / `unmountOnExit`); body-классы `modal-open` + `no-hash-overflow-hidden` ставятся в `onEnter` и снимаются в `onExited` (≈300ms на анимацию). При unmount-е компонента `mountNode` отвязывается от DOM.
- **`ModalWindowViewManager` рендерится всегда** рядом с Portal — он отвечает за вычисление координат рамки, в которой живёт окно (через `useResizeDetector`), и инжектит `<style>` с CSS-переменными `--modalWindow-screen-{left,top,width}` в `:root`. Не пытайся убрать его из дерева.

---

## Дизайн-токены

Переопределяются через `ThemeProvider` (prop `tokens`) — см. `ThemeProvider-ai.md` →
«Как переопределять токены». Значения по умолчанию — `src/components/DesignTokens/components/ModalWindow.ts`.

```text
ModalWindow.Backdrop_Background
ModalWindow.Background
```

Помимо токенов, компонент инжектит и читает несколько runtime CSS-переменных, не относящихся к дизайн-системе:

```text
--modalWindow-screen-left   # координата слева, выставляется ModalWindowViewManager
--modalWindow-screen-top    # высота шапки лайаута, выставляется ModalWindowViewManager
--modalWindow-screen-width  # ширина области, выставляется ModalWindowViewManager
--modal-window-top          # отступ контента от верхней границы окна (= prop topPosition)
```

Имена этих переменных — публичный контракт для лайаута приложения, не переименовывать без согласования.

---

## Инварианты

- **`forwardRef`** на `ModalWindow` пробрасывает ref на корневой `role="dialog"` `<div>` — не убирать.
- **`role="dialog"` + `aria-modal="true"`** на корневом dialog-элементе — не менять.
- **Body-классы `modal-open` + `no-hash-overflow-hidden`** добавляются при открытии и убираются при закрытии и unmount. Имена согласованы с внешним лайаутом сббола, не переименовывать.
- **Portal-wrapper id `ufs-modal-window-wrapper`** и класс `ufs-modal-window-portal-node` — публичный контракт, на него могут опираться e2e-тесты и внешние стили.
- **`ModalWindowViewManager` node id `modalWindowViewManagerNodeId` (`"modalWindowViewManagerNodeId"`)** — публичный контракт лайаута: контейнер `<div id="modalWindowViewManagerNodeId">` создаётся вне React-дерева приложения и используется как граница позиционирования.
- **Animation timeout 300ms** (`animationExitTime`) — синхронизирован с CSS-анимацией `modalWindowContentAnimationOnExit` и `keyframes-fadeOut`. Менять только синхронно с less-стилями.
- **Barrel export в `src/components/ModalWindow/index.ts`** — все семь экспортов (`ModalWindow`, `ModalWindowBody`, `ModalWindowClose`, `ModalWindowContent`, `ModalWindowFooter`, `ModalWindowHeader`, `ModalWindowViewManager`) — публичный API.
- **`displayName = "ModalWindow"`** и displayName всех субкомпонентов — публичный API React DevTools/snapshot-тестов.

---

## Accessibility

- **Роль и aria.** Корневой dialog-элемент рендерится с `role="dialog"` и `aria-modal="true"`. Дополнительные aria-атрибуты (`aria-label`, `aria-labelledby`, `aria-describedby`) потребитель **обязан** передать сам через `...rest` — компонент не хардкодит текст, библиотека мультиязычная.
- **Focus trap.** Активная ловушка фокуса (`focus-trap-react`) включается синхронно с `isOpen`. По умолчанию: `allowOutsideClick: true` (клик за пределами не сбрасывает trap, но не блокируется), `preventScroll: true` (фокус не скроллит layout), `fallbackFocus` указывает на сам `role="dialog"` узел (у него `tabIndex={-1}`). Расширить настройки можно через `focusTrapProps.focusTrapOptions`.
- **Почему нужен `fallbackFocus`.** Ловушка активируется синхронно при открытии. Если в этот момент внутри dialog ещё нет ни одного tabbable-узла (контент грузится асинхронно, показан лоадер, `closeButton` отрисуется тиком позже), `focus-trap` без fallback падает с `"must have at least one container with at least one tabbable node"`. `fallbackFocus` на dialog снимает это падение — фокус временно встаёт на сам контейнер.
- **Закрытие по Escape.** Обработчик ESC живёт в `ModalWindowClose` (через `TriggerClickOnKeyDownEvent` + `KeyDownListener` на window keydown). Если `closeButton` заменён на кастомный — потребитель сам реализует ESC-handler.
- **Возврат фокуса.** За возврат фокуса на триггер при закрытии отвечает `focus-trap-react` (стандартное поведение). Если триггер был внутри другой ловушки фокуса — настрой `returnFocusOnDeactivate` через `focusTrapProps`.
- **Блокировка фоновой страницы.** Body-классы `modal-open` + `no-hash-overflow-hidden` блокируют скролл страницы. Это визуальная блокировка, не aria — для технологий screen-reader полагаемся на `aria-modal="true"`.

---

## Связанные компоненты

Все экспортируются из `@sberbusiness/triplex-next` через barrel `src/components/ModalWindow/index.ts`:

- **`ModalWindowContent`** — контейнер контента. Оборачивает дочерние секции в `Page` (`triplex-next/Page`). Имеет `isLoading?: boolean` и `loaderScreenProps?: ILoaderScreenMiddleProps` — при `isLoading` поверх контента показывается `LoaderScreen` типа `middle`; кастомизация лоадера (текст, кнопки и др.) передаётся через `loaderScreenProps`. Свой `displayName`. Свои props через интерфейс `IModalWindowContentProps` — экспортируется.
- **`ModalWindowHeader`** — заголовок. Тривиальная обёртка над `HeaderPage` с фиксированным `type=FIRST` и доп. отступом справа под кнопку закрытия (через less). Экспонирует статическое поле `Title = HeaderPage.Title`. Тип `IModalWindowHeaderProps` (Omit `children`/`type` от `IHeaderPageTypeFirstProps`).
- **`ModalWindowBody`** — тело. Тривиальная обёртка над `Island` с фиксированными `type=TYPE_1` и `size=MD`. Тип `IModalWindowBodyProps extends Omit<IIslandProps, "loading" | "loaderScreenProps">`. Состояние загрузки у `Island` намеренно отрезано: тело скроллируется (`overflow: auto`), а `LoaderScreen` позиционируется абсолютно и уехал бы вместе с контентом. Загрузку модального окна задавай на `ModalWindowContent`.
- **`ModalWindowFooter`** — футер. Тривиальная обёртка над `FooterPage` с фиксированным `type=FIRST`. Экспонирует статическое поле `Description = FooterPage.Description`.
- **`ModalWindowClose`** — кнопка закрытия. Обёртка над `Button` (`theme=SECONDARY`, `size=MD`, иконка `CrossStrokeSrvIcon20`) внутри `TriggerClickOnKeyDownEvent` с `EVENT_KEY_CODES.ESCAPE`. **Текст `title` не имеет дефолта внутри компонента** — библиотека мультиязычная, локализованную подсказку (например, `title="Закрыть"`) передаёт потребитель через props. Тип `IModalWindowCloseProps` (Omit `size`/`theme`/`icon` от `IButtonSecondaryProps`).
- **`LightBox`** — альтернатива для полноэкранного просмотра: тот же механизм оверлея, но контент занимает весь экран, а не центрированное окно.
- **`FocusTrapExtended`** (`src/components/FocusTrapExtended`) — focus trap окна: `ModalWindow` рендерит его и настраивает через `focusTrapProps` (`IFocusTrapExtendedProps`). Своего AI.md и строки в `docs/ai/ROADMAP.md` не имеет.
- **`ModalWindowViewManager`** — невидимый компонент-сенсор. Создаёт DOM-ноду `<div id="modalWindowViewManagerNodeId">` (если её нет в `body`) и рендерит туда через `Portal` resize-сенсор + `<style>`-инжект CSS-переменных `--modalWindow-screen-*` в `:root`. Подключается автоматически из `ModalWindow`; экспортируется отдельно для случая, когда лайаут хочет позиционировать ноду вручную (например, рисовать модалку только в области рабочей зоны без шапки).

---

## Stories

Основные истории: `stories/ModalWindow/ModalWindow.stories.tsx`
Файлы примеров: `stories/ModalWindow/examples/`

| Story | Example file | Что демонстрирует |
|---|---|---|
| `Playground` | — | Интерактивный контроль `isLoading` и `size`; кнопки эмитят `action()` |
| `Default` | `Default.tsx` | Минимальный пример: открытие/закрытие, заголовок, body, футер |
| `Sizes` | `Sizes.tsx` | Размеры `SM` / `MD` / `LG`, для каждого — отдельный триггер |
| `WithoutFooter` | `WithoutFooter.tsx` | Окно без футера с выбором размера |
| `WithLongContent` | `WithLongContent.tsx` | Длинный контент с прилипающими header/footer |
| `LoadingState` | `LoadingState.tsx` | Состояние загрузки (`isLoading=true` + `loaderScreenProps`) |

Все стори, кроме скриншотных проверок, исключены из визуальных тестов на уровне `meta.parameters.testRunner: { skip: true }` — модалка анимируется и реализована через Portal вне Storybook canvas, скриншоты были бы пустыми.

---

## История изменений

| Дата | Изменение |
|---|---|
| 2026-05-04 | Создан документ. AI-рефакторинг: добавлены JSDoc на компоненты и props, экспортирован `IModalWindowContentProps`, унифицированы импорты в `ModalWindowClose`, добавлен `displayName` субкомпонентам. Stories мигрированы в modern pattern (папка `examples/`, `?raw`, публичные импорты). Добавлены unit-тесты на `ModalWindowContent`, `ModalWindowClose`, `ModalWindowBody`, `ModalWindowHeader`, `ModalWindowFooter`. |
| 2026-05-06 | Возвращён `forwardRef` в `ModalWindowContent` и `ModalWindowViewManager` (обязательный инвариант проекта). Удалён захардкоженный `title="Закрыть"` из `ModalWindowClose` — для мультиязычной библиотеки текст подсказки должен приходить от потребителя. **Breaking:** теперь `title` не подставляется автоматически. |
| 2026-06-25 | Fix: устранено падение `focus-trap` `"must have at least one container with at least one tabbable node"` при открытии модалки без tabbable-узлов (асинхронный контент/лоадер). Добавлены `fallbackFocus` на dialog-узел и `tabIndex={-1}` на `role="dialog"`. Регрессия проявилась после синхронной активации ловушки в рефакторинге 1.28.0. Добавлен интеграционный тест на реальном `focus-trap`. |
| 2026-06-30 | Fix: модалка не отображалась под React 18 `StrictMode`. На искусственном unmount/mount-цикле cleanup в `useEffect` открепляет портальный `mountNode`, а инициализатор `useState` повторно не вызывается — узел оставался вне DOM. Теперь `useEffect` при (повторном) mount возвращает узел в wrapper, если тот откреплён. Wrapper вынесен в `getOrCreateWrapperNode`. Добавлен регрессионный тест на реальном `Portal` (`ModalWindow.strictMode.test.tsx`). |
| 2026-08-07 | `IModalWindowBodyProps` сузился до `Omit<IIslandProps, "isLoading" \| "loaderScreenProps">`: в `Island` появилось состояние загрузки, но в скроллируемом теле модалки абсолютный `LoaderScreen` уезжает вместе с контентом. Публичный API не изменён — props исключены до их первого релиза; путь для загрузки модального окна прежний, `ModalWindowContent`. |
| 2026-08-11 | Prop загрузки в `Island` переименован `isLoading` → `loading`, вслед за ним `Omit` в `IModalWindowBodyProps` — теперь `Omit<IIslandProps, "loading" \| "loaderScreenProps">`. Публичный API `ModalWindow` не изменён: у `ModalWindowContent` prop по-прежнему `isLoading`. |
| 2026-09-29 | Аудит симметрии `related` (TRI-156): из `related` убраны имена без строки в `docs/ai/ROADMAP.md` (`ModalWindowContent`, `ModalWindowHeader`, `ModalWindowBody`, `ModalWindowFooter`, `ModalWindowClose`, `ModalWindowViewManager`, `FocusTrap`); добавлены обратные ссылки (`LightBox`). Пояснения к убранным `ModalWindow*` сохранены прозой в «Связанные компоненты», а `FocusTrap` там заменён на фактически рендерящийся `FocusTrapExtended`; публичный API и поведение не затронуты. |
| 2026-11-20 | Вертикальная полоса прокрутки внешнего контейнера появляется только при переполнении (`overflow-y: auto` вместо `scroll`). |
| 2026-12-28 | Минимальная высота применяется к карточке целиком и составляет 400 px (`SM`), 450 px (`MD`) и 600 px (`LG`) с футером и без него. Высота тела определяется содержимым и свободным местом в карточке. |
