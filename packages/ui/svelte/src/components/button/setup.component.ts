import { ButtonDescriptor, TGroupedButtonExtension } from '@soxa-ui/setup'
import {
	createSvelteAdapterContext,
	useAdapter,
	useElevator,
	type TRootReceiver,
} from '../../adapter'
import type { ButtonProps } from './base.component'

export type TButtonBinding = Pick<
	ReturnType<typeof setupButton>,
	'state' | 'forwardProps' | 'attachElement'
>

export function setupButton(getProps: () => ButtonProps, mountId: string, receive: TRootReceiver) {
	const elevator = useElevator()
	const adapter = createSvelteAdapterContext(ButtonDescriptor(), {
		ctrl: getProps().ctrl,
		props: getProps(),
		mountId,
	}).use(TGroupedButtonExtension, { elevator })

	return useAdapter(adapter, getProps, receive)
}
