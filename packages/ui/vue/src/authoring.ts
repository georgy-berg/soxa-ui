import type { IComponentContract } from '@soxa-ui/setup'
import type { ComponentPublicInstance } from 'vue'
import type { TBinding as TAdapterBinding } from './adapter/runtime/useAdapter'
import type { TClosedComponent as TAdapterClosedComponent } from './adapter/static/useExpose'

/** Vue adapter building blocks for components authored outside Soxa UI. */
export { createVueAdapterContext } from './adapter/common/createVueAdapterContext'
export { useAdapter, useCollectionAdapter } from './adapter/runtime/useAdapter'
export { extendBinding, joinBindings } from './adapter/runtime/view'
export { useSplitAttrs } from './adapter/common/useSplitAttrs'
export { VueElevatorFactory } from './adapter/elevator/factory'
export { useProps } from './adapter/static/useProps'
export { useEmits } from './adapter/static/useEmits'
export { useExpose } from './adapter/static/useExpose'

/**
 * Layers of ready components. `Base*` with `props*`/`emits*` is the contract,
 * `Setup*` wires the model and returns the binding, and the ready component is
 * the template. Own markup over a Soxa setup: `{ ...SetupButton, template }`;
 * the Soxa markup over an own setup: `{ ...Button, setup }`. Prefer the spread
 * to `extends`: Vue ignores `expose` from `extends` and warns about it.
 */
export {
	default as BaseButton,
	propsButton,
	emitsButton,
	type ButtonProps,
} from './components/button/base.component'
export { default as SetupButton, useSetupButton } from './components/button/setup.component'
export { Button as ButtonTemplate } from './components/button'
export {
	default as BaseInput,
	propsInput,
	emitsInput,
	type InputProps,
} from './components/input/base.component'
export { default as SetupInput, useSetupInput } from './components/input/setup.component'
export { Input as InputTemplate } from './components/input'
export {
	default as BaseTextarea,
	propsTextarea,
	emitsTextarea,
	type TextareaProps,
} from './components/textarea/base.component'
export { default as SetupTextarea, useSetupTextarea } from './components/textarea/setup.component'
export { Textarea as TextareaTemplate } from './components/textarea'
export {
	default as BaseCheckBox,
	propsCheckBox,
	emitsCheckBox,
	type CheckBoxProps,
} from './components/check-box/base.component'
export { default as SetupCheckBox, useSetupCheckBox } from './components/check-box/setup.component'
export { CheckBox as CheckBoxTemplate } from './components/check-box'
export {
	default as BaseSwitch,
	propsSwitch,
	emitsSwitch,
	type SwitchProps,
} from './components/switch/base.component'
export { default as SetupSwitch, useSetupSwitch } from './components/switch/setup.component'
export { Switch as SwitchTemplate } from './components/switch'
export {
	default as BaseToggleButton,
	propsToggleButton,
	emitsToggleButton,
	type ToggleButtonProps,
} from './components/toggle-button/base.component'
export {
	default as SetupToggleButton,
	useSetupToggleButton,
} from './components/toggle-button/setup.component'
export { ToggleButton as ToggleButtonTemplate } from './components/toggle-button'
export {
	default as BaseBadge,
	propsBadge,
	emitsBadge,
	type BadgeProps,
} from './components/badge/base.component'
export { default as SetupBadge, useSetupBadge } from './components/badge/setup.component'
export { Badge as BadgeTemplate } from './components/badge'
export {
	default as BaseIcon,
	propsIcon,
	emitsIcon,
	type IconProps,
} from './components/icon/base.component'
export { default as SetupIcon, useSetupIcon } from './components/icon/setup.component'
export { Icon as IconTemplate } from './components/icon'
export {
	default as BaseAccordion,
	propsAccordion,
	emitsAccordion,
	type AccordionProps,
} from './components/accordion/base.component'
export {
	default as SetupAccordion,
	useSetupAccordion,
} from './components/accordion/setup.component'
export { Accordion as AccordionTemplate } from './components/accordion'
export {
	default as BaseAccordionItem,
	propsAccordionItem,
	emitsAccordionItem,
	type AccordionItemProps,
} from './components/accordion/item/base.component'
export {
	default as SetupAccordionItem,
	useSetupAccordionItem,
} from './components/accordion/item/setup.component'
export { AccordionItem as AccordionItemTemplate } from './components/accordion/item'
export {
	default as BaseTabs,
	propsTabs,
	emitsTabs,
	type TabsProps,
} from './components/tabs/base.component'
export { default as SetupTabs, useSetupTabs } from './components/tabs/setup.component'
export { Tabs as TabsTemplate } from './components/tabs'
export {
	default as BaseTabsItem,
	propsTabsItem,
	emitsTabsItem,
	type TabsItemProps,
} from './components/tabs/item/base.component'
export { default as SetupTabsItem, useSetupTabsItem } from './components/tabs/item/setup.component'
export { TabsItem as TabsItemTemplate } from './components/tabs/item'
export {
	default as BaseTabsContent,
	propsTabsContent,
	emitsTabsContent,
	type TabsContentProps,
} from './components/tabs/content/base.component'
export {
	default as SetupTabsContent,
	useSetupTabsContent,
} from './components/tabs/content/setup.component'
export { TabsContent as TabsContentTemplate } from './components/tabs/content'
export {
	default as BaseListBox,
	propsListBox,
	emitsListBox,
	type ListBoxProps,
} from './components/list-box/base.component'
export { default as SetupListBox, useSetupListBox } from './components/list-box/setup.component'
export { ListBox as ListBoxTemplate } from './components/list-box'
export {
	default as BaseListBoxItem,
	propsListBoxItem,
	emitsListBoxItem,
	type ListBoxItemProps,
} from './components/list-box/item/base.component'
export {
	default as SetupListBoxItem,
	useSetupListBoxItem,
} from './components/list-box/item/setup.component'
export { ListBoxItem as ListBoxItemTemplate } from './components/list-box/item'
export {
	default as BaseListBoxGroup,
	propsListBoxGroup,
	emitsListBoxGroup,
	type ListBoxGroupProps,
} from './components/list-box/group/base.component'
export {
	default as SetupListBoxGroup,
	useSetupListBoxGroup,
} from './components/list-box/group/setup.component'
export { ListBoxGroup as ListBoxGroupTemplate } from './components/list-box/group'
export {
	default as BaseListBoxSeparator,
	propsListBoxSeparator,
	emitsListBoxSeparator,
	type ListBoxSeparatorProps,
} from './components/list-box/separator/base.component'
export {
	default as SetupListBoxSeparator,
	useSetupListBoxSeparator,
} from './components/list-box/separator/setup.component'
export { ListBoxSeparator as ListBoxSeparatorTemplate } from './components/list-box/separator'
export {
	default as BaseMenu,
	propsMenu,
	emitsMenu,
	type MenuProps,
} from './components/menu/base.component'
export { default as SetupMenu, useSetupMenu } from './components/menu/setup.component'
export { Menu as MenuTemplate } from './components/menu'
export {
	default as BaseMenuItem,
	propsMenuItem,
	emitsMenuItem,
	type MenuItemProps,
} from './components/menu/item/base.component'
export { default as SetupMenuItem, useSetupMenuItem } from './components/menu/item/setup.component'
export { MenuItem as MenuItemTemplate } from './components/menu/item'
export {
	default as BaseMenuCheckboxItem,
	propsMenuCheckboxItem,
	emitsMenuCheckboxItem,
	type MenuCheckboxItemProps,
} from './components/menu/checkbox-item/base.component'
export {
	default as SetupMenuCheckboxItem,
	useSetupMenuCheckboxItem,
} from './components/menu/checkbox-item/setup.component'
export { MenuCheckboxItem as MenuCheckboxItemTemplate } from './components/menu/checkbox-item'
export {
	default as BaseMenuRadioItem,
	propsMenuRadioItem,
	emitsMenuRadioItem,
	type MenuRadioItemProps,
} from './components/menu/radio-item/base.component'
export {
	default as SetupMenuRadioItem,
	useSetupMenuRadioItem,
} from './components/menu/radio-item/setup.component'
export { MenuRadioItem as MenuRadioItemTemplate } from './components/menu/radio-item'
export {
	default as BaseMenuSubmenu,
	propsMenuSubmenu,
	emitsMenuSubmenu,
	type MenuSubmenuProps,
} from './components/menu/submenu/base.component'
export {
	default as SetupMenuSubmenu,
	useSetupMenuSubmenu,
} from './components/menu/submenu/setup.component'
export { MenuSubmenu as MenuSubmenuTemplate } from './components/menu/submenu'
export {
	default as BaseMenuPopoverItem,
	propsMenuPopoverItem,
	emitsMenuPopoverItem,
	type MenuPopoverItemProps,
} from './components/menu/popover-item/base.component'
export {
	default as SetupMenuPopoverItem,
	useSetupMenuPopoverItem,
} from './components/menu/popover-item/setup.component'
export { MenuPopoverItem as MenuPopoverItemTemplate } from './components/menu/popover-item'
export {
	default as BaseMenuGroup,
	propsMenuGroup,
	emitsMenuGroup,
	type MenuGroupProps,
} from './components/menu/group/base.component'
export {
	default as SetupMenuGroup,
	useSetupMenuGroup,
} from './components/menu/group/setup.component'
export { MenuGroup as MenuGroupTemplate } from './components/menu/group'
export {
	default as BaseMenuRadioGroup,
	propsMenuRadioGroup,
	emitsMenuRadioGroup,
	type MenuRadioGroupProps,
} from './components/menu/radio-group/base.component'
export {
	default as SetupMenuRadioGroup,
	useSetupMenuRadioGroup,
} from './components/menu/radio-group/setup.component'
export { MenuRadioGroup as MenuRadioGroupTemplate } from './components/menu/radio-group'
export {
	default as BaseMenuSeparator,
	propsMenuSeparator,
	emitsMenuSeparator,
	type MenuSeparatorProps,
} from './components/menu/separator/base.component'
export {
	default as SetupMenuSeparator,
	useSetupMenuSeparator,
} from './components/menu/separator/setup.component'
export { MenuSeparator as MenuSeparatorTemplate } from './components/menu/separator'
export {
	default as BaseTags,
	propsTags,
	emitsTags,
	type TagsProps,
} from './components/tags/base.component'
export { default as SetupTags, useSetupTags } from './components/tags/setup.component'
export { Tags as TagsTemplate } from './components/tags'
export {
	default as BaseTagsItem,
	propsTagsItem,
	emitsTagsItem,
	type TagsItemProps,
} from './components/tags/item/base.component'
export { default as SetupTagsItem, useSetupTagsItem } from './components/tags/item/setup.component'
export { TagsItem as TagsItemTemplate } from './components/tags/item'
export {
	default as BaseRadioGroup,
	propsRadioGroup,
	emitsRadioGroup,
	type RadioGroupProps,
} from './components/radio-group/base.component'
export {
	default as SetupRadioGroup,
	useSetupRadioGroup,
} from './components/radio-group/setup.component'
export { RadioGroup as RadioGroupTemplate } from './components/radio-group'
export {
	default as BaseRadioGroupItem,
	propsRadioGroupItem,
	emitsRadioGroupItem,
	type RadioGroupItemProps,
} from './components/radio-group/item/base.component'
export {
	default as SetupRadioGroupItem,
	useSetupRadioGroupItem,
} from './components/radio-group/item/setup.component'
export { RadioGroupItem as RadioGroupItemTemplate } from './components/radio-group/item'
export {
	default as BaseSelect,
	propsSelect,
	emitsSelect,
	type SelectProps,
} from './components/select/base.component'
export { default as SetupSelect, useSetupSelect } from './components/select/setup.component'
export { Select as SelectTemplate } from './components/select'
export {
	default as BaseSelectItem,
	propsSelectItem,
	emitsSelectItem,
	type SelectItemProps,
} from './components/select/item/base.component'
export {
	default as SetupSelectItem,
	useSetupSelectItem,
} from './components/select/item/setup.component'
export { SelectItem as SelectItemTemplate } from './components/select/item'
export {
	default as BaseSelectGroup,
	propsSelectGroup,
	emitsSelectGroup,
	type SelectGroupProps,
} from './components/select/group/base.component'
export {
	default as SetupSelectGroup,
	useSetupSelectGroup,
} from './components/select/group/setup.component'
export { SelectGroup as SelectGroupTemplate } from './components/select/group'
export {
	default as BaseSelectSeparator,
	propsSelectSeparator,
	emitsSelectSeparator,
	type SelectSeparatorProps,
} from './components/select/separator/base.component'
export {
	default as SetupSelectSeparator,
	useSetupSelectSeparator,
} from './components/select/separator/setup.component'
export { SelectSeparator as SelectSeparatorTemplate } from './components/select/separator'
export {
	default as BaseTable,
	propsTable,
	emitsTable,
	type TableProps,
} from './components/table/base.component'
export { default as SetupTable, useSetupTable } from './components/table/setup.component'
export { Table as TableTemplate } from './components/table'
export {
	default as BaseTableColumn,
	propsTableColumn,
	emitsTableColumn,
	type TableColumnProps,
} from './components/table/column/base.component'
export {
	default as SetupTableColumn,
	useSetupTableColumn,
} from './components/table/column/setup.component'
export { TableColumn as TableColumnTemplate } from './components/table/column'
export {
	default as BaseTableRow,
	propsTableRow,
	emitsTableRow,
	type TableRowProps,
} from './components/table/row/base.component'
export { default as SetupTableRow, useSetupTableRow } from './components/table/row/setup.component'
export { TableRow as TableRowTemplate } from './components/table/row'
export {
	default as BaseFrame,
	propsFrame,
	emitsFrame,
	type FrameProps,
} from './components/frame/base.component'
export { default as SetupFrame, useSetupFrame } from './components/frame/setup.component'
export { Frame as FrameTemplate } from './components/frame'
export {
	default as BasePopover,
	propsPopover,
	emitsPopover,
	type PopoverProps,
} from './components/popover/base.component'
export { default as SetupPopover, useSetupPopover } from './components/popover/setup.component'
export { Popover as PopoverTemplate } from './components/popover'
export {
	default as BaseTooltip,
	propsTooltip,
	emitsTooltip,
	type TooltipProps,
} from './components/tooltip/base.component'
export { default as SetupTooltip, useSetupTooltip } from './components/tooltip/setup.component'
export { Tooltip as TooltipTemplate } from './components/tooltip'
export {
	default as BaseDialog,
	propsDialog,
	emitsDialog,
	type DialogProps,
} from './components/dialog/base.component'
export { default as SetupDialog, useSetupDialog } from './components/dialog/setup.component'
export { Dialog as DialogTemplate } from './components/dialog'
export {
	default as BaseDrawer,
	propsDrawer,
	emitsDrawer,
	type DrawerProps,
} from './components/drawer/base.component'
export { default as SetupDrawer, useSetupDrawer } from './components/drawer/setup.component'
export { Drawer as DrawerTemplate } from './components/drawer'

// Keep declaration emit for existing components on the original adapter types.
export type TBinding<C extends IComponentContract, TProps> = TAdapterBinding<C, TProps>
export type TClosedComponent<TComponent extends new (...args: any[]) => ComponentPublicInstance> =
	TAdapterClosedComponent<TComponent>

export {
	default as BaseBreadcrumbs,
	propsBreadcrumbs,
	emitsBreadcrumbs,
	type BreadcrumbsProps,
} from './components/breadcrumbs/base.component'
export {
	default as SetupBreadcrumbs,
	useSetupBreadcrumbs,
} from './components/breadcrumbs/setup.component'
export { Breadcrumbs as BreadcrumbsTemplate } from './components/breadcrumbs'
export {
	default as BaseBreadcrumbsItem,
	propsBreadcrumbsItem,
	emitsBreadcrumbsItem,
	type BreadcrumbsItemProps,
} from './components/breadcrumbs/item/base.component'
export {
	default as SetupBreadcrumbsItem,
	useSetupBreadcrumbsItem,
} from './components/breadcrumbs/item/setup.component'
export { BreadcrumbsItem as BreadcrumbsItemTemplate } from './components/breadcrumbs/item'
export {
	default as BaseCalendar,
	propsCalendar,
	emitsCalendar,
	type CalendarProps,
} from './components/calendar/base.component'
export { default as SetupCalendar, useSetupCalendar } from './components/calendar/setup.component'
export { Calendar as CalendarTemplate } from './components/calendar'
export {
	default as BaseCalendarItem,
	propsCalendarItem,
	emitsCalendarItem,
	type CalendarItemProps,
} from './components/calendar/item/base.component'
export {
	default as SetupCalendarItem,
	useSetupCalendarItem,
} from './components/calendar/item/setup.component'
export { CalendarItem as CalendarItemTemplate } from './components/calendar/item'
export {
	default as BasePagination,
	propsPagination,
	emitsPagination,
	type PaginationProps,
} from './components/pagination/base.component'
export {
	default as SetupPagination,
	useSetupPagination,
} from './components/pagination/setup.component'
export { Pagination as PaginationTemplate } from './components/pagination'
export {
	default as BaseToggleGroup,
	propsToggleGroup,
	emitsToggleGroup,
	type ToggleGroupProps,
} from './components/toggle-group/base.component'
export {
	default as SetupToggleGroup,
	useSetupToggleGroup,
} from './components/toggle-group/setup.component'
export { ToggleGroup as ToggleGroupTemplate } from './components/toggle-group'
export {
	default as BaseToggleGroupItem,
	propsToggleGroupItem,
	emitsToggleGroupItem,
	type ToggleGroupItemProps,
} from './components/toggle-group/item/base.component'
export {
	default as SetupToggleGroupItem,
	useSetupToggleGroupItem,
} from './components/toggle-group/item/setup.component'
export { ToggleGroupItem as ToggleGroupItemTemplate } from './components/toggle-group/item'

export {
	default as BaseStepper,
	propsStepper,
	emitsStepper,
	type StepperProps,
} from './components/stepper/base.component'
export { default as SetupStepper, useSetupStepper } from './components/stepper/setup.component'
export { Stepper as StepperTemplate } from './components/stepper'
export {
	default as BaseStepperItem,
	propsStepperItem,
	emitsStepperItem,
	type StepperItemProps,
} from './components/stepper/item/base.component'
export {
	default as SetupStepperItem,
	useSetupStepperItem,
} from './components/stepper/item/setup.component'
export { StepperItem as StepperItemTemplate } from './components/stepper'
export {
	default as BaseStepperContent,
	propsStepperContent,
	emitsStepperContent,
	type StepperContentProps,
} from './components/stepper/content/base.component'
export {
	default as SetupStepperContent,
	useSetupStepperContent,
} from './components/stepper/content/setup.component'
export { StepperContent as StepperContentTemplate } from './components/stepper'
export {
	default as BaseToasts,
	propsToasts,
	emitsToasts,
	type ToastsProps,
} from './components/toasts/base.component'
export { default as SetupToasts, useSetupToasts } from './components/toasts/setup.component'
export { Toasts as ToastsTemplate } from './components/toasts'
export {
	default as BaseTree,
	propsTree,
	emitsTree,
	type TreeProps,
} from './components/tree/base.component'
export { default as SetupTree, useSetupTree } from './components/tree/setup.component'
export { Tree as TreeTemplate } from './components/tree'

export {
	default as BaseAlertDialog,
	propsAlertDialog,
	emitsAlertDialog,
	type AlertDialogProps,
} from './components/alert-dialog/base.component'
export {
	default as SetupAlertDialog,
	useSetupAlertDialog,
} from './components/alert-dialog/setup.component'
export { AlertDialog as AlertDialogTemplate } from './components/alert-dialog'
export {
	default as BaseDatePicker,
	propsDatePicker,
	emitsDatePicker,
	type DatePickerProps,
} from './components/date-picker/base.component'
export {
	default as SetupDatePicker,
	useSetupDatePicker,
} from './components/date-picker/setup.component'
export { DatePicker as DatePickerTemplate } from './components/date-picker'
export {
	default as BaseGuide,
	propsGuide,
	emitsGuide,
	type GuideProps,
} from './components/guide/base.component'
export { default as SetupGuide, useSetupGuide } from './components/guide/setup.component'
export { Guide as GuideTemplate } from './components/guide'

export {
	default as BaseField,
	propsField,
	emitsField,
	type FieldProps,
} from './components/field/base.component'
export { default as SetupField, useSetupField } from './components/field/setup.component'
export { Field as FieldTemplate } from './components/field'

export {
	default as BaseLabel,
	propsLabel,
	emitsLabel,
	type LabelProps,
} from './components/label/base.component'
export { default as SetupLabel, useSetupLabel } from './components/label/setup.component'
export { Label as LabelTemplate } from './components/label'

export {
	default as BaseDateInput,
	propsDateInput,
	emitsDateInput,
	type DateInputProps,
} from './components/date-input/base.component'
export {
	default as SetupDateInput,
	useSetupDateInput,
} from './components/date-input/setup.component'
export { DateInput as DateInputTemplate } from './components/date-input'

export {
	default as BaseNumberInput,
	propsNumberInput,
	emitsNumberInput,
	type NumberInputProps,
} from './components/number-input/base.component'
export {
	default as SetupNumberInput,
	useSetupNumberInput,
} from './components/number-input/setup.component'
export { NumberInput as NumberInputTemplate } from './components/number-input'

export {
	default as BaseSlider,
	propsSlider,
	emitsSlider,
	type SliderProps,
} from './components/slider/base.component'
export { default as SetupSlider, useSetupSlider } from './components/slider/setup.component'
export { Slider as SliderTemplate } from './components/slider'

export {
	default as BaseRating,
	propsRating,
	emitsRating,
	type RatingProps,
} from './components/rating/base.component'
export { default as SetupRating, useSetupRating } from './components/rating/setup.component'
export { Rating as RatingTemplate } from './components/rating'

export {
	default as BaseFileUpload,
	propsFileUpload,
	emitsFileUpload,
	type FileUploadProps,
} from './components/file-upload/base.component'
export {
	default as SetupFileUpload,
	useSetupFileUpload,
} from './components/file-upload/setup.component'
export { FileUpload as FileUploadTemplate } from './components/file-upload'

export {
	default as BaseProgressLinear,
	propsProgressLinear,
	emitsProgressLinear,
	type ProgressLinearProps,
} from './components/progress-linear/base.component'
export {
	default as SetupProgressLinear,
	useSetupProgressLinear,
} from './components/progress-linear/setup.component'
export { ProgressLinear as ProgressLinearTemplate } from './components/progress-linear'

export {
	default as BaseProgressSpinner,
	propsProgressSpinner,
	emitsProgressSpinner,
	type ProgressSpinnerProps,
} from './components/progress-spinner/base.component'
export {
	default as SetupProgressSpinner,
	useSetupProgressSpinner,
} from './components/progress-spinner/setup.component'
export { ProgressSpinner as ProgressSpinnerTemplate } from './components/progress-spinner'

export {
	default as BaseSkeleton,
	propsSkeleton,
	emitsSkeleton,
	type SkeletonProps,
} from './components/skeleton/base.component'
export { default as SetupSkeleton, useSetupSkeleton } from './components/skeleton/setup.component'
export { Skeleton as SkeletonTemplate } from './components/skeleton'

export {
	default as BaseSeparator,
	propsSeparator,
	emitsSeparator,
	type SeparatorProps,
} from './components/separator/base.component'
export {
	default as SetupSeparator,
	useSetupSeparator,
} from './components/separator/setup.component'
export { Separator as SeparatorTemplate } from './components/separator'

export {
	default as BaseAlert,
	propsAlert,
	emitsAlert,
	type AlertProps,
} from './components/alert/base.component'
export { default as SetupAlert, useSetupAlert } from './components/alert/setup.component'
export { Alert as AlertTemplate } from './components/alert'

export {
	default as BaseAvatar,
	propsAvatar,
	emitsAvatar,
	type AvatarProps,
} from './components/avatar/base.component'
export { default as SetupAvatar, useSetupAvatar } from './components/avatar/setup.component'
export { Avatar as AvatarTemplate } from './components/avatar'

export {
	default as BaseAvatarGroup,
	propsAvatarGroup,
	emitsAvatarGroup,
	type AvatarGroupProps,
} from './components/avatar/group/base.component'
export {
	default as SetupAvatarGroup,
	useSetupAvatarGroup,
} from './components/avatar/group/setup.component'
export { AvatarGroup as AvatarGroupTemplate } from './components/avatar'

export {
	default as BaseCodeBlock,
	propsCodeBlock,
	emitsCodeBlock,
	type CodeBlockProps,
} from './components/code-block/base.component'
export {
	default as SetupCodeBlock,
	useSetupCodeBlock,
} from './components/code-block/setup.component'
export { CodeBlock as CodeBlockTemplate } from './components/code-block'

export {
	default as BaseScroller,
	propsScroller,
	emitsScroller,
	type ScrollerProps,
} from './components/scroller/base.component'
export { default as SetupScroller, useSetupScroller } from './components/scroller/setup.component'
export { Scroller as ScrollerTemplate } from './components/scroller'

export {
	default as BaseSidebar,
	propsSidebar,
	emitsSidebar,
	type SidebarProps,
} from './components/sidebar/base.component'
export { default as SetupSidebar, useSetupSidebar } from './components/sidebar/setup.component'
export { Sidebar as SidebarTemplate } from './components/sidebar'

export {
	default as BaseSidebarItem,
	propsSidebarItem,
	emitsSidebarItem,
	type SidebarItemProps,
} from './components/sidebar/item/base.component'
export {
	default as SetupSidebarItem,
	useSetupSidebarItem,
} from './components/sidebar/item/setup.component'
export { SidebarItem as SidebarItemTemplate } from './components/sidebar'

export {
	default as BaseSplitter,
	propsSplitter,
	emitsSplitter,
	type SplitterProps,
} from './components/splitter/base.component'
export { default as SetupSplitter, useSetupSplitter } from './components/splitter/setup.component'
export { Splitter as SplitterTemplate } from './components/splitter'

export {
	default as BaseSplitterPanel,
	propsSplitterPanel,
	emitsSplitterPanel,
	type SplitterPanelProps,
} from './components/splitter/panel/base.component'
export {
	default as SetupSplitterPanel,
	useSetupSplitterPanel,
} from './components/splitter/panel/setup.component'
export { SplitterPanel as SplitterPanelTemplate } from './components/splitter'

export {
	default as BaseSplitterHandle,
	propsSplitterHandle,
	emitsSplitterHandle,
	type SplitterHandleProps,
} from './components/splitter/handle/base.component'
export {
	default as SetupSplitterHandle,
	useSetupSplitterHandle,
} from './components/splitter/handle/setup.component'
export { SplitterHandle as SplitterHandleTemplate } from './components/splitter'

export {
	default as BaseVirtual,
	propsVirtual,
	emitsVirtual,
	type VirtualProps,
} from './components/virtual/base.component'
export { default as SetupVirtual, useSetupVirtual } from './components/virtual/setup.component'
export { Virtual as VirtualTemplate } from './components/virtual'

export {
	default as BasePinInput,
	propsPinInput,
	emitsPinInput,
	type PinInputProps,
} from './components/pin-input/base.component'
export { default as SetupPinInput, useSetupPinInput } from './components/pin-input/setup.component'
export { PinInput as PinInputTemplate } from './components/pin-input'
