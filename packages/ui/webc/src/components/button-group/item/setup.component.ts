import { ButtonGroupItemDescriptor, TGroupedButtonExtension } from '@soxa-ui/setup'
import type { IButtonGroupItem } from '@soxa-ui/core'
import { createWebcAdapterContext, useAdapter } from '../../../adapter'
import type { TBinding, TUpdateListener } from '../../../adapter'
import { createWebcElevator } from '../../../adapter/elevator/factory'

export function setupButtonGroupItem(
	host: HTMLElement,
	ctrl: IButtonGroupItem | undefined,
	props: Record<string, unknown>,
	onUpdate: TUpdateListener,
): TBinding<IButtonGroupItem> {
	const adapter = createWebcAdapterContext(host, ButtonGroupItemDescriptor(), {
		ctrl,
		props,
	}).use(TGroupedButtonExtension, { elevator: createWebcElevator(host) })

	return useAdapter(adapter, host, onUpdate)
}
