import { For, Show, type JSX } from 'solid-js'
import { Elevate, ResolvedSlot, createRootProps, relaySlot, renderSlot } from '../../adapter'
import { AccordionItem } from './item'
import { setupAccordion } from './setup.component'
import type { AccordionProps } from './base.component'

/** Набор раскрывающихся секций: секции — содержимое или `shown`. */
export function Accordion(props: AccordionProps): JSX.Element {
	return renderAccordion(setupAccordion(props), props)
}

/** What the accordion markup needs from its binding. */
export type TAccordionBinding = Pick<
	ReturnType<typeof setupAccordion>,
	'ref' | 'forwardProps' | 'state' | 'layer'
>

/** Accordion markup over its binding. */
export function renderAccordion(binding: TAccordionBinding, props: AccordionProps): JSX.Element {
	const state = binding.state
	const root = createRootProps(() => ({
		state,
		sets: [state.attrs],
		forward: binding.forwardProps(),
	}))

	return (
		<Show when={state.rendered}>
			<div {...root()} ref={binding.ref}>
				<Elevate layer={binding.layer}>
					<ResolvedSlot
						content={props.children}
						fallback={
							<For each={state.shown}>
								{(item) => (
									<AccordionItem
										ctrl={item}
										arrow-icon={renderSlot(props['item-arrow-icon'], {
											item,
										})}
										leading={renderSlot(props['item-leading'], { item })}
										header={relaySlot(props.item, { item })}
										trailing={renderSlot(props['item-trailing'], { item })}
									>
										{renderSlot(props['item-content'], { item })}
									</AccordionItem>
								)}
							</For>
						}
					/>
				</Elevate>
			</div>
		</Show>
	)
}
