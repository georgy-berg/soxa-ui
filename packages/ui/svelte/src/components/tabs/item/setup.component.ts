import {
	TCollectionItemExtension,
	TabsCollectionItemDescriptor,
	TabsItemDescriptor,
} from '@soxa-ui/setup'
import {
	createSvelteAdapterContext,
	joinBindings,
	useAdapter,
	useCollectionAdapter,
	useElevator,
	type TRootReceiver,
} from '../../../adapter'
import type { TabsItemProps } from './base.component'

export type TTabsItemBinding = Pick<
	ReturnType<typeof setupTabsItem>,
	'state' | 'context' | 'forwardProps' | 'attachElement'
>

export function setupTabsItem(
	getProps: () => TabsItemProps,
	mountId: string,
	receive: TRootReceiver,
) {
	const elevator = useElevator()
	const props = getProps()
	const adapter = createSvelteAdapterContext(TabsItemDescriptor(), {
		ctrl: props.ctrl,
		props,
		mountId,
	})

	const item = createSvelteAdapterContext(
		TabsCollectionItemDescriptor(),
		{ props, mountId },
		{ bundle: adapter.bundle },
	).use(TCollectionItemExtension, { adapter, elevator })

	const owner = useAdapter(adapter, getProps, receive)
	const itemBinding = useCollectionAdapter(item, getProps)

	return Object.assign(joinBindings(owner, itemBinding), { context: item.instance.context })
}
