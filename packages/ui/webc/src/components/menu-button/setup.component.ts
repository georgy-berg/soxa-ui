import {
	MenuButtonCollectionDescriptor,
	MenuButtonDescriptor,
	TCollectionExtension,
	installCollectionAdapterExtensions,
	type ICollectionAdapterSetupOptions,
	type DescriptorPluginOutputs,
} from '@soxa-ui/setup'
import type { IMenuButton, TMenuCollectionFacade } from '@soxa-ui/core'
import {
	createWebcAdapterContext,
	joinBindings,
	useAdapter,
	useCollectionAdapter,
} from '../../adapter'
import type { TBinding, TUpdateListener } from '../../adapter'
import { createWebcElevator } from '../../adapter/elevator/factory'

export type TMenuButtonOutputs = DescriptorPluginOutputs<typeof MenuButtonDescriptor>

export function setupMenuButton(
	host: HTMLElement,
	ctrl: IMenuButton | undefined,
	props: Record<string, unknown>,
	onUpdate: TUpdateListener,
	options?: ICollectionAdapterSetupOptions<TMenuCollectionFacade>,
): TBinding<IMenuButton, TMenuCollectionFacade, TMenuButtonOutputs> {
	const adapter = createWebcAdapterContext(host, MenuButtonDescriptor(), { ctrl, props })
	const elevator = createWebcElevator(host)

	const collectionAdapter = createWebcAdapterContext(
		host,
		MenuButtonCollectionDescriptor(),
		{ props, options: { owner: adapter.instance, engine: props['engine'] } },
		{ bundle: adapter.bundle },
	).use(TCollectionExtension, { elevator })

	installCollectionAdapterExtensions(collectionAdapter, elevator, options)

	const facade = useCollectionAdapter(collectionAdapter, host, onUpdate)
	const owner = useAdapter(adapter, host, onUpdate)

	return joinBindings(owner, facade)
}
