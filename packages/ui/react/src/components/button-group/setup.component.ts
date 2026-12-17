import { ButtonGroupDescriptor, TButtonGroupExtension } from '@soxa-ui/setup'
import { useComponent } from '../../adapter'
import type { ButtonGroupProps } from './base.component'

export function useSetupButtonGroup(props: ButtonGroupProps) {
	return useComponent(
		(create, elevator) =>
			create(ButtonGroupDescriptor(), { ctrl: props.ctrl, props }).use(
				TButtonGroupExtension,
				{
					elevator,
				},
			),
		props,
	)
}
