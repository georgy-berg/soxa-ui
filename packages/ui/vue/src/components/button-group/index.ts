import { withParts } from '@soxa-ui/setup'
import type { TClosedComponent } from '../../adapter'
import ButtonGroupComponent from './ButtonGroup.vue'
import { ButtonGroupItem } from './item'

export { default as BaseButtonGroup } from './base.component'
export * from './base.component'
export * from './item'

const ButtonGroupOwner: TClosedComponent<typeof ButtonGroupComponent> = ButtonGroupComponent

export const ButtonGroup = withParts(ButtonGroupOwner, { Item: ButtonGroupItem })
