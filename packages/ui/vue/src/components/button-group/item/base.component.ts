import { useEmits, useProps } from '../../../adapter'
import type { TEmits, TProps, UseProps } from '../../../types/common'
import { ButtonGroupItemDescriptor } from '@soxa-ui/setup'
import type { IButtonGroupItem } from '@soxa-ui/core'

export const emitsButtonGroupItem: TEmits = useEmits(ButtonGroupItemDescriptor())

export const propsButtonGroupItem: TProps = useProps(ButtonGroupItemDescriptor()) as TProps

export type ButtonGroupItemProps = UseProps<typeof ButtonGroupItemDescriptor, IButtonGroupItem>

export default {
	name: 'BaseButtonGroupItem',
	emits: emitsButtonGroupItem,
	props: propsButtonGroupItem,
}
