import { ButtonGroupItemDescriptor, TGroupedButtonExtension } from '@soxa-ui/setup'
import {
	createSvelteAdapterContext,
	useAdapter,
	useElevator,
	type TRootReceiver,
} from '../../../adapter'
import type { ButtonGroupItemProps } from './base.component'

export function setupButtonGroupItem(
	getProps: () => ButtonGroupItemProps,
	mountId: string,
	receive: TRootReceiver,
) {
	const elevator = useElevator()
	const adapter = createSvelteAdapterContext(ButtonGroupItemDescriptor(), {
		ctrl: getProps().ctrl,
		props: getProps(),
		mountId,
	}).use(TGroupedButtonExtension, { elevator })

	return useAdapter(adapter, getProps, receive)
}
