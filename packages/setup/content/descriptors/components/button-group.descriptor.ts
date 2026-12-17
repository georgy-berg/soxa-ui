/**
 * Layout and appearance defaults for a group of independent actions.
 */

import { TButtonGroup, TButtonGroupItem } from '@soxa-ui/core'
import { defineComponent, defineDescriptor } from '../../../protected/define'
import { AriaPluginDescriptor } from '../plugins'
import { ButtonDescriptor, BUTTON_SLOTS } from './button.descriptor'
import { StylableDescriptor } from './stylable.descriptor'

export const ButtonGroupDescriptor = defineDescriptor(() =>
	defineComponent({
		ctor: TButtonGroup,
		extends: StylableDescriptor(),
		contribution: {
			props: {
				view: { type: String, triggers: ['change:view'] },
				orientation: { type: String, triggers: ['change:orientation'] },
				disabled: { type: Boolean, triggers: ['change:disabled'] },
			},
			events: ['change:view', 'change:orientation', 'change:disabled'],
			slots: { default: { description: 'Кнопки действий и кнопки меню' } },
		},
		plugins: [AriaPluginDescriptor],
	}),
)

export const ButtonGroupItemDescriptor = defineDescriptor(() =>
	defineComponent({
		ctor: TButtonGroupItem,
		extends: ButtonDescriptor(),
		contribution: { slots: BUTTON_SLOTS },
	}),
)
