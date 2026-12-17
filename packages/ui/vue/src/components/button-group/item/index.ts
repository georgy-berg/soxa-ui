import type { TClosedComponent } from '../../../adapter'
import ButtonGroupItemComponent from './Item.vue'

export * from './base.component'
export { default as BaseButtonGroupItem } from './base.component'

export const ButtonGroupItem: TClosedComponent<typeof ButtonGroupItemComponent> =
	ButtonGroupItemComponent
