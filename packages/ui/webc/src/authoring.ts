/** Web Components adapter building blocks for components authored outside Soxa UI. */
export {
	ElementBase,
	defineElement,
	createWebcAdapterContext,
	useAdapter,
	useCollectionAdapter,
	joinBindings,
	bind,
} from './adapter'
export { createWebcElevator } from './adapter/elevator/factory'
export type { ITemplate, TElementClassOf, TElementType, TUpdateListener } from './adapter'

/**
 * Layers of ready components: `setup*` wires the model and `*Template` is the
 * Soxa markup. Pass either to `defineElement` next to an own counterpart.
 */
export { setupButton } from './components/button/setup.component'
export { buttonTemplate } from './components/button/button.template'
export { setupInput } from './components/input/setup.component'
export { inputTemplate } from './components/input/input.template'
export { setupTextarea } from './components/textarea/setup.component'
export { textareaTemplate } from './components/textarea/textarea.template'
export { setupCheckBox } from './components/check-box/setup.component'
export { checkBoxTemplate } from './components/check-box/check-box.template'
export { setupSwitch } from './components/switch/setup.component'
export { switchTemplate } from './components/switch/switch.template'
export { setupToggleButton } from './components/toggle-button/setup.component'
export { toggleButtonTemplate } from './components/toggle-button/toggle-button.template'
export { setupBadge } from './components/badge/setup.component'
export { badgeTemplate } from './components/badge/badge.template'
export { setupIcon } from './components/icon/setup.component'
export { iconTemplate } from './components/icon/icon.template'
export { setupTabs } from './components/tabs/setup.component'
export { tabsTemplate } from './components/tabs/tabs.template'
export { setupTabsItem } from './components/tabs/item/setup.component'
export { tabsItemTemplate } from './components/tabs/item/tabs-item.template'
export { setupTabsContent } from './components/tabs/content/setup.component'
export { tabsContentTemplate } from './components/tabs/content/tabs-content.template'
export { setupListBox } from './components/list-box/setup.component'
export { listBoxTemplate } from './components/list-box/list-box.template'
export { setupListBoxItem } from './components/list-box/item/setup.component'
export { listBoxItemTemplate } from './components/list-box/item/list-box-item.template'
export { setupListBoxGroup } from './components/list-box/group/setup.component'
export { listBoxGroupTemplate } from './components/list-box/group/list-box-group.template'
export { setupListBoxSeparator } from './components/list-box/separator/setup.component'
export { listBoxSeparatorTemplate } from './components/list-box/separator/list-box-separator.template'
export { setupMenu } from './components/menu/setup.component'
export { menuTemplate } from './components/menu/menu.template'
export { setupMenuItem } from './components/menu/item/setup.component'
export { menuItemTemplate } from './components/menu/item/menu-item.template'
export { setupMenuCheckboxItem } from './components/menu/checkbox-item/setup.component'
export { menuCheckboxItemTemplate } from './components/menu/checkbox-item/menu-checkbox-item.template'
export { setupMenuRadioItem } from './components/menu/radio-item/setup.component'
export { menuRadioItemTemplate } from './components/menu/radio-item/menu-radio-item.template'
export { setupMenuSubmenu } from './components/menu/submenu/setup.component'
export { menuSubmenuTemplate } from './components/menu/submenu/menu-submenu.template'
export { setupMenuPopoverItem } from './components/menu/popover-item/setup.component'
export { menuPopoverItemTemplate } from './components/menu/popover-item/menu-popover-item.template'
export { setupMenuGroup } from './components/menu/group/setup.component'
export { menuGroupTemplate } from './components/menu/group/menu-group.template'
export { setupMenuRadioGroup } from './components/menu/radio-group/setup.component'
export { menuRadioGroupTemplate } from './components/menu/radio-group/menu-radio-group.template'
export { setupMenuSeparator } from './components/menu/separator/setup.component'
export { menuSeparatorTemplate } from './components/menu/separator/menu-separator.template'
export { setupTags } from './components/tags/setup.component'
export { tagsTemplate } from './components/tags/tags.template'
export { setupTagsItem } from './components/tags/item/setup.component'
export { tagsItemTemplate } from './components/tags/item/tags-item.template'
export { setupRadioGroup } from './components/radio-group/setup.component'
export { radioGroupTemplate } from './components/radio-group/radio-group.template'
export { setupRadioGroupItem } from './components/radio-group/item/setup.component'
export { radioGroupItemTemplate } from './components/radio-group/item/radio-group-item.template'
export { setupSelect } from './components/select/setup.component'
export { selectTemplate } from './components/select/select.template'
export { setupSelectItem } from './components/select/item/setup.component'
export { selectItemTemplate } from './components/select/item/select-item.template'
export { setupSelectGroup } from './components/select/group/setup.component'
export { selectGroupTemplate } from './components/select/group/select-group.template'
export { setupSelectSeparator } from './components/select/separator/setup.component'
export { selectSeparatorTemplate } from './components/select/separator/select-separator.template'
export { setupTable } from './components/table/setup.component'
export { tableTemplate } from './components/table/table.template'
export { setupTableColumn } from './components/table/column/setup.component'
export { tableColumnTemplate } from './components/table/column/table-column.template'
export { setupTableRow } from './components/table/row/setup.component'
export { tableRowTemplate } from './components/table/row/table-row.template'
export { setupFrame } from './components/frame/setup.component'
export { frameTemplate } from './components/frame/frame.template'
export { setupPopover } from './components/popover/setup.component'
export { popoverTemplate } from './components/popover/popover.template'
export { setupTooltip } from './components/tooltip/setup.component'
export { tooltipTemplate } from './components/tooltip/tooltip.template'
export { setupDialog } from './components/dialog/setup.component'
export { dialogTemplate } from './components/dialog/dialog.template'
export { setupDrawer } from './components/drawer/setup.component'
export { drawerTemplate } from './components/drawer/drawer.template'
export { setupAccordion } from './components/accordion/setup.component'
export { accordionTemplate } from './components/accordion/accordion.template'
export { setupAccordionItem } from './components/accordion/item/setup.component'
export { accordionItemTemplate } from './components/accordion/item/accordion-item.template'

export { setupBreadcrumbs } from './components/breadcrumbs/setup.component'
export { breadcrumbsTemplate } from './components/breadcrumbs/breadcrumbs.template'
export { setupBreadcrumbsItem } from './components/breadcrumbs/item/setup.component'
export { breadcrumbsItemTemplate } from './components/breadcrumbs/item/breadcrumbs-item.template'
export { setupCalendar } from './components/calendar/setup.component'
export { calendarTemplate } from './components/calendar/calendar.template'
export { setupCalendarItem } from './components/calendar/item/setup.component'
export { calendarItemTemplate } from './components/calendar/item/calendar-item.template'
export { setupPagination } from './components/pagination/setup.component'
export { paginationTemplate } from './components/pagination/pagination.template'
export { setupToggleGroup } from './components/toggle-group/setup.component'
export { toggleGroupTemplate } from './components/toggle-group/toggle-group.template'
export { setupToggleGroupItem } from './components/toggle-group/item/setup.component'
export { toggleGroupItemTemplate } from './components/toggle-group/item/toggle-group-item.template'

export { setupStepper } from './components/stepper/setup.component'
export { stepperTemplate } from './components/stepper/stepper.template'
export { setupStepperItem } from './components/stepper/item/setup.component'
export { stepperItemTemplate } from './components/stepper/item/stepper-item.template'
export { setupStepperContent } from './components/stepper/content/setup.component'
export { stepperContentTemplate } from './components/stepper/content/stepper-content.template'
export { setupToasts } from './components/toasts/setup.component'
export { toastsTemplate } from './components/toasts/toasts.template'
export { setupTree } from './components/tree/setup.component'
export { treeTemplate } from './components/tree/tree.template'

export { alertDialogRootSpec, setupAlertDialog } from './components/alert-dialog/setup.component'
export { alertDialogTemplate } from './components/alert-dialog/alert-dialog.template'
export { datePickerRootSpec, setupDatePicker } from './components/date-picker/setup.component'
export { datePickerTemplate } from './components/date-picker/date-picker.template'
export { guideRootSpec, setupGuide } from './components/guide/setup.component'
export { guideTemplate } from './components/guide/guide.template'

export { setupField } from './components/field/setup.component'
export { fieldTemplate } from './components/field/field.template'

export { setupLabel } from './components/label/setup.component'
export { labelTemplate } from './components/label/label.template'

export { setupDateInput } from './components/date-input/setup.component'
export { dateInputTemplate } from './components/date-input/date-input.template'

export { setupNumberInput } from './components/number-input/setup.component'
export { numberInputTemplate } from './components/number-input/number-input.template'

export { setupSlider } from './components/slider/setup.component'
export { sliderTemplate } from './components/slider/slider.template'

export { setupRating } from './components/rating/setup.component'
export { ratingTemplate } from './components/rating/rating.template'

export { setupFileUpload } from './components/file-upload/setup.component'
export { fileUploadTemplate } from './components/file-upload/file-upload.template'

export { setupProgressLinear } from './components/progress-linear/setup.component'
export { progressLinearTemplate } from './components/progress-linear/progress-linear.template'

export { setupProgressSpinner } from './components/progress-spinner/setup.component'
export { progressSpinnerTemplate } from './components/progress-spinner/progress-spinner.template'

export { setupSkeleton } from './components/skeleton/setup.component'
export { skeletonTemplate } from './components/skeleton/skeleton.template'

export { setupSeparator } from './components/separator/setup.component'
export { separatorTemplate } from './components/separator/separator.template'

export { setupAlert } from './components/alert/setup.component'
export { alertTemplate } from './components/alert/alert.template'

export { setupAvatar } from './components/avatar/setup.component'
export { avatarTemplate } from './components/avatar/avatar.template'

export { setupAvatarGroup } from './components/avatar/group/setup.component'
export { avatarGroupTemplate } from './components/avatar/group/avatar-group.template'

export { setupCodeBlock } from './components/code-block/setup.component'
export { codeBlockTemplate } from './components/code-block/code-block.template'

export { setupScroller } from './components/scroller/setup.component'
export { scrollerTemplate } from './components/scroller/scroller.template'

export { setupSidebar } from './components/sidebar/setup.component'
export { sidebarTemplate } from './components/sidebar/sidebar.template'

export { setupSidebarItem } from './components/sidebar/item/setup.component'
export { sidebarItemTemplate } from './components/sidebar/item/sidebar-item.template'

export { setupSplitter } from './components/splitter/setup.component'
export { splitterTemplate } from './components/splitter/splitter.template'

export { setupSplitterPanel } from './components/splitter/panel/setup.component'
export { splitterPanelTemplate } from './components/splitter/panel/splitter-panel.template'

export { setupSplitterHandle } from './components/splitter/handle/setup.component'
export { splitterHandleTemplate } from './components/splitter/handle/splitter-handle.template'

export { setupVirtual } from './components/virtual/setup.component'
export { virtualTemplate } from './components/virtual/virtual.template'

export { setupPinInput } from './components/pin-input/setup.component'
export { pinInputTemplate } from './components/pin-input/pin-input.template'
