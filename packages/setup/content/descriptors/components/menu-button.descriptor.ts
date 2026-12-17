/**
 * Menu behavior and its content slots with a built-in, named trigger.
 */

import { AriaPluginDescriptor } from '../plugins'
import { type IMenuButton, TMenuButton } from '@soxa-ui/core'
import { defineComponent, defineDescriptor } from '../../../protected/define'
import { MenuDescriptor, MENU_CONTENT_SLOTS } from './menu/menu.descriptor'

export const MenuButtonDescriptor = defineDescriptor(() =>
	defineComponent({
		ctor: TMenuButton,
		extends: MenuDescriptor(),
		plugins: [
			AriaPluginDescriptor.with({
				target: (ctx) => ctx.getInstance<IMenuButton>()?.triggerAria,
			}),
		],
		contribution: {
			props: {
				openOn: { protected: true },
				text: { type: String, triggers: ['change:text'] },
				view: { type: String, triggers: ['change:view'] },
				disabled: { type: Boolean, triggers: ['change:disabled'] },
			},
			events: ['change:text', 'change:view', 'change:disabled'],
			slots: MENU_CONTENT_SLOTS,
		},
	}),
)
