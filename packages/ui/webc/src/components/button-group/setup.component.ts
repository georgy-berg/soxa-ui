import { ButtonGroupDescriptor, TButtonGroupExtension } from '@soxa-ui/setup'
import type { IButtonGroup } from '@soxa-ui/core'
import { createWebcAdapterContext, useAdapter } from '../../adapter'
import type { TBinding, TUpdateListener } from '../../adapter'
import { createWebcElevator } from '../../adapter/elevator/factory'

export function setupButtonGroup(
	host: HTMLElement,
	ctrl: IButtonGroup | undefined,
	props: Record<string, unknown>,
	onUpdate: TUpdateListener,
): TBinding<IButtonGroup> {
	const adapter = createWebcAdapterContext(host, ButtonGroupDescriptor(), { ctrl, props }).use(
		TButtonGroupExtension,
		{ elevator: createWebcElevator(host) },
	)

	return useAdapter(adapter, host, onUpdate)
}
