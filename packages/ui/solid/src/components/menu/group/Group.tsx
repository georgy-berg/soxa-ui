import { Show, type JSX } from 'solid-js'
import { Elevate, Root, createPartProps, createRootProps, renderSlot } from '../../../adapter'
import { setupMenuGroup } from './setup.component'
import type { MenuGroupProps } from './base.component'

/** Пункты меню под общей подписью `label`; без подписи нет и её узла. */
export function MenuGroup(props: MenuGroupProps): JSX.Element {
	return renderMenuGroup(setupMenuGroup(props), props)
}

/** What the menu group markup needs from its binding. */
export type TMenuGroupBinding = Pick<
	ReturnType<typeof setupMenuGroup>,
	'ref' | 'forwardProps' | 'state' | 'layer'
>

/** Menu group markup over its binding. */
export function renderMenuGroup(binding: TMenuGroupBinding, props: MenuGroupProps): JSX.Element {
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
