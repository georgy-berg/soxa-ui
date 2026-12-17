import { ButtonDescriptor, TGroupedButtonExtension } from '@soxa-ui/setup'
import { useComponent } from '../../adapter'
import type { ButtonProps } from './base.component'

export function useSetupButton(props: ButtonProps) {
	return useComponent(
		(create, elevator) =>
			create(ButtonDescriptor(), { ctrl: props.ctrl, props }).use(TGroupedButtonExtension, {
				elevator,
			}),
		props,
	)
}
