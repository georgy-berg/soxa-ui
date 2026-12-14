import { Show, type JSX } from 'solid-js'
import { Root, createRootProps, renderSlot } from '../../../adapter'
import { setupStepperContent } from './setup.component'
import type { StepperContentProps } from './base.component'

export function StepperContent(props: StepperContentProps): JSX.Element {
	return renderStepperContent(setupStepperContent(props), props)
}

export type TStepperContentBinding = Pick<
	ReturnType<typeof setupStepperContent>,
	'ref' | 'forwardProps' | 'state'
>

export function renderStepperContent(
	binding: TStepperContentBinding,
	props: StepperContentProps,
): JSX.Element {
	const state = binding.state
	const root = createRootProps(() => ({
		state,
		sets: [state.attrs, state.dataset, state.aria],
		forward: binding.forwardProps(),
	}))

	return (
		<Show when={state.rendered && state.active}>
			<Root tag={state.tag} attributes={root} ref={binding.ref}>
				{renderSlot(props.children)}
			</Root>
		</Show>
	)
}
