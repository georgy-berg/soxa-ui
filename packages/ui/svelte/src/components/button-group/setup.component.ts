import { ButtonGroupDescriptor, TButtonGroupExtension } from '@soxa-ui/setup'
import {
	createSvelteAdapterContext,
	useAdapter,
	useElevator,
	type TRootReceiver,
} from '../../adapter'
import type { ButtonGroupProps } from './base.component'

export type TButtonGroupBinding = Pick<
	ReturnType<typeof setupButtonGroup>,
	'state' | 'forwardProps' | 'attachElement'
>

export function setupButtonGroup(
	getProps: () => ButtonGroupProps,
	mountId: string,
	receive: TRootReceiver,
) {
	const elevator = useElevator()
	const adapter = createSvelteAdapterContext(ButtonGroupDescriptor(), {
		ctrl: getProps().ctrl,
		props: getProps(),
		mountId,
	}).use(TButtonGroupExtension, { elevator })

	return useAdapter(adapter, getProps, receive)
}
