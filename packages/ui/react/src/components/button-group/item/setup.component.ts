import { ButtonGroupItemDescriptor, TGroupedButtonExtension } from '@soxa-ui/setup'
import { useComponent } from '../../../adapter'
import type { ButtonGroupItemProps } from './base.component'

export function useSetupButtonGroupItem(props: ButtonGroupItemProps) {
	return useComponent(
		(create, elevator) =>
			create(ButtonGroupItemDescriptor(), { ctrl: props.ctrl, props }).use(
				TGroupedButtonExtension,
				{
					elevator,
				},
			),
		props,
	)
}
