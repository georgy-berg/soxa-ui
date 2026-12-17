import { ButtonDescriptor, TGroupedButtonExtension } from '@soxa-ui/setup'
import type { IButton } from '@soxa-ui/core'
import { AngularElevatorFactory, createAngularAdapterContext, useAdapter } from '../../adapter'
import type { TBinding } from '../../adapter'

export function setupButton(ctrl: IButton | undefined, props: object): TBinding<IButton> {
	const adapter = createAngularAdapterContext(ButtonDescriptor(), { ctrl, props }).use(
		TGroupedButtonExtension,
		{ elevator: AngularElevatorFactory },
	)

	return useAdapter(adapter)
}
