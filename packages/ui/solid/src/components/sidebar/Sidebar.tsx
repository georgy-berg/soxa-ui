import { Show, type JSX } from 'solid-js'
import { Root, createRootProps, renderSlot } from '../../adapter'
import type { SidebarProps } from './base.component'
import { setupSidebar } from './setup.component'

export function Sidebar(props: SidebarProps): JSX.Element {
	return renderSidebar(setupSidebar(props), props)
}

export type TSidebarBinding = Pick<
	ReturnType<typeof setupSidebar>,
	'state' | 'forwardProps' | 'ref'
>

export function renderSidebar(binding: TSidebarBinding, props: SidebarProps): JSX.Element {
	const state = binding.state
	const attributes = createRootProps(() => ({
		state,
		sets: [state.attrs, state.aria, state.dataset],
		forward: binding.forwardProps(),
	}))

	return (
		<Show when={state.rendered}>
			<Root tag={state.tag} attributes={attributes} ref={binding.ref}>
				<div class="so-sidebar__content" inert={state.offcanvasHidden}>
					{renderSlot(props.children, {
						get collapsed() {
							return state.collapsed ?? false
						},
					})}
				</div>
			</Root>
		</Show>
	)
}
