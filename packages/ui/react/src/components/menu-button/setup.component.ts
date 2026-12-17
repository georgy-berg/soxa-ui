import type { TMenuCollectionFacade } from '@soxa-ui/core'
import {
	MenuButtonCollectionDescriptor,
	MenuButtonDescriptor,
	TCollectionExtension,
	installCollectionAdapterExtensions,
	type ICollectionAdapterSetupOptions,
} from '@soxa-ui/setup'
import { useAdapter, useAdapterContext, useCollectionAdapter, useRootElement } from '../../adapter'
import type { MenuButtonProps } from './base.component'

export function useSetupMenuButton(
	props: MenuButtonProps,
	options?: ICollectionAdapterSetupOptions<TMenuCollectionFacade>,
) {
	const {
		contexts: [adapter, collectionAdapter],
		layer,
	} = useAdapterContext((create, elevator) => {
		const adapter = create(MenuButtonDescriptor(), { ctrl: props.ctrl, props })

		const collectionAdapter = create(
			MenuButtonCollectionDescriptor(),
			{
				props,
				options: { owner: adapter.instance, engine: props.engine },
			},
			{ bundle: adapter.bundle },
		).use(TCollectionExtension, { elevator })

		installCollectionAdapterExtensions(collectionAdapter, elevator, options)

		return [adapter, collectionAdapter] as const
	})

	const binding = useCollectionAdapter(useAdapter(adapter, props), collectionAdapter, props)

	return {
		...binding,
		triggerButton: adapter.instance.triggerButton,
		rootElement: useRootElement(binding.root),
		layer,
	}
}
