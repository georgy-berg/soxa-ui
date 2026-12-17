import { ButtonGroupItemDescriptor, TGroupedButtonExtension } from '@soxa-ui/setup'
import type { IButtonGroupItem } from '@soxa-ui/core'
import { AngularElevatorFactory, createAngularAdapterContext, useAdapter } from '../../../adapter'
import type { TBinding } from '../../../adapter'

export function setupButtonGroupItem(
	ctrl: IButtonGroupItem | undefined,
	props: object,
): TBinding<IButtonGroupItem> {
	const adapter = createAngularAdapterContext(ButtonGroupItemDescriptor(), { ctrl, props }).use(
		TGroupedButtonExtension,
		{ elevator: AngularElevatorFactory },
	)

	return useAdapter(adapter)
}
