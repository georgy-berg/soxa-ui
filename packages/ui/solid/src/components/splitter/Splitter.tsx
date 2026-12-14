import { Show, type JSX } from 'solid-js'
import { Elevate, Root, createRootProps, renderSlot } from '../../adapter'
import type { SplitterProps } from './base.component'
import { setupSplitter } from './setup.component'

export function SplitterComponent(props: SplitterProps): JSX.Element {
	return renderSplitter(setupSplitter(props), props)
}

export type TSplitterBinding = Pick<
	ReturnType<typeof setupSplitter>,
	'state' | 'forwardProps' | 'ref' | 'layer'
>

export function renderSplitter(binding: TSplitterBinding, props: SplitterProps): JSX.Element {
	const state = binding.state
	const attributes = createRootProps(() => ({
		state,
		sets: [state.attrs, state.aria, state.dataset],
		forward: binding.forwardProps(),
		style: state.splitterStyle,
	}))

	return (
		<Show when={state.rendered}>
			<Root tag={state.tag} attributes={attributes} ref={binding.ref}>
				<Elevate layer={binding.layer}>{renderSlot(props.children)}</Elevate>
			</Root>
		</Show>
	)
}
