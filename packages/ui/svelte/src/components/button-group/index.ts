import { withParts } from '@soxa-ui/setup'
import ButtonGroupComponent from './ButtonGroup.svelte'
import { ButtonGroupItem } from './item'

export * from './base.component'
export * from './item'

export const ButtonGroup = withParts(ButtonGroupComponent, { Item: ButtonGroupItem })
