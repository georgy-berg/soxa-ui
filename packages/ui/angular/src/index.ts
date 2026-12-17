/** Application API. Assembly helpers stay inside the adapter. */

export {
	TComponentComponent,
	TComponentViewComponent,
	TButtonComponent,
	TItemRowComponent,
	TIconComponent,
	TLabelComponent,
	TFieldComponent,
	TProgressSpinnerComponent,
	TProgressLinearComponent,
	TSkeletonComponent,
	TFrameComponent,
	TPopoverComponent,
	TTooltipComponent,
	TMenuComponent,
	TMenuItemComponent,
	TMenuCheckboxItemComponent,
	TMenuRadioItemComponent,
	TMenuRadioGroupComponent,
	TMenuGroupComponent,
	TMenuSeparatorComponent,
	TMenuSubmenuComponent,
	TMenuPopoverItemComponent,
	TDialogComponent,
	TAlertDialogComponent,
	TDrawerComponent,
	TToastsComponent,
	TInputComponent,
	TPinInputComponent,
	TNumberInputComponent,
	TTextareaComponent,
	TDateInputComponent,
	TCheckBoxComponent,
	TSwitchComponent,
	TSliderComponent,
	TRatingComponent,
	TListBoxComponent,
	TListBoxItemComponent,
	TListBoxGroupComponent,
	TTagsComponent,
	TTagsItemComponent,
	TSelectComponent,
	TSelectItemComponent,
	TSelectGroupComponent,
	TRadioGroupComponent,
	TRadioGroupItemComponent,
	TTabsComponent,
	TTabsItemComponent,
	TTabsContentComponent,
	TAccordionComponent,
	TAccordionItemComponent,
	TPaginationComponent,
	TCalendarComponent,
	TCalendarItemComponent,
	TDatePickerComponent,
	TScrollerComponent,
	TTableComponent,
	TTableColumnComponent,
	TTableRowComponent,
	TVirtualComponent,
	TDragAndDropComponent,
} from './components'

export { AttributesDirective, TextPipe, SlotDirective, ɵSubtreeDirective } from './adapter/runtime'

export { LocaleProviderDirective } from './adapter/locale/locale-provider.directive'

export { provideAttrs } from './adapter/attrs/provide'

export { useToasts } from './adapter/toasts/useToasts'

export { RoleIconDirective } from './adapter/common/role-icon.directive'

export type { TToastRender } from './adapter/toasts/render'

// Host directives must be reachable from the package entry for Angular AOT.
export { ValueAccessorDirective as ɵValueAccessorDirective } from './adapter/runtime/value-accessor.directive'

export { TBreadcrumbsComponent, TBreadcrumbsItemComponent } from './components/breadcrumbs'

export { TBadgeComponent } from './components/badge'

export { TToggleButtonComponent } from './components/toggle-button'
export { TToggleGroupComponent, TToggleGroupItemComponent } from './components/toggle-group'
export { TCodeBlockComponent } from './components/code-block'

export { TAlertComponent } from './components/alert'
export { TAvatarComponent, TAvatarGroupComponent } from './components/avatar'
export { TSeparatorComponent } from './components/separator'

export type { ICollectionInitialSource, ICollectionInitialPanel } from '@soxa-ui/plugins'
export { TSelectSeparatorComponent } from './components/select/separator'
export { TListBoxSeparatorComponent } from './components/list-box/separator'

export { TFileUploadComponent } from './components/file-upload'

export {
	TSidebarComponent,
	TSidebarExpandedOnlyDirective,
	TSidebarItemComponent,
} from './components/sidebar'
export {
	TSplitterComponent,
	TSplitterPanelComponent,
	TSplitterHandleComponent,
} from './components/splitter'
export { TGuideComponent } from './components/guide'

export {
	TStepperComponent,
	TStepperItemComponent,
	TStepperContentComponent,
} from './components/stepper'
export { TTreeComponent } from './components/tree'

// Secondary entry points reuse this runtime instead of bundling another copy.
export {
	createAngularAdapterContext as ɵcreateAngularAdapterContext,
	joinBindings as ɵjoinBindings,
	TComponentBase as ɵTComponentBase,
	useAdapter as ɵuseAdapter,
	useCollectionAdapter as ɵuseCollectionAdapter,
	type TBinding as ɵTBinding,
	type TBindingState as ɵTBindingState,
	type TCollectionBinding as ɵTCollectionBinding,
	type TInputValue as ɵTInputValue,
	type TModelEmitter as ɵTModelEmitter,
	type TOutputEmitter as ɵTOutputEmitter,
	type TOutputOf as ɵTOutputOf,
	type TRootSet as ɵTRootSet,
	type TRootSpec as ɵTRootSpec,
	type TRootTeleport as ɵTRootTeleport,
	type TSetup as ɵTSetup,
	type TTemplateRef as ɵTTemplateRef,
	provideElevator as ɵprovideElevator,
	AngularElevatorFactory as ɵAngularElevatorFactory,
} from './adapter'

export { TButtonSurface as ɵTButtonSurface } from './generated/button.metadata'
export { TInputSurface as ɵTInputSurface } from './generated/input.metadata'
export { TTextareaSurface as ɵTTextareaSurface } from './generated/textarea.metadata'
export { TCheckBoxSurface as ɵTCheckBoxSurface } from './generated/check-box.metadata'
export { TSwitchSurface as ɵTSwitchSurface } from './generated/switch.metadata'
export { TToggleButtonSurface as ɵTToggleButtonSurface } from './generated/toggle-button.metadata'
export { TBadgeSurface as ɵTBadgeSurface } from './generated/badge.metadata'
export { TIconSurface as ɵTIconSurface } from './generated/icon.metadata'
export { TFrameSurface as ɵTFrameSurface } from './generated/frame.metadata'
export { TPopoverSurface as ɵTPopoverSurface } from './generated/popover.metadata'
export { TTooltipSurface as ɵTTooltipSurface } from './generated/tooltip.metadata'
export { TDialogSurface as ɵTDialogSurface } from './generated/dialog.metadata'
export { TDrawerSurface as ɵTDrawerSurface } from './generated/drawer.metadata'
export { TTabsSurface as ɵTTabsSurface } from './generated/tabs.metadata'
export { TTabsItemSurface as ɵTTabsItemSurface } from './generated/tabs-item.metadata'
export { TTabsContentSurface as ɵTTabsContentSurface } from './generated/tabs-content.metadata'
export { TListBoxSurface as ɵTListBoxSurface } from './generated/list-box.metadata'
export { TListBoxItemSurface as ɵTListBoxItemSurface } from './generated/list-box-item.metadata'
export { TListBoxGroupSurface as ɵTListBoxGroupSurface } from './generated/list-box-group.metadata'
export { TListBoxSeparatorSurface as ɵTListBoxSeparatorSurface } from './generated/list-box-separator.metadata'
export { TMenuSurface as ɵTMenuSurface } from './generated/menu.metadata'
export { TMenuItemSurface as ɵTMenuItemSurface } from './generated/menu-item.metadata'
export { TMenuCheckboxItemSurface as ɵTMenuCheckboxItemSurface } from './generated/menu-checkbox-item.metadata'
export { TMenuRadioItemSurface as ɵTMenuRadioItemSurface } from './generated/menu-radio-item.metadata'
export { TMenuSubmenuSurface as ɵTMenuSubmenuSurface } from './generated/menu-submenu.metadata'
export { TMenuPopoverItemSurface as ɵTMenuPopoverItemSurface } from './generated/menu-popover-item.metadata'
export { TMenuGroupSurface as ɵTMenuGroupSurface } from './generated/menu-group.metadata'
export { TMenuRadioGroupSurface as ɵTMenuRadioGroupSurface } from './generated/menu-radio-group.metadata'
export { TMenuSeparatorSurface as ɵTMenuSeparatorSurface } from './generated/menu-separator.metadata'
export { TTagsSurface as ɵTTagsSurface } from './generated/tags.metadata'
export { TTagsItemSurface as ɵTTagsItemSurface } from './generated/tags-item.metadata'
export { TRadioGroupSurface as ɵTRadioGroupSurface } from './generated/radio-group.metadata'
export { TRadioGroupItemSurface as ɵTRadioGroupItemSurface } from './generated/radio-group-item.metadata'
export { TSelectSurface as ɵTSelectSurface } from './generated/select.metadata'
export { TSelectItemSurface as ɵTSelectItemSurface } from './generated/select-item.metadata'
export { TSelectGroupSurface as ɵTSelectGroupSurface } from './generated/select-group.metadata'
export { TSelectSeparatorSurface as ɵTSelectSeparatorSurface } from './generated/select-separator.metadata'
export { TTableSurface as ɵTTableSurface } from './generated/table.metadata'
export { TTableColumnSurface as ɵTTableColumnSurface } from './generated/table-column.metadata'
export { TTableRowSurface as ɵTTableRowSurface } from './generated/table-row.metadata'
export { TAccordionSurface as ɵTAccordionSurface } from './generated/accordion.metadata'
export { TAccordionItemSurface as ɵTAccordionItemSurface } from './generated/accordion-item.metadata'
export { setupButton as ɵsetupButton } from './components/button/setup.component'
export { setupInput as ɵsetupInput } from './components/input/setup.component'
export { setupTextarea as ɵsetupTextarea } from './components/textarea/setup.component'
export { setupCheckBox as ɵsetupCheckBox } from './components/check-box/setup.component'
export { setupSwitch as ɵsetupSwitch } from './components/switch/setup.component'
export { setupToggleButton as ɵsetupToggleButton } from './components/toggle-button/setup.component'
export { setupBadge as ɵsetupBadge } from './components/badge/setup.component'
export { setupIcon as ɵsetupIcon } from './components/icon/setup.component'
export { setupFrame as ɵsetupFrame } from './components/frame/setup.component'
export { setupPopover as ɵsetupPopover } from './components/popover/setup.component'
export { setupTooltip as ɵsetupTooltip } from './components/tooltip/setup.component'
export { setupDialog as ɵsetupDialog } from './components/dialog/setup.component'
export { setupDrawer as ɵsetupDrawer } from './components/drawer/setup.component'
export { setupTabs as ɵsetupTabs } from './components/tabs/setup.component'
export { setupTabsItem as ɵsetupTabsItem } from './components/tabs/item/setup.component'
export { setupTabsContent as ɵsetupTabsContent } from './components/tabs/content/setup.component'
export { setupListBox as ɵsetupListBox } from './components/list-box/setup.component'
export { setupListBoxItem as ɵsetupListBoxItem } from './components/list-box/item/setup.component'
export { setupListBoxGroup as ɵsetupListBoxGroup } from './components/list-box/group/setup.component'
export { setupListBoxSeparator as ɵsetupListBoxSeparator } from './components/list-box/separator/setup.component'
export { setupMenu as ɵsetupMenu } from './components/menu/setup.component'
export { setupMenuItem as ɵsetupMenuItem } from './components/menu/item/setup.component'
export { setupMenuCheckboxItem as ɵsetupMenuCheckboxItem } from './components/menu/checkbox-item/setup.component'
export { setupMenuRadioItem as ɵsetupMenuRadioItem } from './components/menu/radio-item/setup.component'
export { setupMenuSubmenu as ɵsetupMenuSubmenu } from './components/menu/submenu/setup.component'
export { setupMenuPopoverItem as ɵsetupMenuPopoverItem } from './components/menu/popover-item/setup.component'
export { setupMenuGroup as ɵsetupMenuGroup } from './components/menu/group/setup.component'
export { setupMenuRadioGroup as ɵsetupMenuRadioGroup } from './components/menu/radio-group/setup.component'
export { setupMenuSeparator as ɵsetupMenuSeparator } from './components/menu/separator/setup.component'
export { setupTags as ɵsetupTags } from './components/tags/setup.component'
export { setupTagsItem as ɵsetupTagsItem } from './components/tags/item/setup.component'
export { TBreadcrumbsSurface as ɵTBreadcrumbsSurface } from './generated/breadcrumbs.metadata'
export { setupBreadcrumbs as ɵsetupBreadcrumbs } from './components/breadcrumbs/setup.component'
export { TBreadcrumbsItemSurface as ɵTBreadcrumbsItemSurface } from './generated/breadcrumbs-item.metadata'
export { setupBreadcrumbsItem as ɵsetupBreadcrumbsItem } from './components/breadcrumbs/item/setup.component'
export { TCalendarSurface as ɵTCalendarSurface } from './generated/calendar.metadata'
export { setupCalendar as ɵsetupCalendar } from './components/calendar/setup.component'
export { TCalendarItemSurface as ɵTCalendarItemSurface } from './generated/calendar-item.metadata'
export { setupCalendarItem as ɵsetupCalendarItem } from './components/calendar/item/setup.component'
export { TPaginationSurface as ɵTPaginationSurface } from './generated/pagination.metadata'
export { setupPagination as ɵsetupPagination } from './components/pagination/setup.component'
export { TToggleGroupSurface as ɵTToggleGroupSurface } from './generated/toggle-group.metadata'
export { setupToggleGroup as ɵsetupToggleGroup } from './components/toggle-group/setup.component'
export { TToggleGroupItemSurface as ɵTToggleGroupItemSurface } from './generated/toggle-group-item.metadata'
export { setupToggleGroupItem as ɵsetupToggleGroupItem } from './components/toggle-group/item/setup.component'
export { TStepperSurface as ɵTStepperSurface } from './generated/stepper.metadata'
export { setupStepper as ɵsetupStepper } from './components/stepper/setup.component'
export { TStepperItemSurface as ɵTStepperItemSurface } from './generated/stepper-item.metadata'
export { setupStepperItem as ɵsetupStepperItem } from './components/stepper/item/setup.component'
export { TStepperContentSurface as ɵTStepperContentSurface } from './generated/stepper-content.metadata'
export { setupStepperContent as ɵsetupStepperContent } from './components/stepper/content/setup.component'
export { TToastsSurface as ɵTToastsSurface } from './generated/toasts.metadata'
export { setupToasts as ɵsetupToasts } from './components/toasts/setup.component'
export { TTreeSurface as ɵTTreeSurface } from './generated/tree.metadata'
export { setupTree as ɵsetupTree } from './components/tree/setup.component'
export { TAlertDialogSurface as ɵTAlertDialogSurface } from './generated/alert-dialog.metadata'
export { setupAlertDialog as ɵsetupAlertDialog } from './components/alert-dialog/setup.component'
export { TDatePickerSurface as ɵTDatePickerSurface } from './generated/date-picker.metadata'
export { setupDatePicker as ɵsetupDatePicker } from './components/date-picker/setup.component'
export { TGuideSurface as ɵTGuideSurface } from './generated/guide.metadata'
export { setupGuide as ɵsetupGuide } from './components/guide/setup.component'
export { setupRadioGroup as ɵsetupRadioGroup } from './components/radio-group/setup.component'
export { setupRadioGroupItem as ɵsetupRadioGroupItem } from './components/radio-group/item/setup.component'
export { setupSelect as ɵsetupSelect } from './components/select/setup.component'
export { setupSelectItem as ɵsetupSelectItem } from './components/select/item/setup.component'
export { setupSelectGroup as ɵsetupSelectGroup } from './components/select/group/setup.component'
export { setupSelectSeparator as ɵsetupSelectSeparator } from './components/select/separator/setup.component'
export { setupTable as ɵsetupTable } from './components/table/setup.component'
export { setupTableColumn as ɵsetupTableColumn } from './components/table/column/setup.component'
export { setupTableRow as ɵsetupTableRow } from './components/table/row/setup.component'
export { setupAccordion as ɵsetupAccordion } from './components/accordion/setup.component'
export { setupAccordionItem as ɵsetupAccordionItem } from './components/accordion/item/setup.component'

export {
	buttonTemplate as ɵbuttonTemplate,
	inputTemplate as ɵinputTemplate,
	textareaTemplate as ɵtextareaTemplate,
	checkBoxTemplate as ɵcheckBoxTemplate,
	switchTemplate as ɵswitchTemplate,
	toggleButtonTemplate as ɵtoggleButtonTemplate,
	badgeTemplate as ɵbadgeTemplate,
	iconTemplate as ɵiconTemplate,
	frameTemplate as ɵframeTemplate,
	popoverTemplate as ɵpopoverTemplate,
	tooltipTemplate as ɵtooltipTemplate,
	dialogTemplate as ɵdialogTemplate,
	drawerTemplate as ɵdrawerTemplate,
	tabsTemplate as ɵtabsTemplate,
	tabsItemTemplate as ɵtabsItemTemplate,
	tabsContentTemplate as ɵtabsContentTemplate,
	listBoxTemplate as ɵlistBoxTemplate,
	listBoxItemTemplate as ɵlistBoxItemTemplate,
	listBoxGroupTemplate as ɵlistBoxGroupTemplate,
	listBoxSeparatorTemplate as ɵlistBoxSeparatorTemplate,
	menuTemplate as ɵmenuTemplate,
	menuItemTemplate as ɵmenuItemTemplate,
	menuCheckboxItemTemplate as ɵmenuCheckboxItemTemplate,
	menuRadioItemTemplate as ɵmenuRadioItemTemplate,
	menuSubmenuTemplate as ɵmenuSubmenuTemplate,
	menuPopoverItemTemplate as ɵmenuPopoverItemTemplate,
	menuGroupTemplate as ɵmenuGroupTemplate,
	menuRadioGroupTemplate as ɵmenuRadioGroupTemplate,
	menuSeparatorTemplate as ɵmenuSeparatorTemplate,
	tagsTemplate as ɵtagsTemplate,
	tagsItemTemplate as ɵtagsItemTemplate,
	radioGroupTemplate as ɵradioGroupTemplate,
	alertDialogTemplate as ɵalertDialogTemplate,
	datePickerTemplate as ɵdatePickerTemplate,
	guideTemplate as ɵguideTemplate,
	stepperTemplate as ɵstepperTemplate,
	stepperItemTemplate as ɵstepperItemTemplate,
	stepperContentTemplate as ɵstepperContentTemplate,
	toastsTemplate as ɵtoastsTemplate,
	treeTemplate as ɵtreeTemplate,
	breadcrumbsTemplate as ɵbreadcrumbsTemplate,
	breadcrumbsItemTemplate as ɵbreadcrumbsItemTemplate,
	calendarTemplate as ɵcalendarTemplate,
	calendarItemTemplate as ɵcalendarItemTemplate,
	paginationTemplate as ɵpaginationTemplate,
	toggleGroupTemplate as ɵtoggleGroupTemplate,
	toggleGroupItemTemplate as ɵtoggleGroupItemTemplate,
	radioGroupItemTemplate as ɵradioGroupItemTemplate,
	selectTemplate as ɵselectTemplate,
	selectItemTemplate as ɵselectItemTemplate,
	selectGroupTemplate as ɵselectGroupTemplate,
	selectSeparatorTemplate as ɵselectSeparatorTemplate,
	tableTemplate as ɵtableTemplate,
	tableColumnTemplate as ɵtableColumnTemplate,
	tableRowTemplate as ɵtableRowTemplate,
	accordionTemplate as ɵaccordionTemplate,
	accordionItemTemplate as ɵaccordionItemTemplate,
} from './generated/authoring-templates'

export { breadcrumbsItemTemplateImports as ɵbreadcrumbsItemTemplateImports } from './components/breadcrumbs/item/breadcrumbs-item.component'

export { paginationTemplateImports as ɵpaginationTemplateImports } from './components/pagination/pagination.component'
export { TBreadcrumbsOverflowItemComponent as ɵTBreadcrumbsOverflowItemComponent } from './components/breadcrumbs/overflow-item'
export { TPaginationItemComponent as ɵTPaginationItemComponent } from './components/pagination/item'
export { TToastsItemComponent as ɵTToastsItemComponent } from './components/toasts/item'
export { toastsTemplateImports as ɵtoastsTemplateImports } from './components/toasts/toasts.component'
export { TTreeItemComponent as ɵTTreeItemComponent } from './components/tree/item'
export { treeTemplateImports as ɵtreeTemplateImports } from './components/tree/tree.component'
export { alertDialogRootSpec as ɵalertDialogRootSpec } from './components/alert-dialog/setup.component'
export { datePickerRootSpec as ɵdatePickerRootSpec } from './components/date-picker/setup.component'
export { guideRootSpec as ɵguideRootSpec } from './components/guide/setup.component'

export { BackdropDirective as ɵBackdropDirective } from './adapter/backdrop/backdrop.directive'

export { TFieldSurface as ɵTFieldSurface } from './generated/field.metadata'
export { setupField as ɵsetupField } from './components/field/setup.component'
export { fieldTemplate as ɵfieldTemplate } from './generated/authoring-templates'

export { TLabelSurface as ɵTLabelSurface } from './generated/label.metadata'
export { setupLabel as ɵsetupLabel } from './components/label/setup.component'
export { labelTemplate as ɵlabelTemplate } from './generated/authoring-templates'

export { TDateInputSurface as ɵTDateInputSurface } from './generated/date-input.metadata'
export { setupDateInput as ɵsetupDateInput } from './components/date-input/setup.component'
export { dateInputTemplate as ɵdateInputTemplate } from './generated/authoring-templates'

export { TNumberInputSurface as ɵTNumberInputSurface } from './generated/number-input.metadata'
export { setupNumberInput as ɵsetupNumberInput } from './components/number-input/setup.component'
export { numberInputTemplate as ɵnumberInputTemplate } from './generated/authoring-templates'

export { TSliderSurface as ɵTSliderSurface } from './generated/slider.metadata'
export { setupSlider as ɵsetupSlider } from './components/slider/setup.component'
export { sliderTemplate as ɵsliderTemplate } from './generated/authoring-templates'

export { TRatingSurface as ɵTRatingSurface } from './generated/rating.metadata'
export { setupRating as ɵsetupRating } from './components/rating/setup.component'
export { ratingTemplate as ɵratingTemplate } from './generated/authoring-templates'

export { TFileUploadSurface as ɵTFileUploadSurface } from './generated/file-upload.metadata'
export { setupFileUpload as ɵsetupFileUpload } from './components/file-upload/setup.component'
export { fileUploadTemplate as ɵfileUploadTemplate } from './generated/authoring-templates'

export { TProgressLinearSurface as ɵTProgressLinearSurface } from './generated/progress-linear.metadata'
export { setupProgressLinear as ɵsetupProgressLinear } from './components/progress-linear/setup.component'
export { progressLinearTemplate as ɵprogressLinearTemplate } from './generated/authoring-templates'

export { TProgressSpinnerSurface as ɵTProgressSpinnerSurface } from './generated/progress-spinner.metadata'
export { setupProgressSpinner as ɵsetupProgressSpinner } from './components/progress-spinner/setup.component'
export { progressSpinnerTemplate as ɵprogressSpinnerTemplate } from './generated/authoring-templates'

export { TSkeletonSurface as ɵTSkeletonSurface } from './generated/skeleton.metadata'
export { setupSkeleton as ɵsetupSkeleton } from './components/skeleton/setup.component'
export { skeletonTemplate as ɵskeletonTemplate } from './generated/authoring-templates'

export { TSeparatorSurface as ɵTSeparatorSurface } from './generated/separator.metadata'
export { setupSeparator as ɵsetupSeparator } from './components/separator/setup.component'
export { separatorTemplate as ɵseparatorTemplate } from './generated/authoring-templates'

export { FieldTextDirective as ɵFieldTextDirective } from './adapter/runtime/field-text.directive'

export { TAlertSurface as ɵTAlertSurface } from './generated/alert.metadata'
export { setupAlert as ɵsetupAlert } from './components/alert/setup.component'
export { alertTemplate as ɵalertTemplate } from './generated/authoring-templates'

export { TAvatarSurface as ɵTAvatarSurface } from './generated/avatar.metadata'
export { setupAvatar as ɵsetupAvatar } from './components/avatar/setup.component'
export { avatarTemplate as ɵavatarTemplate } from './generated/authoring-templates'

export { TAvatarGroupSurface as ɵTAvatarGroupSurface } from './generated/avatar-group.metadata'
export { setupAvatarGroup as ɵsetupAvatarGroup } from './components/avatar/group/setup.component'
export { avatarGroupTemplate as ɵavatarGroupTemplate } from './generated/authoring-templates'

export { TCodeBlockSurface as ɵTCodeBlockSurface } from './generated/code-block.metadata'
export { setupCodeBlock as ɵsetupCodeBlock } from './components/code-block/setup.component'
export { codeBlockTemplate as ɵcodeBlockTemplate } from './generated/authoring-templates'

export { TScrollerSurface as ɵTScrollerSurface } from './generated/scroller.metadata'
export { setupScroller as ɵsetupScroller } from './components/scroller/setup.component'
export { scrollerTemplate as ɵscrollerTemplate } from './generated/authoring-templates'

export { TSidebarSurface as ɵTSidebarSurface } from './generated/sidebar.metadata'
export { setupSidebar as ɵsetupSidebar } from './components/sidebar/setup.component'
export { sidebarTemplate as ɵsidebarTemplate } from './generated/authoring-templates'

export { TSidebarItemSurface as ɵTSidebarItemSurface } from './generated/sidebar-item.metadata'
export { setupSidebarItem as ɵsetupSidebarItem } from './components/sidebar/item/setup.component'
export { sidebarItemTemplate as ɵsidebarItemTemplate } from './generated/authoring-templates'

export { TSplitterSurface as ɵTSplitterSurface } from './generated/splitter.metadata'
export { setupSplitter as ɵsetupSplitter } from './components/splitter/setup.component'
export { splitterTemplate as ɵsplitterTemplate } from './generated/authoring-templates'

export { TSplitterPanelSurface as ɵTSplitterPanelSurface } from './generated/splitter-panel.metadata'
export { setupSplitterPanel as ɵsetupSplitterPanel } from './components/splitter/panel/setup.component'
export { splitterPanelTemplate as ɵsplitterPanelTemplate } from './generated/authoring-templates'

export { TSplitterHandleSurface as ɵTSplitterHandleSurface } from './generated/splitter-handle.metadata'
export { setupSplitterHandle as ɵsetupSplitterHandle } from './components/splitter/handle/setup.component'
export { splitterHandleTemplate as ɵsplitterHandleTemplate } from './generated/authoring-templates'

export { TVirtualSurface as ɵTVirtualSurface } from './generated/virtual.metadata'
export { setupVirtual as ɵsetupVirtual } from './components/virtual/setup.component'
export { virtualTemplate as ɵvirtualTemplate } from './generated/authoring-templates'

export { TPinInputSurface as ɵTPinInputSurface } from './generated/pin-input.metadata'
export { setupPinInput as ɵsetupPinInput } from './components/pin-input/setup.component'
export { pinInputTemplate as ɵpinInputTemplate } from './generated/authoring-templates'

export { TButtonGroupComponent, TButtonGroupItemComponent } from './components/button-group'

export { TMenuButtonComponent } from './components/menu-button'
