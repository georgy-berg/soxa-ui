import { ButtonGroupDescriptor, TButtonGroupExtension } from '@soxa-ui/setup'
import { createSolidAdapterContext, useAdapter, useElevator } from '../../adapter'
import type { ButtonGroupProps } from './base.component'

export function setupButtonGroup(props: ButtonGroupProps) {
	const { elevator, layer } = useElevator()
	const adapter = createSolidAdapterContext(ButtonGroupDescriptor(), {
		ctrl: props.ctrl,
		props,
	}).use(TButtonGroupExtension, { elevator })

	return { ...useAdapter(adapter, props), layer }
}
