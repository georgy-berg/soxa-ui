import { ButtonGroupDescriptor, TButtonGroupExtension } from '@soxa-ui/setup'
import {
	useAdapter,
	useExpose,
	VueElevatorFactory,
	createVueAdapterContext,
	type SetupContext,
} from '../../adapter'
import BaseButtonGroup, { type ButtonGroupProps } from './base.component'

export function useSetupButtonGroup(props: ButtonGroupProps, { emit }: Pick<SetupContext, 'emit'>) {
	const adapter = createVueAdapterContext(ButtonGroupDescriptor(), {
		ctrl: props.ctrl,
		props,
	}).use(TButtonGroupExtension, { elevator: VueElevatorFactory })

	return useAdapter(adapter, props, emit)
}

export default {
	name: '_ButtonGroup',
	extends: BaseButtonGroup,
	expose: useExpose(),
	setup(props: ButtonGroupProps, context: SetupContext) {
		return useSetupButtonGroup(props, context)
	},
}
