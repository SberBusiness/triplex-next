 # AI-Ready Design System — Roadmap

Документ отслеживает прогресс перехода Triplex-Next к AI-Ready дизайн-системе.
Обновляй этот файл при завершении каждого этапа.

**Старт:** 2026-03-31

---

## Что значит «AI-Ready»

Triplex-Next считается AI-Ready, когда AI-агент (Claude Code, Cursor, Codex),
работая В ЭТОМ репозитории, может:

1. **Понять компонент по документации** без чтения исходников — `{ComponentName}-ai.md` содержит назначение, props, инварианты, токены, accessibility и stories.
2. **Внести изменение** (добавить prop, исправить баг, провести рефакторинг) согласно `codestyle.md` и инвариантам, не ломая публичный API.
3. **Написать тесты** на новое поведение по правилам `tests.md`.

Готовность измеряется таблицами покрытия ниже: компоненты с нетривиальным
публичным API имеют `AI.md` и прошли AI-рефакторинг. Storybook-примеры
отслеживаются в основной таблице; части составных компонентов проверяются
в существующих stories своего семейства.

→ Достигается выполнением **Фаз 0–1**.

---

## Что значит «Agent-native»

Следующий уровень зрелости — AI-агенты в **сторонних продуктовых проектах**
используют дизайн-систему через MCP-сервер
`@sberbusiness/triplex-next-mcp-server`, не клонируя репозиторий и не читая
файлы напрямую.

Agent-native требует AI-Ready как предусловие: MCP-сервер бесполезен, если
`AI.md` не заполнены или несогласованы между собой. Метрика одна: пакет
опубликован как stable npm-пакет, расширенные tools (`search_components`,
`get_props`, `get_release_notes` и др.) реализованы.

→ Достигается выполнением **Фазы 2**.

---

## Этапы

### Фаза 0: Фундамент
- [x] Анализ репозитория и выбор архитектуры
- [x] Создать `docs/ai/CONTEXT.md` — главный контекстный файл
- [x] Создать `docs/ai/codestyle.md` — обязательные правила TS / React / LESS
- [x] Создать `docs/ai/tests.md` — правила unit / visual / e2e тестирования
- [x] Создать `docs/ai/stories-guide.md` — правила Storybook stories
- [x] Создать `docs/ai/commits.md` — конвенции коммитов и PR-воркфлоу
- [x] Создать `docs/ai/ai-refactoring.md` — правила AI-рефакторинга компонентов
- [x] Создать `docs/ai/template-ai.md` — шаблон документации компонента
- [x] Создать `CLAUDE.md` — entry point для Claude Code
- [x] Создать `AGENTS.md` — entry point для OpenAI Codex
- [x] Создать `.cursor/rules/design-system.mdc` — entry point для Cursor

### Фаза 1: Rollout

> **Как закрывать колонки.** Для прогона компонента через критерии
> соответствующей таблицы используй
> Claude Code агента `ai-ready-builder` — он спланирует объём, запустит
> специализированных субагентов и обновит ROADMAP. Подробности и остальные
> кастомные агенты — в [`.claude/README.md`](../../.claude/README.md).

- [ ] Документировать оставшиеся компоненты (см. таблицы ниже)
- [ ] Приоритет: часто изменяемые компоненты в первую очередь

#### Статус покрытия компонентов

**Что значат колонки (definition of done):**

- **AI.md** — у компонента есть `{ComponentName}-ai.md`, заполненный по `docs/ai/template-ai.md`: frontmatter (component, category, related, tokens, stories, version), Назначение, Варианты и props, Инварианты, Связанные компоненты, Stories с колонкой `Example file`, История изменений. Accessibility — обязательно для интерактивных компонентов.
- **Storybook examples** (для основной таблицы) — основные документационные `.stories.tsx` используют modern pattern (`docs/ai/stories-guide.md`): примеры вынесены в подпапку `examples/` рядом со stories-файлом, по отдельному файлу на каждую story (кроме `Playground` / `VisualTests`), реэкспортированы через `examples/index.ts` и подключены к `docs.source.code` через `?raw`. Примеры используют публичные импорты пакета. Папка со stories-файлом лежит либо в корне (`stories/{Component}/examples/`), либо внутри категории (`stories/{Category}/{Component}/examples/`). Если в одной папке лежит несколько основных документационных `.stories.tsx` разных компонентов, примеры дополнительно разложены по подпапкам компонентов: `stories/{Category}/examples/{Component}/`. Старые имена файлов `*Example.tsx` допустимы по `stories-guide.md`. Дополнительный legacy-файл для визуальной регрессии допустим при наличии основных примеров в modern pattern; порядок учёта таких файлов описан в [stories-guide.md](stories-guide.md#статус-миграции). Разрешение сохранять legacy pattern при мелкой правке само по себе не подтверждает эту колонку.
- **AI refactoring** — компонент проведён через `docs/ai/ai-refactoring.md`: codestyle-чистка, structural-упрощение, AI-friendliness (JSDoc на всех props), unit-тесты на ключевую логику.

Какие компоненты заслуживают отдельного `*-ai.md` (а какие описываются в родителе)
— см. `docs/ai/CONTEXT.md` → «Когда создавать `{ComponentName}-ai.md`».

**Статусы:** ✅ — критерий подтверждён; ⬜ — файла/прямого примера нет либо работа ещё не завершена; ◐ — код и покрытие семейства уже существуют, но отдельный DoD рефакторинга этой части не подтверждён. При учёте готовности ◐ считается незавершённым, как и ⬜. Готовность родителя сама по себе не закрывает строки его подкомпонентов.

##### Основная таблица

Основная таблица содержит 143 компонента. Статус каждой колонки подтверждается
по её definition of done; незавершённые пункты отмечены ⬜.

| Компонент | AI.md | Storybook examples | AI refactoring |
|---|---|---|---|
| AlertContext | ✅ | ✅ | ✅ |
| AlertProcess | ✅ | ✅ | ✅ |
| Amount | ✅ | ✅ | ✅ |
| AmountField | ✅ | ✅ | ✅ |
| Avatar | ✅ | ✅ | ✅ |
| Badge | ✅ | ✅ | ✅ |
| BadgeGroup | ✅ | ✅ | ✅ |
| Body | ✅ | ✅ | ✅ |
| BodyPage | ✅ | ✅ | ✅ |
| Button | ✅ | ✅ | ✅ |
| ButtonDropdown | ✅ | ✅ | ✅ |
| ButtonDropdownExtended | ✅ | ✅ | ✅ |
| ButtonIcon | ✅ | ✅ | ✅ |
| Calendar | ✅ | ✅ | ✅ |
| Caption | ✅ | ✅ | ✅ |
| CardAction | ✅ | ✅ | ✅ |
| CardStatic | ✅ | ✅ | ✅ |
| CarouselExtended | ✅ | ✅ | ✅ |
| Checkbox | ✅ | ✅ | ✅ |
| CheckboxTree | ✅ | ✅ | ✅ |
| CheckboxTreeExtended | ✅ | ✅ | ✅ |
| CheckboxXGroup | ✅ | ✅ | ✅ |
| CheckboxYGroup | ✅ | ✅ | ✅ |
| Chip | ✅ | ✅ | ✅ |
| ChipDatePicker | ✅ | ✅ | ✅ |
| ChipGroup | ✅ | ✅ | ✅ |
| ChipMonthYearPicker | ✅ | ✅ | ✅ |
| ChipMultiselect | ✅ | ✅ | ✅ |
| ChipOptions | ✅ | ✅ | ✅ |
| ChipSelect | ✅ | ✅ | ✅ |
| ChipSort | ✅ | ✅ | ✅ |
| ChipSuggest | ✅ | ✅ | ✅ |
| CodeText | ✅ | ✅ | ✅ |
| Col | ✅ | ✅ | ✅ |
| CollapsibleTree | ✅ | ✅ | ✅ |
| CollapsibleTreeExtended | ✅ | ✅ | ✅ |
| ComposedKeyDownListener | ✅ | ✅ | ✅ |
| Confirm | ✅ | ✅ | ✅ |
| DateField | ✅ | ✅ | ✅ |
| DatePickerExtended | ✅ | ✅ | ✅ |
| DateRange | ✅ | ✅ | ✅ |
| Divider | ✅ | ✅ | ✅ |
| DocumentNumberEdit | ✅ | ✅ | ✅ |
| Dropdown | ✅ | ✅ | ✅ |
| Ellipsis | ✅ | ✅ | ✅ |
| EmptyView | ✅ | ✅ | ✅ |
| ExpandAnimation | ✅ | ✅ | ✅ |
| Footer | ✅ | ✅ | ✅ |
| FooterPage | ✅ | ✅ | ✅ |
| FormField | ✅ | ✅ | ✅ |
| FormGroup | ✅ | ✅ | ✅ |
| Gap | ✅ | ✅ | ✅ |
| Header | ✅ | ✅ | ✅ |
| HeaderPage | ✅ | ✅ | ✅ |
| HelpBox | ✅ | ✅ | ✅ |
| IconWrapper | ✅ | ✅ | ✅ |
| ImageGallery | ✅ | ✅ | ✅ |
| ImageGalleryExtended | ✅ | ✅ | ✅ |
| Island | ✅ | ✅ | ✅ |
| IslandAccordion | ✅ | ✅ | ✅ |
| IslandWidget | ✅ | ✅ | ✅ |
| KeyDownListener | ✅ | ✅ | ✅ |
| LightBox | ✅ | ✅ | ✅ |
| Link | ✅ | ✅ | ✅ |
| List | ✅ | ✅ | ✅ |
| ListActionItem | ✅ | ✅ | ✅ |
| ListItem | ✅ | ✅ | ✅ |
| ListItemControlsButton | ✅ | ✅ | ✅ |
| ListItemControlsButtonDropdown | ✅ | ✅ | ✅ |
| ListItemSelectable | ✅ | ✅ | ✅ |
| ListMaster | ✅ | ✅ | ✅ |
| ListMasterFooter | ✅ | ✅ | ✅ |
| ListMasterHeader | ✅ | ✅ | ✅ |
| ListSortable | ✅ | ✅ | ✅ |
| ListSortableItem | ✅ | ✅ | ✅ |
| ListTableItem | ✅ | ✅ | ✅ |
| LoaderMiddle | ✅ | ✅ | ✅ |
| LoaderScreen | ✅ | ✅ | ✅ |
| LoaderSmall | ✅ | ✅ | ✅ |
| Marker | ✅ | ✅ | ✅ |
| MarkerStatus | ✅ | ✅ | ✅ |
| MaskedField | ✅ | ✅ | ✅ |
| MasterTable | ✅ | ✅ | ✅ |
| MediaWidth | ✅ | ✅ | ✅ |
| MobileView | ✅ | ✅ | ✅ |
| ModalWindow | ✅ | ✅ | ✅ |
| MonthYearField | ✅ | ✅ | ✅ |
| MonthYearRange | ✅ | ✅ | ✅ |
| MultiselectField | ✅ | ✅ | ✅ |
| Notification | ✅ | ✅ | ✅ |
| NotificationGrouped | ✅ | ✅ | ✅ |
| NumberField | ✅ | ✅ | ✅ |
| OrderedList | ✅ | ✅ | ✅ |
| Overlay | ✅ | ✅ | ✅ |
| Page | ✅ | ✅ | ✅ |
| PageIndicators | ✅ | ✅ | ✅ |
| Pagination | ✅ | ✅ | ✅ |
| PaginationExtended | ✅ | ✅ | ✅ |
| Portal | ✅ | ✅ | ✅ |
| Puller | ✅ | ✅ | ✅ |
| Radio | ✅ | ✅ | ✅ |
| RadioXGroup | ✅ | ✅ | ✅ |
| RadioYGroup | ✅ | ✅ | ✅ |
| Row | ✅ | ✅ | ✅ |
| SegmentedControl | ✅ | ✅ | ✅ |
| SelectExtendedField | ✅ | ✅ | ✅ |
| SelectField | ✅ | ✅ | ✅ |
| Skeleton | ✅ | ✅ | ✅ |
| Slider | ✅ | ✅ | ✅ |
| SliderExtended | ✅ | ✅ | ✅ |
| SliderRange | ✅ | ✅ | ✅ |
| SmallInput | ✅ | ✅ | ✅ |
| SmartSpot | ✅ | ✅ | ✅ |
| SMSField | ✅ | ✅ | ✅ |
| Spoiler | ✅ | ✅ | ✅ |
| StatusTracker | ✅ | ✅ | ✅ |
| Step | ✅ | ✅ | ✅ |
| Stepper | ✅ | ✅ | ✅ |
| StepperExtended | ✅ | ✅ | ✅ |
| Suggest | ✅ | ✅ | ✅ |
| SuggestField | ✅ | ✅ | ✅ |
| SwipeableArea | ✅ | ✅ | ✅ |
| TableBasic | ✅ | ✅ | ✅ |
| Tabs | ✅ | ✅ | ✅ |
| TabsExtended | ✅ | ✅ | ✅ |
| TabsLine | ✅ | ✅ | ✅ |
| Tag | ✅ | ✅ | ✅ |
| TagColor | ✅ | ✅ | ✅ |
| TagGroup | ✅ | ✅ | ✅ |
| Text | ✅ | ✅ | ✅ |
| TextareaField | ✅ | ✅ | ✅ |
| TextField | ✅ | ✅ | ✅ |
| ThemeProvider | ✅ | ✅ | ✅ |
| Title | ✅ | ✅ | ✅ |
| Tooltip | ✅ | ✅ | ✅ |
| TopOverlay | ✅ | ✅ | ✅ |
| TreeView | ✅ | ✅ | ✅ |
| TreeViewNode | ✅ | ✅ | ✅ |
| TriggerClickOnKeyDownEvent | ✅ | ✅ | ✅ |
| UnorderedList | ✅ | ✅ | ✅ |
| UnorderedListExtended | ✅ | ✅ | ✅ |
| UploadZone | ✅ | ✅ | ✅ |
| WindowResizeListener | ✅ | ✅ | ✅ |

##### Атомы составных компонентов

Для атомов отслеживаются **AI.md** и **AI refactoring**. Примеры использования
и визуальные состояния проверяются в существующих stories компонента или его
родителя. Отдельные stories для каждой части не являются условием завершения.
В разделе Stories AI.md атома можно ссылаться на соответствующие примеры родителя.

| Компонент | AI.md | AI refactoring |
|---|---|---|
| AlertProcessSpoiler | ✅ | ✅ |
| Carousel | ✅ | ✅ |
| CarouselIndicators | ✅ | ✅ |
| CarouselItem | ✅ | ✅ |
| CarouselNextButton | ✅ | ✅ |
| CarouselPrevButton | ✅ | ✅ |
| CarouselViewport | ✅ | ✅ |
| CheckboxTreeExtendedCheckbox | ✅ | ✅ |
| CheckboxTreeExtendedNode | ✅ | ✅ |
| ChipDatePickerTarget | ✅ | ✅ |
| ChipMonthYearPickerTarget | ✅ | ✅ |
| ChipSelectTarget | ✅ | ✅ |
| ChipSuggestTarget | ✅ | ✅ |
| CollapsibleTreeExtendedNode | ✅ | ✅ |
| CollapsibleTreeNodeHeader | ✅ | ✅ |
| ColumnSettings | ✅ | ✅ |
| ColumnSettingsSortableList | ✅ | ✅ |
| ColumnSettingsSortableListItem | ✅ | ✅ |
| ConfirmClose | ✅ | ✅ |
| DropdownDesktop | ✅ | ✅ |
| DropdownList | ✅ | ✅ |
| DropdownListItem | ✅ | ✅ |
| FormFieldClear | ✅ | ✅ |
| FormFieldCounter | ✅ | ✅ |
| FormFieldDescription | ✅ | ✅ |
| FormFieldInput | ✅ | ✅ |
| FormFieldLabel | ✅ | ✅ |
| FormFieldMaskedInput | ✅ | ✅ |
| FormFieldPostfix | ✅ | ✅ |
| FormFieldPrefix | ✅ | ✅ |
| FormFieldTarget | ✅ | ✅ |
| FormFieldTextarea | ⬜ | ◐ |
| ImageGalleryExtendedMain | ✅ | ✅ |
| ImageGalleryExtendedNav | ✅ | ✅ |
| ImageGalleryExtendedPageIndicators | ✅ | ✅ |
| ImageGalleryExtendedThumbnails | ✅ | ✅ |
| IslandAccordionItem | ⬜ | ◐ |
| IslandWidgetExtraFooter | ✅ | ✅ |
| IslandWidgetWrapper | ✅ | ✅ |
| LightBoxClose | ⬜ | ◐ |
| LightBoxContent | ⬜ | ◐ |
| LightBoxLeftSidebar | ⬜ | ◐ |
| LightBoxNext | ⬜ | ◐ |
| LightBoxPrev | ⬜ | ◐ |
| LightBoxRightSidebar | ⬜ | ◐ |
| LightBoxSideOverlay | ⬜ | ◐ |
| LightBoxSideOverlayCloseDesktop | ⬜ | ◐ |
| MediaBetweenWidth | ⬜ | ◐ |
| MediaMaxWidth | ⬜ | ◐ |
| MediaMinWidth | ⬜ | ◐ |
| ModalWindowClose | ⬜ | ◐ |
| ModalWindowViewManager | ⬜ | ◐ |
| MultiselectFieldDropdown | ⬜ | ◐ |
| MultiselectFieldDropdownContent | ⬜ | ◐ |
| OverlayBase | ⬜ | ◐ |
| OverlayPanel | ⬜ | ◐ |
| PaginationNavigation | ⬜ | ◐ |
| PaginationNavigationButton | ⬜ | ◐ |
| PaginationPageButton | ⬜ | ◐ |
| PaginationSelect | ⬜ | ◐ |
| PullerInner | ⬜ | ◐ |
| PullerList | ⬜ | ◐ |
| PullerListItem | ⬜ | ◐ |
| SegmentedControlSegment | ⬜ | ◐ |
| SelectExtendedFieldTarget | ⬜ | ◐ |
| SliderExtendedDot | ⬜ | ◐ |
| SliderExtendedMark | ⬜ | ◐ |
| SliderExtendedRail | ⬜ | ◐ |
| SliderExtendedTooltip | ⬜ | ◐ |
| SliderExtendedTrack | ⬜ | ◐ |
| SMSFieldInput | ⬜ | ◐ |
| SMSFieldRefresh | ⬜ | ◐ |
| SMSFieldSubmit | ⬜ | ◐ |
| SMSFieldTooltip | ⬜ | ◐ |
| StepperStep | ⬜ | ◐ |
| SuggestFieldDesktop | ⬜ | ◐ |
| SuggestFieldDesktopDropdown | ⬜ | ◐ |
| SuggestFieldMobile | ⬜ | ◐ |
| SuggestFieldMobileDropdown | ⬜ | ◐ |
| TableBasicSettings | ⬜ | ◐ |
| TableFooterSummarySelectAllButton | ⬜ | ◐ |
| TabsExtendedDropdownWrapper | ⬜ | ◐ |
| TabsExtendedTab | ⬜ | ◐ |
| TabsExtendedTabButton | ⬜ | ◐ |
| TabsExtendedTabsWrapper | ⬜ | ◐ |
| TabsLineDesktop | ⬜ | ◐ |
| TabsLineDropdown | ⬜ | ◐ |
| TabsLineItem | ⬜ | ◐ |
| TabsLineMobile | ⬜ | ◐ |
| TooltipLink | ⬜ | ◐ |
| TooltipTarget | ⬜ | ◐ |
| TooltipXButton | ⬜ | ◐ |
| UploadZoneInput | ⬜ | ◐ |

Задачи по атомам: DropdownDesktop (TRI-189),
ImageGalleryExtendedMain ([TRI-206](https://linear.app/triplex-next/issue/TRI-206)),
ImageGalleryExtendedNav ([TRI-207](https://linear.app/triplex-next/issue/TRI-207)),
ImageGalleryExtendedPageIndicators ([TRI-208](https://linear.app/triplex-next/issue/TRI-208)),
ImageGalleryExtendedThumbnails ([TRI-210](https://linear.app/triplex-next/issue/TRI-210)),
FormFieldClear (TRI-196),
FormFieldInput ([TRI-197](https://linear.app/triplex-next/issue/TRI-197)),
FormFieldLabel ([TRI-199](https://linear.app/triplex-next/issue/TRI-199)),
FormFieldPrefix ([TRI-201](https://linear.app/triplex-next/issue/TRI-201)),
FormFieldTarget ([TRI-203](https://linear.app/triplex-next/issue/TRI-203)).

FormFieldMaskedInput — [TRI-198](https://linear.app/triplex-next/issue/TRI-198),
FormFieldPostfix — [TRI-200](https://linear.app/triplex-next/issue/TRI-200),
IslandWidgetExtraFooter — [TRI-211](https://linear.app/triplex-next/issue/TRI-211),
IslandWidgetWrapper — [TRI-216](https://linear.app/triplex-next/issue/TRI-216).

### Фаза 2: MCP-сервер для потребителей (в разработке)
Цель: AI-агенты, использующие дизайн-систему в своих проектах, смогут получать
документацию компонентов через MCP без чтения файлов репозитория.

Репозиторий: [`@sberbusiness/triplex-next-mcp-server`](https://github.com/SberBusiness/triplex-next-mcp-server)
(собственный ROADMAP в корне того репо).

- [x] Разработать MCP-сервер на основе `{Component}-ai.md` файлов (каркас + базовые tools)
- [x] Инструменты: `list_components()`, `get_component(name)`, `get_tokens(component)`
- [x] Скрипт генерации `mcp-data.json` в triplex-next (`scripts/generateMcpData.ts`, npm: `generateMcpData`)
- [x] Публикация bundle как GitHub Release asset (`.github/workflows/release.yml`)
- [x] Beta-публикация npm-пакета `@sberbusiness/triplex-next-mcp-server`
- [x] Автоматизация обновления bundle на релиз библиотеки (workflow `sync-bundle.yml` в репозитории mcp-server)
- [x] Дизайн-токены в bundle: секция `tokens` из TS-дерева (`schemaVersion: 2`) — пути
      `{Группа}.{Токен}`, значения светлой и тёмной темы, ссылки на палитру
- [ ] Stable-релиз npm-пакета (после стабилизации API tools)
- [ ] Расширенные tools: `search_components`, `get_props`, `get_invariants`, `get_release_notes`, MCP Prompts/Resources и др. — отслеживается в собственном ROADMAP репозитория mcp-server

**Как это работает:**
1. На релиз triplex-next workflow генерирует `mcp-data-<версия>.json` (плоский JSON
   со всеми `*-ai.md`, `docs/ai/*.md`, release notes в поле `raw` и секцией
   `tokens` с деревом дизайн-токенов) и прикладывает
   к GitHub Release. Только для `1.*`: документация в `0.*` идентична, а два
   одинаковых бандла сделали бы неоднозначным выбор источника.
2. `fetch-bundle.ts` в mcp-server скачивает asset и раскладывает в дерево
   `bundle/{components,guides,release-notes}/` + `bundle/manifest.json`.
3. MCP-сервер на старте читает manifest и парсит нужные файлы через gray-matter.

Шаг 2 автоматизирован **на стороне mcp-server**: workflow `sync-bundle.yml`
по расписанию сверяет `bundle/manifest.json.triplexVersion` с последним
релизом triplex-next и при расхождении открывает PR с обновлённым bundle.
Pull-модель выбрана намеренно — triplex-next публичный, его релизы читаются
без авторизации, тогда как push-триггер потребовал бы хранить в публичном
репозитории токен к приватному mcp-server.

Bundle всегда разворачивается с флагом `--merge`: пока Phase 1 не закрыта,
компоненты без `*-ai.md` приходят с `raw: null`, и прогон без флага стёр бы
уже накопленную документацию (в том числе унаследованную от старого формата
`*-AI.md`). Отказ от флага требует проверки полноты публичной документации вместе с
выборкой компонентов в bundle: сборщик сейчас создаёт fallback и для служебных
каталогов. Наличие такого fallback само по себе не означает, что внутреннему
компоненту нужен отдельный `*-ai.md`.

**Заметка:** Все `{Component}-ai.md` файлы содержат YAML frontmatter с machine-readable метаданными —
mcp-server не требует изменений в формате, достаточно держать `docs/ai/template-ai.md` консистентным.

Сценарии работы агента и минимальный контекст — см. `docs/ai/CONTEXT.md` и `CLAUDE.md`.
