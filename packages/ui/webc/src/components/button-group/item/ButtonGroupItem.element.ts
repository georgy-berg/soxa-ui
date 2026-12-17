import { ButtonGroupItemDescriptor } from '@soxa-ui/setup'
import type { IButtonGroupItem } from '@soxa-ui/core'
import { ElementBase, defineElement } from '../../../adapter'
import type { ITemplate, TElementClassOf, TElementOf } from '../../../adapter'
import { buttonTemplate } from '../../button/button.template'
import { setupButtonGroupItem } from './setup.component'

const template: ITemplate<IButtonGroupItem> = buttonTemplate

export const TButtonGroupItemElement: TElementClassOf<
	typeof HTMLButtonElement,
	typeof ButtonGroupItemDescriptor,
	IButtonGroupItem
> = ElementBase(HTMLButtonElement, {
	descriptor: ButtonGroupItemDescriptor,
	template,
	setup: setupButtonGroupItem,
})

defineElement('so-button-group-item', TButtonGroupItemElement, 'button')

export type TButtonGroupItemElementProps = TElementOf<
	HTMLButtonElement,
	typeof ButtonGroupItemDescriptor,
	IButtonGroupItem
>
