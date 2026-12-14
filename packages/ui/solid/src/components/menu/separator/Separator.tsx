import { Show, type JSX } from 'solid-js'
import { Root, createRootProps } from '../../../adapter'
import { setupMenuSeparator } from './setup.component'
import type { MenuSeparatorProps } from './base.component'

/** Разделитель меню: корень без содержимого. */
export function MenuSeparator(props: MenuSeparatorProps): JSX.Element {
	return renderMenuSeparator(setupMenuSeparator(props), props)
}

/** What the menu separator markup needs from its binding. */
export type TMenuSeparatorBinding = Pick<
	ReturnType<typeof setupMenuSeparator>,
	'ref' | 'forwardProps' | 'state'
>

/** Menu separator markup over its binding. */
export function renderMenuSeparator(
	binding: TMenuSeparatorBinding,
	_props: MenuSeparatorProps,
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
