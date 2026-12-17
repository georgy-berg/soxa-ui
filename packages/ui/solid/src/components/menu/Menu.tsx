import { Show, type JSX } from 'solid-js'
import {
	Elevate,
	ResolvedSlot,
	Root,
	createRootProps,
	liveScope,
	renderSlot,
	toPartClass,
} from '../../adapter'
import { Frame } from '../frame'
import { drawItems } from './submenu/Submenu'
import { setupMenu } from './setup.component'
import type { setupMenuButton } from '../menu-button/setup.component'
import type { MenuProps } from './base.component'

export function Menu(props: MenuProps): JSX.Element {
	return renderMenu(setupMenu(props), props)
}

export type TMenuBinding = Pick<
	ReturnType<typeof setupMenu>,
	'ref' | 'rootElement' | 'forwardProps' | 'state' | 'layer'
>

export function renderMenu(
	binding: TMenuBinding | ReturnType<typeof setupMenuButton>,
	props: MenuProps | Omit<MenuProps, 'ctrl'>,
	triggerSlot: MenuProps['trigger'] = props.trigger,
): JSX.Element {
	const state = binding.state
	const root = createRootProps(() => ({
		state,
		sets: [state.attrs, state.dataset],
		forward: binding.forwardProps(),
	}))
	const trigger = liveScope(() => {
		const { triggerAria, triggerDataset } = state

		return {
			triggerAria:
				!binding.rootElement() && triggerAria?.['aria-controls']
					? { ...triggerAria, 'aria-controls': null }
					: (triggerAria ?? {}),
			triggerDataset: triggerDataset ?? {},
		}
	})

	return (
		<Show when={state.rendered}>
			<Root tag={state.tag} attributes={root} ref={binding.ref}>
				<Elevate layer={binding.layer}>
					{renderSlot(triggerSlot, trigger)}
					<Frame
						embedded="menu.frame"
						class={toPartClass(state.panelClasses)}
						tabindex="-1"
						visible={state.visible && state.open}
						strategy="fixed"
						anchor_anchor={binding.rootElement()}
						anchor_point={state.point}
						anchor_placement={state.placement}
						anchor_offset={4}
						{...state.aria}
						{...state.dismiss_ownerAttribute}
					>
						{/* Keep items mounted after the first opening. */}
						<div class="so-menu__list">
							<Show when={state.contentRendered}>
								<ResolvedSlot
									content={props.children}
									fallback={drawItems(state, props)}
								/>
							</Show>
						</div>
					</Frame>
				</Elevate>
			</Root>
		</Show>
	)
}
