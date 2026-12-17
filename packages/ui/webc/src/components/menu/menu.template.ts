/**
 * Shared panel and trigger bindings for Menu and MenuButton.
 */

import { TButtonElement, type TButtonElementProps } from '../button'
import type { IMenuButton, IMenu, TMenuCollectionFacade } from '@soxa-ui/core'
import { DEFAULT_SLOT } from '@soxa-ui/setup'
import {
	bind,
	createDetail,
	lend,
	ownerAttributes,
	ownerClasses,
	type ITemplate,
	patch,
} from '../../adapter'
import { TFrameElement, type TFrameElementProps } from '../frame'
import { drawItems, drawItemsIn } from './items'
import { roleIconOf } from './row'
import type { TMenuOutputs } from './setup.component'

const panels = new WeakMap<HTMLElement, TFrameElementProps>()

function triggerOf(nodes: readonly ChildNode[]): Element | undefined {
	return nodes.find((node): node is Element => node instanceof Element)
}

const buttons = new WeakMap<HTMLElement, TButtonElementProps>()
const sharedMenuTemplate: ITemplate<IMenu | IMenuButton, TMenuCollectionFacade, TMenuOutputs> = {
	create: (root, { hasSlot }) => {
		const { ownerDocument } = root
		const panel = createDetail(ownerDocument, TFrameElement, {
			embedded: 'menu.frame',
			attributes: { tabindex: '-1' },
		})
		const list = ownerDocument.createElement('div')

		panel.strategy = 'fixed'
		panel.anchor_anchor = root
		panel.anchor_offset = 4
		list.className = 'so-menu__list'

		// Attach the list before connecting the panel so each element mounts once.
		lend(panel, DEFAULT_SLOT, list)
		root.appendChild(panel)

		if (!hasSlot(DEFAULT_SLOT)) drawItemsIn(root, list)

		panels.set(root, panel)

		return {
			slots: {
				trigger: { mode: 'before', node: panel },
				default: { mode: 'append', node: list },
				item: { mode: 'sample' },
				'item-leading': { mode: 'sample' },
				'item-trailing': { mode: 'sample' },
				'item-header': { mode: 'sample' },
				'item-arrow-icon': { mode: 'sample' },
				'item-content': { mode: 'sample' },
			},
		}
	},

	bindings: [
		bind(['open', 'placement', 'point', 'visible'], ({ root, state }) => {
			const panel = panels.get(root)

			if (!panel) return

			const visible = state.visible === true && state.open === true
			const point = state.point ?? null

			patch(panel, { visible, anchor_placement: state.placement, anchor_point: point })
		}),

		bind('panelClasses', ({ root, state }) => {
			const panel = panels.get(root)

			if (panel) ownerClasses(panel, state.panelClasses)
		}),

		bind(['aria', 'dismiss_ownerAttribute'], ({ root, state }) => {
			const panel = panels.get(root)

			if (panel) ownerAttributes(panel, { ...state.aria, ...state.dismiss_ownerAttribute })
		}),

		// Apply the trigger attributes directly to the built-in button or the first slotted element.
		bind(['triggerAria', 'triggerDataset'], ({ root, ctrl, state, slotted }) => {
			const button = buttons.get(root)

			if (button && ctrl && 'triggerButton' in ctrl && button.ctrl !== ctrl.triggerButton)
				button.ctrl = ctrl.triggerButton

			const trigger = button ?? triggerOf(slotted('trigger'))

			if (trigger) ownerAttributes(trigger, { ...state.triggerAria, ...state.triggerDataset })
		}),

		// Delay both slotted and data-driven items until the first opening.
		bind('contentRendered', ({ state, showSlot }) => {
			showSlot(DEFAULT_SLOT, state.contentRendered === true)
		}),

		bind(['sections', 'submenus', 'groupSeparators', 'contentRendered'], (ctx) => {
			if (ctx.state.contentRendered !== true) return

			drawItems(
				ctx,
				ctx.state.sections,
				ctx.state.submenus,
				ctx.state.groupSeparators === true,
			)
		}),
	],
}

export const menuTemplate: ITemplate<IMenu, TMenuCollectionFacade, TMenuOutputs> =
	sharedMenuTemplate
export const menuButtonTemplate: ITemplate<IMenuButton, TMenuCollectionFacade, TMenuOutputs> = {
	create(root, ctx) {
		const parts = sharedMenuTemplate.create(root, ctx)
		const button = createDetail(root.ownerDocument, TButtonElement, {
			embedded: 'menu-button.trigger',
			attributes: { type: 'button' },
		})

		lend(button, 'trailing', roleIconOf(root.ownerDocument, 'menu-button.arrow', 'arrowDown'))
		buttons.set(root, button)
		root.prepend(button)

		return parts
	},
	bindings: sharedMenuTemplate.bindings,
}
