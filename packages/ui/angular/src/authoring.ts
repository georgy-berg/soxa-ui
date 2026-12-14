/** Angular adapter building blocks for components authored outside Soxa UI. */
export {
	ɵcreateAngularAdapterContext as createAngularAdapterContext,
	ɵjoinBindings as joinBindings,
	ɵTComponentBase as TComponentBase,
	ɵuseAdapter as useAdapter,
	ɵuseCollectionAdapter as useCollectionAdapter,
	type ɵTBinding as TBinding,
	type ɵTBindingState as TBindingState,
	type ɵTCollectionBinding as TCollectionBinding,
	type ɵTInputValue as TInputValue,
	type ɵTModelEmitter as TModelEmitter,
	type ɵTOutputEmitter as TOutputEmitter,
	type ɵTOutputOf as TOutputOf,
	type ɵTRootSet as TRootSet,
	type ɵTRootSpec as TRootSpec,
	type ɵTRootTeleport as TRootTeleport,
	type ɵTSetup as TSetup,
	type ɵTTemplateRef as TTemplateRef,
	ɵSubtreeDirective,
	ɵTButtonSurface as TButtonSurface,
	ɵprovideElevator as provideElevator,
	ɵAngularElevatorFactory as AngularElevatorFactory,
} from '@soxa-ui/angular'

/**
 * Layers of ready components: the surface is the base class with the inputs
 * and outputs, `setup*` wires the model. A component class extends the
 * surface, passes the setup and the root spec of the ready component to
 * `super`, and brings its own `template`. A collection owner also lists
 * `provideElevator()` in its providers, so its items find the collection.
 */
export {
	ɵsetupButton as setupButton,
	ɵTInputSurface as TInputSurface,
	ɵsetupInput as setupInput,
	ɵTTextareaSurface as TTextareaSurface,
	ɵsetupTextarea as setupTextarea,
	ɵTCheckBoxSurface as TCheckBoxSurface,
	ɵsetupCheckBox as setupCheckBox,
	ɵTSwitchSurface as TSwitchSurface,
	ɵsetupSwitch as setupSwitch,
	ɵTToggleButtonSurface as TToggleButtonSurface,
	ɵsetupToggleButton as setupToggleButton,
	ɵTBadgeSurface as TBadgeSurface,
	ɵsetupBadge as setupBadge,
	ɵTIconSurface as TIconSurface,
	ɵsetupIcon as setupIcon,
	ɵTFrameSurface as TFrameSurface,
	ɵsetupFrame as setupFrame,
	ɵTPopoverSurface as TPopoverSurface,
	ɵsetupPopover as setupPopover,
	ɵTTooltipSurface as TTooltipSurface,
	ɵsetupTooltip as setupTooltip,
	ɵTDialogSurface as TDialogSurface,
	ɵsetupDialog as setupDialog,
	ɵTDrawerSurface as TDrawerSurface,
	ɵsetupDrawer as setupDrawer,
	ɵTTabsSurface as TTabsSurface,
	ɵsetupTabs as setupTabs,
	ɵTTabsItemSurface as TTabsItemSurface,
	ɵsetupTabsItem as setupTabsItem,
	ɵTTabsContentSurface as TTabsContentSurface,
	ɵsetupTabsContent as setupTabsContent,
	ɵTListBoxSurface as TListBoxSurface,
	ɵsetupListBox as setupListBox,
	ɵTListBoxItemSurface as TListBoxItemSurface,
	ɵsetupListBoxItem as setupListBoxItem,
	ɵTListBoxGroupSurface as TListBoxGroupSurface,
	ɵsetupListBoxGroup as setupListBoxGroup,
	ɵTListBoxSeparatorSurface as TListBoxSeparatorSurface,
	ɵsetupListBoxSeparator as setupListBoxSeparator,
	ɵTMenuSurface as TMenuSurface,
	ɵsetupMenu as setupMenu,
	ɵTMenuItemSurface as TMenuItemSurface,
	ɵsetupMenuItem as setupMenuItem,
	ɵTMenuCheckboxItemSurface as TMenuCheckboxItemSurface,
	ɵsetupMenuCheckboxItem as setupMenuCheckboxItem,
	ɵTMenuRadioItemSurface as TMenuRadioItemSurface,
	ɵsetupMenuRadioItem as setupMenuRadioItem,
	ɵTMenuSubmenuSurface as TMenuSubmenuSurface,
	ɵsetupMenuSubmenu as setupMenuSubmenu,
	ɵTMenuPopoverItemSurface as TMenuPopoverItemSurface,
	ɵsetupMenuPopoverItem as setupMenuPopoverItem,
	ɵTMenuGroupSurface as TMenuGroupSurface,
	ɵsetupMenuGroup as setupMenuGroup,
	ɵTMenuRadioGroupSurface as TMenuRadioGroupSurface,
	ɵsetupMenuRadioGroup as setupMenuRadioGroup,
	ɵTMenuSeparatorSurface as TMenuSeparatorSurface,
	ɵsetupMenuSeparator as setupMenuSeparator,
	ɵTTagsSurface as TTagsSurface,
	ɵsetupTags as setupTags,
	ɵTTagsItemSurface as TTagsItemSurface,
	ɵsetupTagsItem as setupTagsItem,
	ɵTRadioGroupSurface as TRadioGroupSurface,
	ɵsetupRadioGroup as setupRadioGroup,
	ɵTRadioGroupItemSurface as TRadioGroupItemSurface,
	ɵsetupRadioGroupItem as setupRadioGroupItem,
	ɵTSelectSurface as TSelectSurface,
	ɵsetupSelect as setupSelect,
	ɵTSelectItemSurface as TSelectItemSurface,
	ɵsetupSelectItem as setupSelectItem,
	ɵTSelectGroupSurface as TSelectGroupSurface,
	ɵsetupSelectGroup as setupSelectGroup,
	ɵTSelectSeparatorSurface as TSelectSeparatorSurface,
	ɵsetupSelectSeparator as setupSelectSeparator,
	ɵTTableSurface as TTableSurface,
	ɵsetupTable as setupTable,
	ɵTTableColumnSurface as TTableColumnSurface,
	ɵsetupTableColumn as setupTableColumn,
	ɵTTableRowSurface as TTableRowSurface,
	ɵsetupTableRow as setupTableRow,
	ɵTAccordionSurface as TAccordionSurface,
	ɵsetupAccordion as setupAccordion,
	ɵTAccordionItemSurface as TAccordionItemSurface,
	ɵsetupAccordionItem as setupAccordionItem,
	ɵTAlertDialogSurface as TAlertDialogSurface,
	ɵsetupAlertDialog as setupAlertDialog,
	ɵTDatePickerSurface as TDatePickerSurface,
	ɵsetupDatePicker as setupDatePicker,
	ɵTGuideSurface as TGuideSurface,
	ɵsetupGuide as setupGuide,
	ɵTStepperSurface as TStepperSurface,
	ɵsetupStepper as setupStepper,
	ɵTStepperItemSurface as TStepperItemSurface,
	ɵsetupStepperItem as setupStepperItem,
	ɵTStepperContentSurface as TStepperContentSurface,
	ɵsetupStepperContent as setupStepperContent,
	ɵTToastsSurface as TToastsSurface,
	ɵsetupToasts as setupToasts,
	ɵTTreeSurface as TTreeSurface,
	ɵsetupTree as setupTree,
	ɵTBreadcrumbsSurface as TBreadcrumbsSurface,
	ɵsetupBreadcrumbs as setupBreadcrumbs,
	ɵTBreadcrumbsItemSurface as TBreadcrumbsItemSurface,
	ɵsetupBreadcrumbsItem as setupBreadcrumbsItem,
	ɵTCalendarSurface as TCalendarSurface,
	ɵsetupCalendar as setupCalendar,
	ɵTCalendarItemSurface as TCalendarItemSurface,
	ɵsetupCalendarItem as setupCalendarItem,
	ɵTPaginationSurface as TPaginationSurface,
	ɵsetupPagination as setupPagination,
	ɵTToggleGroupSurface as TToggleGroupSurface,
	ɵsetupToggleGroup as setupToggleGroup,
	ɵTToggleGroupItemSurface as TToggleGroupItemSurface,
	ɵsetupToggleGroupItem as setupToggleGroupItem,
} from '@soxa-ui/angular'

export {
	ɵbuttonTemplate as buttonTemplate,
	ɵinputTemplate as inputTemplate,
	ɵtextareaTemplate as textareaTemplate,
	ɵcheckBoxTemplate as checkBoxTemplate,
	ɵswitchTemplate as switchTemplate,
	ɵtoggleButtonTemplate as toggleButtonTemplate,
	ɵbadgeTemplate as badgeTemplate,
	ɵiconTemplate as iconTemplate,
	ɵframeTemplate as frameTemplate,
	ɵpopoverTemplate as popoverTemplate,
	ɵtooltipTemplate as tooltipTemplate,
	ɵdialogTemplate as dialogTemplate,
	ɵdrawerTemplate as drawerTemplate,
	ɵtabsTemplate as tabsTemplate,
	ɵtabsItemTemplate as tabsItemTemplate,
	ɵtabsContentTemplate as tabsContentTemplate,
	ɵlistBoxTemplate as listBoxTemplate,
	ɵlistBoxItemTemplate as listBoxItemTemplate,
	ɵlistBoxGroupTemplate as listBoxGroupTemplate,
	ɵlistBoxSeparatorTemplate as listBoxSeparatorTemplate,
	ɵmenuTemplate as menuTemplate,
	ɵmenuItemTemplate as menuItemTemplate,
	ɵmenuCheckboxItemTemplate as menuCheckboxItemTemplate,
	ɵmenuRadioItemTemplate as menuRadioItemTemplate,
	ɵmenuSubmenuTemplate as menuSubmenuTemplate,
	ɵmenuPopoverItemTemplate as menuPopoverItemTemplate,
	ɵmenuGroupTemplate as menuGroupTemplate,
	ɵmenuRadioGroupTemplate as menuRadioGroupTemplate,
	ɵmenuSeparatorTemplate as menuSeparatorTemplate,
	ɵtagsTemplate as tagsTemplate,
	ɵtagsItemTemplate as tagsItemTemplate,
	ɵradioGroupTemplate as radioGroupTemplate,
	ɵradioGroupItemTemplate as radioGroupItemTemplate,
	ɵselectTemplate as selectTemplate,
	ɵselectItemTemplate as selectItemTemplate,
	ɵselectGroupTemplate as selectGroupTemplate,
	ɵselectSeparatorTemplate as selectSeparatorTemplate,
	ɵtableTemplate as tableTemplate,
	ɵtableColumnTemplate as tableColumnTemplate,
	ɵtableRowTemplate as tableRowTemplate,
	ɵaccordionTemplate as accordionTemplate,
	ɵaccordionItemTemplate as accordionItemTemplate,
	ɵalertDialogTemplate as alertDialogTemplate,
	ɵdatePickerTemplate as datePickerTemplate,
	ɵguideTemplate as guideTemplate,
	ɵstepperTemplate as stepperTemplate,
	ɵstepperItemTemplate as stepperItemTemplate,
	ɵstepperContentTemplate as stepperContentTemplate,
	ɵtoastsTemplate as toastsTemplate,
	ɵtreeTemplate as treeTemplate,
	ɵbreadcrumbsTemplate as breadcrumbsTemplate,
	ɵbreadcrumbsItemTemplate as breadcrumbsItemTemplate,
	ɵcalendarTemplate as calendarTemplate,
	ɵcalendarItemTemplate as calendarItemTemplate,
	ɵpaginationTemplate as paginationTemplate,
	ɵtoggleGroupTemplate as toggleGroupTemplate,
	ɵtoggleGroupItemTemplate as toggleGroupItemTemplate,
} from '@soxa-ui/angular'

export { ɵbreadcrumbsItemTemplateImports as breadcrumbsItemTemplateImports } from '@soxa-ui/angular'

export { ɵpaginationTemplateImports as paginationTemplateImports } from '@soxa-ui/angular'
export { ɵTBreadcrumbsOverflowItemComponent } from '@soxa-ui/angular'
export { ɵTPaginationItemComponent } from '@soxa-ui/angular'
export {
	ɵTToastsItemComponent,
	ɵtoastsTemplateImports as toastsTemplateImports,
} from '@soxa-ui/angular'
export { ɵTTreeItemComponent, ɵtreeTemplateImports as treeTemplateImports } from '@soxa-ui/angular'
export { ɵalertDialogRootSpec as alertDialogRootSpec } from '@soxa-ui/angular'
export { ɵdatePickerRootSpec as datePickerRootSpec } from '@soxa-ui/angular'
export { ɵguideRootSpec as guideRootSpec } from '@soxa-ui/angular'

export { ɵBackdropDirective as BackdropDirective } from '@soxa-ui/angular'

export {
	ɵTFieldSurface as TFieldSurface,
	ɵsetupField as setupField,
	ɵfieldTemplate as fieldTemplate,
} from '@soxa-ui/angular'

export {
	ɵTLabelSurface as TLabelSurface,
	ɵsetupLabel as setupLabel,
	ɵlabelTemplate as labelTemplate,
} from '@soxa-ui/angular'

export {
	ɵTDateInputSurface as TDateInputSurface,
	ɵsetupDateInput as setupDateInput,
	ɵdateInputTemplate as dateInputTemplate,
} from '@soxa-ui/angular'

export {
	ɵTNumberInputSurface as TNumberInputSurface,
	ɵsetupNumberInput as setupNumberInput,
	ɵnumberInputTemplate as numberInputTemplate,
} from '@soxa-ui/angular'

export {
	ɵTSliderSurface as TSliderSurface,
	ɵsetupSlider as setupSlider,
	ɵsliderTemplate as sliderTemplate,
} from '@soxa-ui/angular'

export {
	ɵTRatingSurface as TRatingSurface,
	ɵsetupRating as setupRating,
	ɵratingTemplate as ratingTemplate,
} from '@soxa-ui/angular'

export {
	ɵTFileUploadSurface as TFileUploadSurface,
	ɵsetupFileUpload as setupFileUpload,
	ɵfileUploadTemplate as fileUploadTemplate,
} from '@soxa-ui/angular'

export {
	ɵTProgressLinearSurface as TProgressLinearSurface,
	ɵsetupProgressLinear as setupProgressLinear,
	ɵprogressLinearTemplate as progressLinearTemplate,
} from '@soxa-ui/angular'

export {
	ɵTProgressSpinnerSurface as TProgressSpinnerSurface,
	ɵsetupProgressSpinner as setupProgressSpinner,
	ɵprogressSpinnerTemplate as progressSpinnerTemplate,
} from '@soxa-ui/angular'

export {
	ɵTSkeletonSurface as TSkeletonSurface,
	ɵsetupSkeleton as setupSkeleton,
	ɵskeletonTemplate as skeletonTemplate,
} from '@soxa-ui/angular'

export {
	ɵTSeparatorSurface as TSeparatorSurface,
	ɵsetupSeparator as setupSeparator,
	ɵseparatorTemplate as separatorTemplate,
} from '@soxa-ui/angular'

export { ɵFieldTextDirective as FieldTextDirective } from '@soxa-ui/angular'

export {
	ɵTAlertSurface as TAlertSurface,
	ɵsetupAlert as setupAlert,
	ɵalertTemplate as alertTemplate,
} from '@soxa-ui/angular'

export {
	ɵTAvatarSurface as TAvatarSurface,
	ɵsetupAvatar as setupAvatar,
	ɵavatarTemplate as avatarTemplate,
} from '@soxa-ui/angular'

export {
	ɵTAvatarGroupSurface as TAvatarGroupSurface,
	ɵsetupAvatarGroup as setupAvatarGroup,
	ɵavatarGroupTemplate as avatarGroupTemplate,
} from '@soxa-ui/angular'

export {
	ɵTCodeBlockSurface as TCodeBlockSurface,
	ɵsetupCodeBlock as setupCodeBlock,
	ɵcodeBlockTemplate as codeBlockTemplate,
} from '@soxa-ui/angular'

export {
	ɵTScrollerSurface as TScrollerSurface,
	ɵsetupScroller as setupScroller,
	ɵscrollerTemplate as scrollerTemplate,
} from '@soxa-ui/angular'

export {
	ɵTSidebarSurface as TSidebarSurface,
	ɵsetupSidebar as setupSidebar,
	ɵsidebarTemplate as sidebarTemplate,
} from '@soxa-ui/angular'

export {
	ɵTSidebarItemSurface as TSidebarItemSurface,
	ɵsetupSidebarItem as setupSidebarItem,
	ɵsidebarItemTemplate as sidebarItemTemplate,
} from '@soxa-ui/angular'

export {
	ɵTSplitterSurface as TSplitterSurface,
	ɵsetupSplitter as setupSplitter,
	ɵsplitterTemplate as splitterTemplate,
} from '@soxa-ui/angular'

export {
	ɵTSplitterPanelSurface as TSplitterPanelSurface,
	ɵsetupSplitterPanel as setupSplitterPanel,
	ɵsplitterPanelTemplate as splitterPanelTemplate,
} from '@soxa-ui/angular'

export {
	ɵTSplitterHandleSurface as TSplitterHandleSurface,
	ɵsetupSplitterHandle as setupSplitterHandle,
	ɵsplitterHandleTemplate as splitterHandleTemplate,
} from '@soxa-ui/angular'

export {
	ɵTVirtualSurface as TVirtualSurface,
	ɵsetupVirtual as setupVirtual,
	ɵvirtualTemplate as virtualTemplate,
} from '@soxa-ui/angular'

export {
	ɵTPinInputSurface as TPinInputSurface,
	ɵsetupPinInput as setupPinInput,
	ɵpinInputTemplate as pinInputTemplate,
} from '@soxa-ui/angular'
