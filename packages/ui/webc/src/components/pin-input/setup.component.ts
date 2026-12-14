import { PinInputDescriptor, TFieldControlExtension } from '@soxa-ui/setup'
import type { DescriptorPluginOutputs } from '@soxa-ui/setup'
import type { IPinInput } from '@soxa-ui/core'
import { createWebcAdapterContext, useAdapter } from '../../adapter'
import type { TBinding, TUpdateListener } from '../../adapter'
import { createWebcElevator } from '../../adapter/elevator/factory'

export type TPinInputOutputs = DescriptorPluginOutputs<typeof PinInputDescriptor>

export function setupPinInput(
	host: HTMLElement,
	ctrl: IPinInput | undefined,
	props: Record<string, unknown>,
	onUpdate: TUpdateListener,
): TBinding<IPinInput, unknown, TPinInputOutputs> {
	const adapter = createWebcAdapterContext(host, PinInputDescriptor(), { ctrl, props }).use(
		TFieldControlExtension,
		{ elevator: createWebcElevator(host) },
	)

	return useAdapter(adapter, host, onUpdate)
}
