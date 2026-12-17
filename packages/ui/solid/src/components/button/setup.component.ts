import { ButtonDescriptor, TGroupedButtonExtension } from '@soxa-ui/setup'
import { createSolidAdapterContext, useAdapter, useElevator } from '../../adapter'
import type { ButtonProps } from './base.component'

export function setupButton(props: ButtonProps) {
	const { elevator } = useElevator()
	const adapter = createSolidAdapterContext(ButtonDescriptor(), {
		ctrl: props.ctrl,
		props,
	}).use(TGroupedButtonExtension, { elevator })

	return useAdapter(adapter, props)
}
