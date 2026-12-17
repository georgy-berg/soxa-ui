/**
 * Layout and appearance defaults for a group of independent actions.
 */

import { TButtonGroup } from '@soxa-ui/core'
import { defineComponent, defineDescriptor } from '../../../protected/define'
import { AriaPluginDescriptor } from '../plugins'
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
