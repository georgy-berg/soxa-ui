import type { ElementType, ReactElement } from 'react'
import { Elevate, renderSlot, toRootProps } from '../../adapter'
import { useSetupButtonGroup } from './setup.component'
import type { ButtonGroupProps } from './base.component'

export function ButtonGroup(props: ButtonGroupProps): ReactElement | null {
	return renderButtonGroup(useSetupButtonGroup(props), props)
}

export type TButtonGroupBinding = Pick<
	ReturnType<typeof useSetupButtonGroup>,
	'ref' | 'layer' | 'forwardProps' | 'state'
>

export function renderButtonGroup(
	{ ref, forwardProps, state, layer }: TButtonGroupBinding,
	props: ButtonGroupProps,
): ReactElement | null {
	if (!state.rendered) return null
	const Tag = state.tag as ElementType
	return (
		<Tag {...toRootProps(ref, state, [state.attrs, state.aria, state.dataset], forwardProps)}>
			<Elevate layer={layer}>{renderSlot(props.children)}</Elevate>
		</Tag>
	)
}
