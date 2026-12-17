import type { TClosedComponent } from '../../adapter'
import ButtonGroupComponent from './ButtonGroup.vue'
export { default as BaseButtonGroup, emitsButtonGroup, propsButtonGroup } from './base.component'
export type { ButtonGroupProps } from './base.component'
export const ButtonGroup: TClosedComponent<typeof ButtonGroupComponent> = ButtonGroupComponent
