/**
 * Menu slots, panel state and interaction plugins.
 */

import { defineComponent, defineDescriptor, defineType } from '../../../../protected/define'
import { TMenu } from '@soxa-ui/core'
import type { IMenuItem, TAriaAttributes, TDatasetAttributes } from '@soxa-ui/core'
import { TMenuKeyboardPlugin } from '@soxa-ui/plugins'
import { StylableDescriptor } from '../stylable.descriptor'
import {
	CollectionBundlesPluginDescriptor,
	CollectionElementsPluginDescriptor,
	DismissPluginDescriptor,
	ListScrollPluginDescriptor,
	MenuFocusPluginDescriptor,
	MenuHoverPluginDescriptor,
	MenuIdsPluginDescriptor,
	MenuKeyboardPluginDescriptor,
	MenuPointerPluginDescriptor,
} from '../../plugins'

export const MENU_CONTENT_SLOTS = {
	default: { description: 'Пункты меню, группы и разделители' },
	item: {
		scope: {
			item: defineType<IMenuItem>(Object),
			text: defineType<string>(String),
		},
		description: 'Содержимое пункта-действия при работе через проп items',
	},
	'item-leading': {
		scope: { item: defineType<IMenuItem>(Object) },
		description: 'Значок пункта — действия и подменю — при работе через проп items',
	},
	'item-trailing': {
		scope: { item: defineType<IMenuItem>(Object) },
		description: 'Подсказка сочетания клавиш при работе через проп items',
	},
	'item-header': {
		scope: {
			item: defineType<IMenuItem>(Object),
			text: defineType<string>(String),
			open: defineType<boolean>(Boolean),
		},
		description: 'Текст строки подменю при работе через проп items',
	},
	'item-arrow-icon': {
		scope: { item: defineType<IMenuItem>(Object) },
		description: 'Стрелка подменю при работе через проп items',
	},
	'item-content': {
		scope: { item: defineType<IMenuItem>(Object) },
		description:
			'Пункты подменю разметкой вместо его items. Пусто — подменю рисует свои пункты из данных',
	},
} as const

export const MenuDescriptor = defineDescriptor(() =>
	defineComponent({
		ctor: TMenu,

		extends: StylableDescriptor(),

		contribution: {
			slots: {
				trigger: {
					scope: {
						triggerAria: defineType<TAriaAttributes>(Object),
						triggerDataset: defineType<TDatasetAttributes>(Object),
					},
					description:
						'Кнопка, которая открывает меню, а у контекстного меню — область. ARIA и data-* для кнопки — в scope',
				},
				...MENU_CONTENT_SLOTS,
			},
			props: {
				open: { type: Boolean, triggers: ['change:open'] },
				placement: { type: String, triggers: ['change:placement'] },
				openOn: { type: String, triggers: ['change:openOn'] },
				groupSeparators: { type: Boolean, triggers: ['change:groupSeparators'] },
				/** A context menu can anchor at a viewport point instead of the trigger. */
				point: { type: Object, protected: true, triggers: ['change:point'] },
				triggerAria: { type: Object, protected: true, triggers: ['change:triggerAria'] },
				triggerDataset: { type: Object, protected: true, triggers: ['change:open'] },
				panelClasses: {
					type: Object,
					protected: true,
					triggers: ['change:panelClasses'],
				},
				contentRendered: { type: Boolean, protected: true, triggers: ['change:open'] },
			},
			events: ['change:open', 'change:placement', 'change:openOn', 'change:groupSeparators'],
		},

		plugins: [
			CollectionBundlesPluginDescriptor,
			CollectionElementsPluginDescriptor,
			// Focus can leave the menu without an outside click.
			DismissPluginDescriptor.with({ focusOutside: true }),
			MenuKeyboardPluginDescriptor,
			ListScrollPluginDescriptor.with({ navigation: TMenuKeyboardPlugin }),
			MenuPointerPluginDescriptor,
			MenuHoverPluginDescriptor,
			MenuFocusPluginDescriptor,
			MenuIdsPluginDescriptor,
		],
	}),
)
