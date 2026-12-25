# Производительность Triplex-Next

[Методика и команды](performance-review.md) · [Результаты пилота](performance/pilot.md) · [План следующих ревью](performance/plan.md)

Реестр учитывает публичные пути из barrel компонентов. В нём 104 каталога,
288 имён верхнего уровня и 255 путей к вложенным частям. У одной реализации
могут быть разные имена, например `TreeView.Node` и `TreeViewNode`.
Счётчик путей не равен количеству независимых компонентов.

В [ROADMAP](ROADMAP.md) 143 основные строки и 93 части. Там некоторые обёртки
опущены, а отдельные реализации учтены по внутреннему имени. Например,
`LightBoxClose` здесь доступен как `LightBox.Controls.Close`, а внутренний
`PullerInner` проверяется через шторку и отдельного публичного пути не имеет.

«Проверен» означает, что для перечисленных путей зафиксированы сценарий и выводы.
Статус относится к указанному сценарию. Остальные части того же семейства остаются
открытыми. Для начатого ревью используй «В работе». При разделении строк сохраняй
все имена ровно по одному разу. Проверка — `node --import tsx scripts/perf/inventory.ts`.

| Каталог | Публичные пути | Статус | Сценарий и отчёт |
|---|---|---|---|
| Alert | AlertContext, AlertProcess, AlertProcess.Spoiler | Не проверен | — |
| Amount | Amount | Не проверен | — |
| AmountField | AmountField | Не проверен | — |
| Avatar | Avatar | Не проверен | — |
| Badge | Badge, Badge.Dot, BadgeGroup | Не проверен | — |
| Body | Body | Не проверен | — |
| Button | Button | Проверен | [Пилот](performance/pilot.md#button) · [До и после оптимизации](performance/button.md) |
| Button | ButtonDropdown, ButtonDropdownExtended, ButtonDropdownExtended.Dropdown, ButtonDropdownExtended.DropdownList, ButtonDropdownExtended.DropdownList.Item, ButtonIcon | Не проверен | — |
| Calendar | Calendar | Не проверен | — |
| Card | CardAction, CardAction.Content, CardAction.Content.Body, CardAction.Content.Footer, CardAction.Content.Header, CardAction.Media, CardStatic, CardStatic.Content | Не проверен | — |
| Card | CardStatic.Content.Body, CardStatic.Content.Footer, CardStatic.Content.Header, CardStatic.Media | Не проверен | — |
| Carousel | Carousel, Carousel.Indicators, Carousel.Item, Carousel.NextButton, Carousel.PrevButton, Carousel.Track, Carousel.Viewport | Не проверен | — |
| CarouselExtended | CarouselExtended | Не проверен | — |
| Checkbox | Checkbox, CheckboxXGroup, CheckboxYGroup | Не проверен | — |
| CheckboxTree | CheckboxTree | Не проверен | — |
| CheckboxTreeExtended | CheckboxTreeExtended, CheckboxTreeExtended.Checkbox, CheckboxTreeExtended.Node, CheckboxTreeExtendedNode | Не проверен | — |
| Chip | Chip, ChipClearButton, ChipDatePicker, ChipDatePickerTarget, ChipDropdownArrow, ChipIcon, ChipMonthYearPicker, ChipMonthYearPickerTarget, ChipMultiselect, ChipOptions | Не проверен | — |
| Chip | ChipSelect, ChipSelectTarget, ChipSort, ChipSuggest, ChipSuggestTarget | Не проверен | — |
| ChipGroup | ChipGroup | Не проверен | — |
| Col | Col | Не проверен | — |
| CollapsibleTree | CollapsibleTree, CollapsibleTreeNodeHeader, CollapsibleTreeNodeLabel | Не проверен | — |
| CollapsibleTreeExtended | CollapsibleTreeExtended, CollapsibleTreeExtended.Node, CollapsibleTreeExtendedNode | Не проверен | — |
| Confirm | Confirm, Confirm.Close, Confirm.Content, Confirm.Content.SubTitle, Confirm.Content.Title, Confirm.Controls | Не проверен | — |
| DateField | DateField | Не проверен | — |
| DatePickerExtended | DatePickerExtended | Не проверен | — |
| DateRange | DateRange | Не проверен | — |
| Divider | Divider | Не проверен | — |
| DocumentNumberEdit | DocumentNumberEdit | Не проверен | — |
| Dropdown | DropdownDesktop, DropdownList, DropdownList.Item, DropdownListItem | Проверен | [SuggestField](performance/pilot.md#suggestfield) |
| Dropdown | Dropdown | Не проверен | — |
| Ellipsis | Ellipsis | Не проверен | — |
| EmptyView | EmptyView | Не проверен | — |
| ExpandAnimation | ExpandAnimation | Не проверен | — |
| Footer | Footer, Footer.Description, Footer.Description.Content, Footer.Description.Controls, FooterDescription, FooterDescription.Content, FooterDescription.Controls | Не проверен | — |
| Footer | FooterDescriptionContent, FooterDescriptionControls | Не проверен | — |
| FormField | FormField, FormFieldClear, FormFieldCounter, FormFieldDescription, FormFieldInput, FormFieldLabel, FormFieldMaskedInput, FormFieldPostfix, FormFieldPrefix, FormFieldTarget | Не проверен | — |
| FormField | FormFieldTextarea | Не проверен | — |
| FormGroup | FormGroup | Не проверен | — |
| Gap | Gap | Не проверен | — |
| Header | Header, Header.LayoutSidebar, Header.LayoutSidebar.Content, Header.LayoutSidebar.Sidebar, Header.Subhead, Header.Tabs, Header.Tabs.Content, Header.Tabs.Controls, Header.Title | Не проверен | — |
| Header | Header.Title.Content, Header.Title.Controls, HeaderLayoutSidebar, HeaderLayoutSidebar.Content, HeaderLayoutSidebar.Sidebar, HeaderLayoutSidebarContent | Не проверен | — |
| Header | HeaderLayoutSidebarSidebar, HeaderSubheader, HeaderTabs, HeaderTabs.Content, HeaderTabs.Controls, HeaderTabsContent, HeaderTabsControls, HeaderTitle, HeaderTitle.Content | Не проверен | — |
| Header | HeaderTitle.Controls, HeaderTitleContent, HeaderTitleControls | Не проверен | — |
| HelpBox | HelpBox | Не проверен | — |
| IconWrapper | IconWrapper | Не проверен | — |
| ImageGallery | ImageGallery | Не проверен | — |
| ImageGalleryExtended | ImageGalleryExtended, ImageGalleryExtended.Arrow, ImageGalleryExtended.Main, ImageGalleryExtended.Nav, ImageGalleryExtended.PageIndicators, ImageGalleryExtended.Thumb | Не проверен | — |
| ImageGalleryExtended | ImageGalleryExtended.Thumbnails, ImageGalleryExtendedArrow, ImageGalleryExtendedMain, ImageGalleryExtendedNav, ImageGalleryExtendedPageIndicators, ImageGalleryExtendedThumb | Не проверен | — |
| ImageGalleryExtended | ImageGalleryExtendedThumbnails | Не проверен | — |
| Island | Island, Island.Body, Island.Footer, Island.Header, Island.Header.Description, Island.Header.Title, IslandBody, IslandFooter, IslandHeader, IslandHeader.Description | Не проверен | — |
| Island | IslandHeader.Title, IslandHeaderDescription, IslandHeaderTitle | Не проверен | — |
| IslandAccordion | IslandAccordion, IslandAccordion.Item, IslandAccordion.Item.Content, IslandAccordion.Item.Footer, IslandAccordionContent, IslandAccordionFooter, IslandAccordionItem | Не проверен | — |
| IslandAccordion | IslandAccordionItem.Content, IslandAccordionItem.Footer | Не проверен | — |
| IslandWidget | IslandWidget, IslandWidget.Body, IslandWidget.ExtraFooter, IslandWidget.Footer, IslandWidget.Footer.Content, IslandWidget.Footer.Controls, IslandWidget.Header | Не проверен | — |
| IslandWidget | IslandWidget.Header.Controls, IslandWidget.Header.Description, IslandWidget.Header.Title, IslandWidgetBody, IslandWidgetFooter, IslandWidgetFooter.Content | Не проверен | — |
| IslandWidget | IslandWidgetFooter.Controls, IslandWidgetHeader, IslandWidgetHeader.Controls, IslandWidgetHeader.Description, IslandWidgetHeader.Title, IslandWidgetHeaderContent | Не проверен | — |
| IslandWidget | IslandWidgetHeaderDescription, IslandWidgetWrapper | Не проверен | — |
| KeyDownListener | ComposedKeyDownListener, KeyDownListener | Не проверен | — |
| LightBox | LightBox, LightBox.Content, LightBox.Controls, LightBox.Controls.Close, LightBox.Controls.Next, LightBox.Controls.Prev, LightBox.LeftSidebar, LightBox.RightSidebar | Не проверен | — |
| LightBox | LightBox.SideOverlay, LightBox.SideOverlay.CloseDesktop, LightBox.SideOverlay.CloseMobile, LightBox.TopOverlay, LightBoxSideOverlay, LightBoxSideOverlay.CloseDesktop | Не проверен | — |
| LightBox | LightBoxSideOverlay.CloseMobile | Не проверен | — |
| Link | Link | Не проверен | — |
| List | List, ListActionItem, ListEmptyState, ListItem, ListItemContent, ListItemControls, ListItemControlsButton, ListItemControlsButtonDropdown, ListItemLoading, ListItemSelectable | Не проверен | — |
| List | ListItemTailLeft, ListItemTailRight, ListSortable, ListSortableItem, ListSortableItem.Target, ListSortableItemControls, ListSortableItemTarget, ListTableItem | Не проверен | — |
| ListMaster | ListMaster, ListMaster.Body, ListMaster.ChipGroup, ListMaster.Footer, ListMaster.FooterControls, ListMaster.FooterDescription, ListMaster.Header, ListMaster.SelectionControls | Не проверен | — |
| ListMaster | ListMasterBody, ListMasterChipGroup, ListMasterFooter, ListMasterFooterControls, ListMasterFooterDescription, ListMasterHeader, SelectionControls | Не проверен | — |
| Loader | LoaderMiddle, LoaderSmall | Не проверен | — |
| LoaderScreen | LoaderScreen | Не проверен | — |
| Marker | Marker | Не проверен | — |
| MarkerStatus | MarkerStatus | Не проверен | — |
| MaskedField | MaskedField | Не проверен | — |
| MediaWidth | MediaBetweenWidth, MediaMaxWidth, MediaMinWidth, MediaWidth | Не проверен | — |
| MobileView | MobileView | Не проверен | — |
| ModalWindow | ModalWindow, ModalWindowBody, ModalWindowClose, ModalWindowContent, ModalWindowFooter, ModalWindowFooter.Description, ModalWindowFooter.Description.Content | Не проверен | — |
| ModalWindow | ModalWindowFooter.Description.Controls, ModalWindowHeader, ModalWindowHeader.Title, ModalWindowHeader.Title.Content, ModalWindowHeader.Title.Controls, ModalWindowViewManager | Не проверен | — |
| MonthYearField | MonthYearField | Не проверен | — |
| MonthYearRange | MonthYearRange | Не проверен | — |
| MultiselectField | MultiselectField, MultiselectField.Dropdown, MultiselectField.Dropdown.Content, MultiselectField.Dropdown.Footer, MultiselectField.Dropdown.Header, MultiselectField.Target | Не проверен | — |
| Notification | Notification, Notification.Body, Notification.Body.Content, Notification.Body.Footer, Notification.Body.Header, Notification.Body.List, Notification.Close, Notification.Icon | Не проверен | — |
| Notification | Notification.Time, NotificationGrouped | Не проверен | — |
| NumberField | NumberField | Не проверен | — |
| OrderedList | OrderedList, OrderedList.Item, OrderedListItem | Не проверен | — |
| Overlay | Overlay, Overlay.Mask, Overlay.Panel, OverlayBase, OverlayMask, OverlayPanel | Не проверен | — |
| Page | BodyPage, FooterPage, FooterPage.Description, FooterPage.Description.Content, FooterPage.Description.Controls, HeaderPage, HeaderPage.LayoutSidebar | Не проверен | — |
| Page | HeaderPage.LayoutSidebar.Content, HeaderPage.LayoutSidebar.Sidebar, HeaderPage.Subhead, HeaderPage.Tabs, HeaderPage.Tabs.Content, HeaderPage.Tabs.Controls, HeaderPage.Title | Не проверен | — |
| Page | HeaderPage.Title.Content, HeaderPage.Title.Controls, Page, Page.Body, Page.Footer, Page.Footer.Description, Page.Footer.Description.Content, Page.Footer.Description.Controls | Не проверен | — |
| Page | Page.Header, Page.Header.LayoutSidebar, Page.Header.LayoutSidebar.Content, Page.Header.LayoutSidebar.Sidebar, Page.Header.Subhead, Page.Header.Tabs, Page.Header.Tabs.Content | Не проверен | — |
| Page | Page.Header.Tabs.Controls, Page.Header.Title, Page.Header.Title.Content, Page.Header.Title.Controls | Не проверен | — |
| PageIndicators | PageIndicators | Не проверен | — |
| Pagination | Pagination, PaginationExtended, PaginationNavigation, PaginationNavigationButton, PaginationNavigationExtended, PaginationNavigationExtendedItem, PaginationPageButton | Не проверен | — |
| Pagination | PaginationPageEllipsis, PaginationSelect | Не проверен | — |
| Portal | Portal | Не проверен | — |
| Puller | Puller, PullerBody, PullerClose, PullerFooter, PullerHeader, PullerInput, PullerList, PullerListItem, PullerLoader, PullerMaskedInput | Не проверен | — |
| Radio | Radio, RadioXGroup, RadioYGroup | Не проверен | — |
| Row | Row | Не проверен | — |
| SegmentedControl | SegmentedControl, SegmentedControl.Segment, SegmentedControlSegment | Не проверен | — |
| SelectExtendedField | SelectExtendedField, SelectExtendedField.Dropdown, SelectExtendedField.Dropdown.List, SelectExtendedField.Dropdown.List.Item, SelectExtendedField.Target | Не проверен | — |
| SelectExtendedField | SelectExtendedFieldDropdown, SelectExtendedFieldDropdown.List, SelectExtendedFieldDropdown.List.Item, SelectExtendedFieldTarget | Не проверен | — |
| SelectField | SelectField | Не проверен | — |
| Skeleton | Skeleton | Не проверен | — |
| Slider | Slider | Не проверен | — |
| SliderExtended | SliderExtended, SliderExtended.Dot, SliderExtended.Mark, SliderExtended.Marks, SliderExtended.Rail, SliderExtended.Tooltip, SliderExtended.Track | Не проверен | — |
| SliderRange | SliderRange | Не проверен | — |
| SmallInput | SmallInput | Не проверен | — |
| SmartSpot | SmartSpot | Не проверен | — |
| SMSField | SMSField, SMSField.Input, SMSField.Refresh, SMSField.Submit, SMSField.Tooltip, SMSFieldInput, SMSFieldRefresh, SMSFieldSubmit, SMSFieldTooltip | Не проверен | — |
| Spoiler | Spoiler | Не проверен | — |
| StatusTracker | StatusTracker, StatusTracker.Body, StatusTracker.Body.Alert, StatusTracker.Body.Status, StatusTracker.Body.StatusGroup, StatusTracker.Footer, StatusTracker.Footer.Button | Не проверен | — |
| StatusTracker | StatusTracker.Footer.Description, StatusTracker.Header, StatusTracker.Header.Description, StatusTracker.Header.Sum, StatusTracker.Header.Title, StatusTracker.Media | Не проверен | — |
| StatusTracker | StatusTrackerBody, StatusTrackerBody.Alert, StatusTrackerBody.Status, StatusTrackerBody.StatusGroup, StatusTrackerButton, StatusTrackerDescription, StatusTrackerFooter | Не проверен | — |
| StatusTracker | StatusTrackerFooter.Button, StatusTrackerFooter.Description, StatusTrackerHeader, StatusTrackerHeader.Description, StatusTrackerHeader.Sum, StatusTrackerHeader.Title | Не проверен | — |
| StatusTracker | StatusTrackerMedia, StatusTrackerSum, StatusTrackerTitle | Не проверен | — |
| Step | Step | Не проверен | — |
| Stepper | Stepper, Stepper.Step, Stepper.Step.Icon, StepperExtended, StepperExtended.Step, StepperExtended.Step.Icon, StepperStepIcon | Не проверен | — |
| Suggest | Suggest | Не проверен | — |
| SuggestField | SuggestField, SuggestField.Input, SuggestFieldDesktop, SuggestFieldDesktopDropdown, SuggestFieldMobile, SuggestFieldMobileDropdown | Проверен | [SuggestField](performance/pilot.md#suggestfield) |
| SuggestField | SuggestFieldMobileDropdownHint | Не проверен | — |
| SwipeableArea | SwipeableArea | Не проверен | — |
| Table | ChipPanel, ChipPanel.Links, ColumnSettings, ColumnSettings.SortableList, ColumnSettings.SortableList.Item, ColumnSettings.StaticList, ColumnSettings.StaticList.Item | Проверен | [MasterTable](performance/table.md) |
| Table | ColumnSettingsSortableListItem, FilterPanel, MasterTable, MasterTable.ChipPanel, MasterTable.ChipPanel.Links, MasterTable.FilterPanel, MasterTable.NoColumns | Проверен | [MasterTable](performance/table.md) |
| Table | MasterTable.PaginationPanel, MasterTable.TableBasic, MasterTable.TableBasicSettings, MasterTable.TableBasicSettings.Body, MasterTable.TableBasicSettings.ColumnSettings | Проверен | [MasterTable](performance/table.md) |
| Table | MasterTable.TableBasicSettings.ColumnSettings.SortableList, MasterTable.TableBasicSettings.ColumnSettings.SortableList.Item | Проверен | [MasterTable](performance/table.md) |
| Table | MasterTable.TableBasicSettings.ColumnSettings.StaticList, MasterTable.TableBasicSettings.ColumnSettings.StaticList.Item, MasterTable.TableBasicSettings.Footer | Проверен | [MasterTable](performance/table.md) |
| Table | MasterTable.TableBasicSettings.Header, MasterTable.TableFooter, MasterTable.TableFooter.Controls, MasterTable.TableFooter.Summary, MasterTable.TableFooter.Summary.Amount | Проверен | [MasterTable](performance/table.md) |
| Table | MasterTable.TableFooter.Summary.SelectAllButton, MasterTable.TableFooter.Summary.SelectedCount, NoColumns, PaginationPanel, TableBasic, TableBasicSettings | Проверен | [MasterTable](performance/table.md) |
| Table | TableBasicSettings.Body, TableBasicSettings.ColumnSettings, TableBasicSettings.ColumnSettings.SortableList, TableBasicSettings.ColumnSettings.SortableList.Item | Проверен | [MasterTable](performance/table.md) |
| Table | TableBasicSettings.ColumnSettings.StaticList, TableBasicSettings.ColumnSettings.StaticList.Item, TableBasicSettings.Footer, TableBasicSettings.Header, TableFooter | Проверен | [MasterTable](performance/table.md) |
| Table | TableFooter.Controls, TableFooter.Summary, TableFooter.Summary.Amount, TableFooter.Summary.SelectAllButton, TableFooter.Summary.SelectedCount, TableFooterSummaryAmount | Проверен | [MasterTable](performance/table.md) |
| Table | TableFooterSummarySelectAllButton, TableFooterSummarySelectedCount | Проверен | [MasterTable](performance/table.md) |
| Tabs | Tabs | Не проверен | — |
| TabsExtended | TabsExtended, TabsExtended.Content, TabsExtended.Content.DropdownWrapper, TabsExtended.Content.Tab, TabsExtended.Content.TabButton, TabsExtended.Content.TabsWrapper | Не проверен | — |
| TabsExtended | TabsExtendedContent, TabsExtendedContent.DropdownWrapper, TabsExtendedContent.Tab, TabsExtendedContent.TabButton, TabsExtendedContent.TabsWrapper, TabsExtendedDropdownWrapper | Не проверен | — |
| TabsExtended | TabsExtendedTab, TabsExtendedTabButton, TabsExtendedTabsWrapper | Не проверен | — |
| TabsLine | TabsLine, TabsLineDesktop, TabsLineDropdown, TabsLineItem, TabsLineMobile | Не проверен | — |
| Tag | Tag | Не проверен | — |
| TagColor | TagColor | Не проверен | — |
| TagGroup | TagGroup | Не проверен | — |
| TextareaField | TextareaField | Не проверен | — |
| TextField | TextField | Не проверен | — |
| ThemeProvider | ThemeProvider | Проверен | [ThemeProvider](performance/pilot.md#themeprovider) |
| Tooltip | Tooltip, Tooltip.Body, Tooltip.Target | Проверен | [Tooltip](performance/pilot.md#tooltip) |
| Tooltip | Tooltip.Link, Tooltip.MobileHeader, Tooltip.XButton | Не проверен | — |
| TopOverlay | TopOverlay | Не проверен | — |
| TreeView | TreeView, TreeView.Group, TreeView.Node, TreeViewGroup, TreeViewNode, TreeViewNodeWithContext | Проверен | [Пилот](performance/pilot.md#treeview) · [До и после](performance/treeview.md) |
| Triggers | TriggerClickOnKeyDownEvent | Не проверен | — |
| Typography | Caption, CodeText, Text, Title | Не проверен | — |
| UnorderedList | UnorderedList | Не проверен | — |
| UnorderedListExtended | UnorderedListExtended, UnorderedListExtended.Item, UnorderedListExtended.Item.Marker | Не проверен | — |
| UploadZone | UploadZone, UploadZone.Input, UploadZoneInput | Не проверен | — |
| WindowResizeListener | WindowResizeListener | Не проверен | — |
