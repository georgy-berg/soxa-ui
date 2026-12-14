import { Index, Show, type JSX } from 'solid-js'
import { Root, createRootProps, createPartProps, fieldText } from '../../adapter'
import { setupPinInput } from './setup.component'
import type { PinInputProps } from './base.component'

export function PinInput(props: PinInputProps): JSX.Element {
	return renderPinInput(setupPinInput(props))
}

export type TPinInputBinding = Pick<
	ReturnType<typeof setupPinInput>,
	'ref' | 'state' | 'forwardProps'
>

export function renderPinInput(binding: TPinInputBinding): JSX.Element {
	const state = binding.state

	const root = createRootProps(() => ({
		state,
		sets: [state.attrs, state.aria, state.dataset],
		forward: binding.forwardProps(),
	}))

	return (
		<Show when={state.rendered}>
			<Root tag={state.tag} attributes={root} ref={binding.ref}>
				<Index each={state.pin_fields}>
					{(field) => {
						const text = fieldText(() => field().value)
						const attributes = createPartProps(() => field().attrs)
						return (
							<Show
								when={field().index >= 0}
								fallback={
									<span class="so-pin-input__separator" {...attributes()}>
										{field().literal}
									</span>
								}
							>
								<input
									class="so-pin-input__cell"
									{...attributes()}
									disabled={field().disabled}
									readonly={field().readonly}
									required={field().required}
									{...text}
								/>
							</Show>
						)
					}}
				</Index>
				<input
					type="hidden"
					name={state.name}
					value={state.text}
					disabled={state.disabled}
					form={state.form || undefined}
				/>
			</Root>
		</Show>
	)
}
