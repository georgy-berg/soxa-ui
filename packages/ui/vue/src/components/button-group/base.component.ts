import { useEmits, useProps } from '../../adapter'
import type { TEmits, TProps, UseProps } from '../../types/common'
import { ButtonGroupDescriptor } from '@soxa-ui/setup'
import type { IButtonGroup } from '@soxa-ui/core'

export const emitsButtonGroup: TEmits = useEmits(ButtonGroupDescriptor())

export const propsButtonGroup: TProps = useProps(ButtonGroupDescriptor()) as TProps

export type ButtonGroupProps = UseProps<typeof ButtonGroupDescriptor, IButtonGroup>

export default {
	name: 'BaseButtonGroup',
	emits: emitsButtonGroup,
	props: propsButtonGroup,
}
