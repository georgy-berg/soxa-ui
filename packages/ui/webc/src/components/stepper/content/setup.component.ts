import { StepperContentDescriptor, TStepperContentExtension } from '@soxa-ui/setup'
import type { IStepperContent } from '@soxa-ui/core'
import { createWebcAdapterContext, useAdapter, type TUpdateListener } from '../../../adapter'
import { createWebcElevator } from '../../../adapter/elevator/factory'

export function setupStepperContent(
	host: HTMLElement,
	ctrl: IStepperContent | undefined,
	props: Record<string, unknown>,
	onUpdate: TUpdateListener,
) {
	const adapter = createWebcAdapterContext(host, StepperContentDescriptor(), {
		ctrl,
		props,
	}).use(TStepperContentExtension, { elevator: createWebcElevator(host) })

	return useAdapter(adapter, host, onUpdate)
}
