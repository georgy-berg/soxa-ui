import type { IButtonGroup } from '@soxa-ui/core'
import type { ITemplate } from '../../adapter'

export const buttonGroupTemplate: ITemplate<IButtonGroup> = {
	create: (root) => ({ slots: { default: { mode: 'append', node: root } } }),
	bindings: [],
}
