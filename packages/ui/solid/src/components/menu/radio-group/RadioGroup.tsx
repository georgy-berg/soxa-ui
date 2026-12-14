import { Show, type JSX } from 'solid-js'
import { Elevate, Root, createPartProps, createRootProps, renderSlot } from '../../../adapter'
import { setupMenuRadioGroup } from './setup.component'
import type { MenuRadioGroupProps } from './base.component'

/** Переключатели меню под общей подписью: роль `group`, а не `radiogroup` (APG). */
export function MenuRadioGroup(props: MenuRadioGroupProps): JSX.Element {
	return renderMenuRadioGroup(setupMenuRadioGroup(props), props)
}

/** What the menu radio group markup needs from its binding. */
export type TMenuRadioGroupBinding = Pick<
	ReturnType<typeof setupMenuRadioGroup>,
	'ref' | 'forwardProps' | 'state' | 'layer'
>

/** Menu radio group markup over its binding. */
export function renderMenuRadioGroup(
	binding: TMenuRadioGroupBinding,
	props: MenuRadioGroupProps,
): JSX.Element {
	const state = binding.state
	const root = createRootProps(() => ({
		state,
		sets: [state.attrs, state.aria, state.dataset],
		forward: binding.forwardProps(),
	}))
	const labelAria = createPartProps(() => state.labelAria)

	return (
		<Show when={state.rendered}>
			<Root tag={state.tag} attributes={root} ref={binding.ref}>
				<Show when={state.label}>
					<div class="so-menu-group__label" {...labelAria()}>
						{state.label}
					</div>
				</Show>
				<Elevate layer={binding.layer}>{renderSlot(props.children)}</Elevate>
			</Root>
		</Show>
	)
}
