import { withParts } from '@soxa-ui/setup'
import { ButtonGroup as ButtonGroupComponent } from './ButtonGroup'
import { ButtonGroupItem } from './item'

export * from './base.component'
export * from './item'

export const ButtonGroup = withParts(ButtonGroupComponent, { Item: ButtonGroupItem })
