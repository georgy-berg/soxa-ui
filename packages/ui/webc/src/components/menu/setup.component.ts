import {
	MenuCollectionDescriptor,
	MenuDescriptor,
	TCollectionExtension,
	installCollectionAdapterExtensions,
	type ICollectionAdapterSetupOptions,
	type DescriptorPluginOutputs,
} from '@soxa-ui/setup'
import type { IMenu, TMenuCollectionFacade } from '@soxa-ui/core'
import {
	createWebcAdapterContext,
	joinBindings,
	useAdapter,
	useCollectionAdapter,
} from '../../adapter'
import type { TBinding, TUpdateListener } from '../../adapter'
import { createWebcElevator } from '../../adapter/elevator/factory'

/** Выходы плагинов Menu — шаблон читает из них пометку панели владельцем. */
export type TMenuOutputs = DescriptorPluginOutputs<typeof MenuDescriptor>

export function setupMenu(
	host: HTMLElement,
	ctrl: IMenu | undefined,
	props: Record<string, unknown>,
	onUpdate: TUpdateListener,
	options?: ICollectionAdapterSetupOptions<TMenuCollectionFacade>,
): TBinding<IMenu, TMenuCollectionFacade, TMenuOutputs> {
	const adapter = createWebcAdapterContext(host, MenuDescriptor(), { ctrl, props })
	const elevator = createWebcElevator(host)

	const collectionAdapter = createWebcAdapterContext(
		host,
		MenuCollectionDescriptor(),
		{ props, options: { owner: adapter.instance, engine: props['engine'] } },
		{ bundle: adapter.bundle },
	).use(TCollectionExtension, { elevator })

	installCollectionAdapterExtensions(collectionAdapter, elevator, options)

	const facade = useCollectionAdapter(collectionAdapter, host, onUpdate)
	const owner = useAdapter(adapter, host, onUpdate)

	return joinBindings(owner, facade)
}
