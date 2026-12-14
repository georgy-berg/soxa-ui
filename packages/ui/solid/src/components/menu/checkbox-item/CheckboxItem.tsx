import { Show, type JSX } from 'solid-js'
import {
	Root,
	clickAction,
	createRootProps,
	renderSlot,
	resolveSlot,
	roleIcon,
	toControlAttrs,
	toRootForward,
} from '../../../adapter'
import { ItemRow } from '../../item-row'
import { Icon } from '../../icon'
import { setupMenuCheckboxItem } from './setup.component'
import type { MenuCheckboxItemAttributes, MenuCheckboxItemProps } from './base.component'

/** Отметка без слота — иконка из пакета по роли, компонент на роль один на модуль. */
const CHECK = roleIcon('check')

/**
 * Флажок меню: строка пункта с отметкой в начале. Обёртка отметки — и у
 * неотмеченного: по ней тема видит у меню колонку отметок.
 */
export function MenuCheckboxItem(props: MenuCheckboxItemProps): JSX.Element {
	return renderMenuCheckboxItem(setupMenuCheckboxItem(props), props)
}

/** What the menu checkbox item markup needs from its binding. */
export type TMenuCheckboxItemBinding = Pick<
	ReturnType<typeof setupMenuCheckboxItem>,
	'ref' | 'forwardProps' | 'state' | 'context'
>

/** Menu checkbox item markup over its binding. */
export function renderMenuCheckboxItem(
	binding: TMenuCheckboxItemBinding,
	props: MenuCheckboxItemProps,
): JSX.Element {
	const state = binding.state
	const context = binding.context
	const root = createRootProps(() => ({
		state,
		sets: [state.dataset, state.attrs],
		forward: toRootForward(binding.forwardProps()),
	}))
	const content = resolveSlot(
		() => props.children,
		() => ({ text: state.text ?? '', selected: state.selected ?? false }),
	)
	const indicatorIcon = resolveSlot(
		() => props['indicator-icon'],
		() => ({ selected: state.selected ?? false }),
	)

	/** The row's attributes: all of the consumer's but the class and the style. */
	const row = () => toControlAttrs<MenuCheckboxItemAttributes>(binding.forwardProps())
	const toggle = clickAction(() => context?.adapters.menu.toggle())

	return (
		<Show when={state.rendered}>
			<Root tag={state.tag} attributes={root} ref={binding.ref}>
				<ItemRow
					embedded="menu.row"
					tag="div"
					size={state.size}
					disabled={state.disabled}
					{...state.aria}
					{...row()}
					ref={toggle}
					leading={
						<>
							<span class="so-menu-item__indicator" aria-hidden="true">
								{indicatorIcon() ??
									(state.selected ? (
										<Icon
											embedded="menu.indicator"
											tag={CHECK}
											size={state.size}
										/>
									) : null)}
							</span>
							<span class="so-menu-item__icon">{renderSlot(props.leading)}</span>
						</>
					}
					trailing={
						<span class="so-menu-item__shortcut">{renderSlot(props.trailing)}</span>
					}
				>
					{content() ?? state.text}
				</ItemRow>
			</Root>
		</Show>
	)
}
