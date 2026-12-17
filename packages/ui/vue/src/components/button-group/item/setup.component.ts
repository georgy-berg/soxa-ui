import { ButtonGroupItemDescriptor, TGroupedButtonExtension } from '@soxa-ui/setup'
import {
	useAdapter,
	useExpose,
	VueElevatorFactory,
	createVueAdapterContext,
	type SetupContext,
} from '../../../adapter'
import BaseButtonGroupItem, { type ButtonGroupItemProps } from './base.component'

export function useSetupButtonGroupItem(
	props: ButtonGroupItemProps,
	{ emit }: Pick<SetupContext, 'emit'>,
) {
	const adapter = createVueAdapterContext(ButtonGroupItemDescriptor(), {
		ctrl: props.ctrl,
		props,
	}).use(TGroupedButtonExtension, { elevator: VueElevatorFactory })

	return useAdapter(adapter, props, emit)
}

export default {
	name: '_ButtonGroupItem',
	extends: BaseButtonGroupItem,
	expose: useExpose(),
	setup(props: ButtonGroupItemProps, context: SetupContext) {
		return useSetupButtonGroupItem(props, context)
	},
}
