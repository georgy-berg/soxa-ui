import { ButtonGroupDescriptor } from '@soxa-ui/setup'
import type { IButtonGroup } from '@soxa-ui/core'
import { ElementBase, defineElement } from '../../adapter'
import type { TElementClassOf, TElementType } from '../../adapter'
import { buttonGroupTemplate } from './button-group.template'
import { setupButtonGroup } from './setup.component'

export const TButtonGroupElement: TElementClassOf<
	typeof HTMLSpanElement,
	typeof ButtonGroupDescriptor,
	IButtonGroup
> = ElementBase(HTMLSpanElement, {
	descriptor: ButtonGroupDescriptor,
	template: buttonGroupTemplate,
	root: { strategy: 'host' },
	setup: setupButtonGroup,
})
defineElement('so-button-group', TButtonGroupElement, 'span')
export type TButtonGroupElementProps = TElementType<typeof TButtonGroupElement>
