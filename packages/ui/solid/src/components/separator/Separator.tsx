import { Show, type JSX } from 'solid-js'
import { Root, createRootProps } from '../../adapter'
import { setupSeparator } from './setup.component'
import type { SeparatorProps } from './base.component'

export function Separator(props: SeparatorProps): JSX.Element {
	return renderSeparator(setupSeparator(props))
}

export type TSeparatorBinding = Pick<
	ReturnType<typeof setupSeparator>,
	'state' | 'forwardProps' | 'ref'
>

export function renderSeparator(binding: TSeparatorBinding): JSX.Element {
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
