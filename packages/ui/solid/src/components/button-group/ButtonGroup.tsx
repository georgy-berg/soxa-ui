import { Show, type JSX } from 'solid-js'
import { Elevate, Root, createRootProps, renderSlot } from '../../adapter'
import { setupButtonGroup } from './setup.component'
import type { ButtonGroupProps } from './base.component'

export function ButtonGroup(props: ButtonGroupProps): JSX.Element {
	return renderButtonGroup(setupButtonGroup(props), props)
}

export type TButtonGroupBinding = Pick<
	ReturnType<typeof setupButtonGroup>,
	'state' | 'layer' | 'forwardProps' | 'ref'
>

export function renderButtonGroup(
	binding: TButtonGroupBinding,
	props: ButtonGroupProps,
): JSX.Element {
	const state = binding.state
	const root = createRootProps(() => ({
		state,
		sets: [state.attrs, state.aria, state.dataset],
		forward: binding.forwardProps(),
	}))

	return (
		<Show when={state.rendered}>
			<Root tag={state.tag} attributes={root} ref={binding.ref}>
				<Elevate layer={binding.layer}>{renderSlot(props.children)}</Elevate>
			</Root>
		</Show>
	)
}
