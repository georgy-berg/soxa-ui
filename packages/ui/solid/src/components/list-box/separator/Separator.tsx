import { Show, type JSX } from 'solid-js'
import { Root, createRootProps } from '../../../adapter'
import { setupListBoxSeparator } from './setup.component'
import type { ListBoxSeparatorProps } from './base.component'

export function ListBoxSeparator(props: ListBoxSeparatorProps): JSX.Element {
	return renderListBoxSeparator(setupListBoxSeparator(props), props)
}

/** What the list box separator markup needs from its binding. */
export type TListBoxSeparatorBinding = Pick<
	ReturnType<typeof setupListBoxSeparator>,
	'ref' | 'forwardProps' | 'state'
>

/** List box separator markup over its binding. */
export function renderListBoxSeparator(
	binding: TListBoxSeparatorBinding,
	_props: ListBoxSeparatorProps,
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
