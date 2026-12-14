import { Show, type JSX } from 'solid-js'
import { Root, createRootProps } from '../../../adapter'
import { setupSelectSeparator } from './setup.component'
import type { SelectSeparatorProps } from './base.component'

export function SelectSeparator(props: SelectSeparatorProps): JSX.Element {
	return renderSelectSeparator(setupSelectSeparator(props), props)
}

/** What the select separator markup needs from its binding. */
export type TSelectSeparatorBinding = Pick<
	ReturnType<typeof setupSelectSeparator>,
	'ref' | 'forwardProps' | 'state'
>

/** Select separator markup over its binding. */
export function renderSelectSeparator(
	binding: TSelectSeparatorBinding,
	_props: SelectSeparatorProps,
): JSX.Element {
	const state = binding.state
	const root = createRootProps(() => ({
		state,
		sets: [state.attrs, state.aria, state.dataset],
		forward: binding.forwardProps(),
	}))

	return (
		<Show when={state.rendered}>
			<Root tag={state.tag} attributes={root} ref={binding.ref} />
		</Show>
	)
}
