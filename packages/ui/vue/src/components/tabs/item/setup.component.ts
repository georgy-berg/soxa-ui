import {
	TCollectionItemExtension,
	TabsItemDescriptor,
	TabsCollectionItemDescriptor,
} from '@soxa-ui/setup'
import {
	useAdapter,
	extendBinding,
	joinBindings,
	useCollectionAdapter,
	useExpose,
	VueElevatorFactory,
	roleIcon,
	useSplitAttrs,
	createVueAdapterContext,
	type SetupContext,
} from '../../../adapter'
import BaseTabsItem, { type TabsItemProps } from './base.component'

export function useSetupTabsItem(props: TabsItemProps, { emit }: Pick<SetupContext, 'emit'>) {
	const adapter = createVueAdapterContext(TabsItemDescriptor(), { ctrl: props.ctrl, props })

	const itemAdapter = createVueAdapterContext(
		TabsCollectionItemDescriptor(),
		{ props },
		{ bundle: adapter.bundle },
	).use(TCollectionItemExtension, { adapter, elevator: VueElevatorFactory })

	const ownerBinding = useAdapter(adapter, props, emit)
	const itemBinding = useCollectionAdapter(itemAdapter, props, emit)

	return extendBinding(joinBindings(ownerBinding, itemBinding), {
		context: itemAdapter.instance.context,
		closeIconTag: roleIcon('close'),
		...useSplitAttrs(),
	})
}

export default {
	name: '_TabsItem',
	inheritAttrs: false,
	extends: BaseTabsItem,
	expose: useExpose(),
	setup(props: TabsItemProps, context: SetupContext) {
		return useSetupTabsItem(props, context)
	},
}
