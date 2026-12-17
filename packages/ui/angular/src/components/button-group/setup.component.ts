import { ButtonGroupDescriptor, TButtonGroupExtension } from '@soxa-ui/setup'
import type { IButtonGroup } from '@soxa-ui/core'
import { AngularElevatorFactory, createAngularAdapterContext, useAdapter } from '../../adapter'
import type { TBinding } from '../../adapter'

export function setupButtonGroup(
	ctrl: IButtonGroup | undefined,
	props: object,
): TBinding<IButtonGroup> {
	const adapter = createAngularAdapterContext(ButtonGroupDescriptor(), { ctrl, props }).use(
		TButtonGroupExtension,
		{ elevator: AngularElevatorFactory },
	)

	return useAdapter(adapter)
}
