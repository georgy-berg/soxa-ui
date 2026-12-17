import type { TMenuCollectionFacade } from '@soxa-ui/core'
import {
	MenuButtonCollectionDescriptor,
	MenuButtonDescriptor,
	TCollectionExtension,
	installCollectionAdapterExtensions,
	type ICollectionAdapterSetupOptions,
} from '@soxa-ui/setup'
import {
	createSolidAdapterContext,
	useAdapter,
	joinBindings,
	useCollectionAdapter,
	useElevator,
} from '../../adapter'
import type { MenuButtonProps } from './base.component'

export function setupMenuButton(
	props: MenuButtonProps,
	options?: ICollectionAdapterSetupOptions<TMenuCollectionFacade>,
) {
	const { elevator, layer } = useElevator()
	const adapter = createSolidAdapterContext(MenuButtonDescriptor(), { ctrl: props.ctrl, props })

	const collectionAdapter = createSolidAdapterContext(
		MenuButtonCollectionDescriptor(),
		{
			props,
			options: { owner: adapter.instance, engine: props.engine },
		},
		{ bundle: adapter.bundle },
	).use(TCollectionExtension, { elevator })

	installCollectionAdapterExtensions(collectionAdapter, elevator, options)

	const collectionBinding = useCollectionAdapter(collectionAdapter, props)
	const owner = useAdapter(adapter, props)

	return {
		...joinBindings(owner, collectionBinding),
		triggerButton: adapter.instance.triggerButton,
		layer,
	}
}
