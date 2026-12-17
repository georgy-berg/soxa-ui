/**
 * Collection descriptors for menu actions, submenus and checkable items.
 */

import { defineComponent, defineDescriptor } from '../../../../protected/define'
import { TMenuCollectionFacade, TMenuItemCollectionFacade } from '@soxa-ui/core'
import { CollectionDescriptor } from '../collection'
import { GROUP_PROPS } from '../list'

export const MenuCollectionDescriptor = defineDescriptor(() =>
	defineComponent({
		ctor: TMenuCollectionFacade,

		extends: CollectionDescriptor(),

		contribution: {
			props: {
				...GROUP_PROPS,
				sections: { type: Array, protected: true, triggers: ['change:sections'] },
				submenus: { type: Map, protected: true, triggers: ['change:submenus'] },
			},
			events: ['choose', 'change:groupBy', 'change:groups'],
		},
	}),
)

/** Each submenu owns a separate collection with the same menu behavior. */
export const MenuSubmenuCollectionDescriptor = defineDescriptor(() =>
	defineComponent({
		ctor: TMenuCollectionFacade,

		extends: MenuCollectionDescriptor(),
	}),
)

export const MenuCollectionItemDescriptor = defineDescriptor(() =>
	defineComponent({
		ctor: TMenuItemCollectionFacade,
	}),
)

export const MenuCollectionCheckboxItemDescriptor = defineDescriptor(() =>
	defineComponent({
		ctor: TMenuItemCollectionFacade,

		contribution: {
			props: {
				selected: { type: Boolean, triggers: ['change:selected'] },
			},
			events: ['change:selected'],
		},
	}),
)

/** Radio items share the checked state contract and enforce exclusivity within a group. */
export const MenuCollectionRadioItemDescriptor = defineDescriptor(() =>
	defineComponent({
		ctor: TMenuItemCollectionFacade,

		extends: MenuCollectionCheckboxItemDescriptor(),
	}),
)

export const MenuButtonCollectionDescriptor = defineDescriptor(() =>
	defineComponent({ ctor: TMenuCollectionFacade, extends: MenuCollectionDescriptor() }),
)
