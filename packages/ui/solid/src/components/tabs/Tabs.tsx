import { For, Show, type JSX } from 'solid-js'
import {
	Elevate,
	ResolvedSlot,
	createPartProps,
	createRootProps,
	relaySlot,
	renderSlot,
	toControlAttrs,
	toRootForward,
} from '../../adapter'
import { TabsItem } from './item'
import { setupTabs } from './setup.component'
import type { TabsAttributes, TabsProps } from './base.component'

/**
 * Набор табов: ряд (`so-tabs__bar`) со списком (`so-tabs__list`), на котором набор
 * `aria` и атрибуты потребителя, и панели — слот `content` вне ряда, иначе панель
 * оказалась бы в `[role=tablist]`. Слоты `leading` и `trailing` — в ряду по краям
 * списка, а не в нём: в `tablist` ARIA пускает только `tab`. Тема рисует вид от
 * корня дочерними комбинаторами: ряд и панели — дети корня, список — ребёнок ряда.
 */
export function Tabs(props: TabsProps): JSX.Element {
	return renderTabs(setupTabs(props), props)
}

/** What the tabs markup needs from its binding. */
export type TTabsBinding = Pick<
	ReturnType<typeof setupTabs>,
	'ref' | 'forwardProps' | 'state' | 'layer'
>

/** Tabs markup over its binding. */
export function renderTabs(binding: TTabsBinding, props: TabsProps): JSX.Element {
	const state = binding.state
	const root = createRootProps(() => ({
		state,
		sets: [state.attrs, state.dataset],
		forward: toRootForward(binding.forwardProps()),
	}))
	const scrollAttrs = createPartProps(() => state.scrollAttrs)
	const aria = createPartProps(() => state.aria)
	const control = createPartProps(() => toControlAttrs<TabsAttributes>(binding.forwardProps()))

	return (
		<Show when={state.rendered}>
			<div {...root()} ref={binding.ref}>
				<Elevate layer={binding.layer}>
					<div class="so-tabs__bar" {...scrollAttrs()}>
						<ResolvedSlot content={props.leading}>
							{(leading) => <div class="so-tabs__leading">{leading()}</div>}
						</ResolvedSlot>
						<div class="so-tabs__list" {...aria()} {...control()}>
							<ResolvedSlot
								content={props.children}
								fallback={
									<For each={state.shown}>
										{(item) => (
											<TabsItem
												ctrl={item}
												leading={renderSlot(props['item-leading'], {
													item,
												})}
												trailing={renderSlot(props['item-trailing'], {
													item,
												})}
												close-icon={renderSlot(props['item-close-icon'], {
													item,
												})}
											>
												{relaySlot(props.item, { item })}
											</TabsItem>
										)}
									</For>
								}
							/>
						</div>
						<ResolvedSlot content={props.trailing}>
							{(trailing) => <div class="so-tabs__trailing">{trailing()}</div>}
						</ResolvedSlot>
					</div>
					{renderSlot(props.content)}
				</Elevate>
			</div>
		</Show>
	)
}
