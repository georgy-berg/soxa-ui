import { ButtonGroupItemDescriptor, TGroupedButtonExtension } from '@soxa-ui/setup'
import { createSolidAdapterContext, useAdapter, useElevator } from '../../../adapter'
import type { ButtonGroupItemProps } from './base.component'

export function setupButtonGroupItem(props: ButtonGroupItemProps) {
	const { elevator } = useElevator()
	const adapter = createSolidAdapterContext(ButtonGroupItemDescriptor(), {
		ctrl: props.ctrl,
		props,
	}).use(TGroupedButtonExtension, { elevator })

	return useAdapter(adapter, props)
}
