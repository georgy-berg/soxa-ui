import { Show, type Accessor, type JSX } from 'solid-js'
import {
	Root,
	clickAction,
	createPartProps,
	createRootProps,
	renderSlot,
	resolveSlot,
	roleIcon,
	toControlAttrs,
	toRootForward,
} from '../../../adapter'
import { Button } from '../../button'
import { Icon } from '../../icon'
import { setupAccordionItem } from './setup.component'
import type { AccordionItemAttributes, AccordionItemProps } from './base.component'

/** Стрелка без слота — иконка по роли. */
const ARROW = roleIcon('arrowRight')

/**
 * Секция: заголовок — Button с `aria`, панель — узел с набором `contentAria`. Класс
 * стрелки — на обёртке, а не на иконке: тема поворачивает и подменённую слотом.
 */
export function AccordionItem(props: AccordionItemProps): JSX.Element {
	return renderAccordionItem(setupAccordionItem(props), props)
}

/** What the section markup needs from its binding. */
export type TAccordionItemBinding = Pick<
	ReturnType<typeof setupAccordionItem>,
	'ref' | 'forwardProps' | 'state' | 'ctrl' | 'context'
>

/** Section markup over its binding. */
export function renderAccordionItem(
	binding: TAccordionItemBinding,
	props: AccordionItemProps,
): JSX.Element {
	const state = binding.state
	const context = binding.context
	const root = createRootProps(() => ({
		state,
		sets: [state.dataset, state.attrs],
		forward: toRootForward(binding.forwardProps()),
	}))
	const contentAria = createPartProps(() => state.contentAria)
	const title = resolveSlot(
		() => props.header,
		() => ({ item: binding.ctrl, text: state.text ?? '', selected: state.selected ?? false }),
	)
	const arrowIcon = resolveSlot(
		() => props['arrow-icon'],
		() => ({ item: binding.ctrl }),
	)

	/** The header's attributes: all of the consumer's but the class and the style. */
	const header = () => toControlAttrs<AccordionItemAttributes>(binding.forwardProps())
	const toggle = clickAction(() => context?.adapters.selection.toggle())

	/** Стрелка стороны: слот, а без него — иконка, если стрелка на этой стороне. */
	const arrow = (side: 'start' | 'end', icon: Accessor<JSX.Element | undefined>) => (
		<Show when={state.arrowPlacement === side}>
			<span class="so-accordion-item__arrow">
				{icon() ?? <Icon embedded="accordion.arrow" tag={ARROW} size={state.size} />}
			</span>
		</Show>
	)

	return (
		<Show when={state.rendered}>
			<Root tag={state.tag} attributes={root} ref={binding.ref}>
				<Button
					embedded="accordion.header"
					type="button"
					class="so-accordion-item__header"
					view={state.view}
					disabled={state.disabled}
					size={state.size}
					variant={state.variant}
					{...state.aria}
					{...header()}
					ref={toggle}
					leading={
						<>
							{arrow('start', arrowIcon)}
							{renderSlot(props.leading, { item: binding.ctrl })}
						</>
					}
					trailing={
						<>
							{renderSlot(props.trailing, { item: binding.ctrl })}
							{arrow('end', arrowIcon)}
						</>
					}
				>
					{title() ?? state.text}
				</Button>
				<div class="so-accordion-item__body">
					<div class="so-accordion-item__content" {...contentAria()}>
						{renderSlot(props.children, { item: binding.ctrl })}
					</div>
				</div>
			</Root>
		</Show>
	)
}
