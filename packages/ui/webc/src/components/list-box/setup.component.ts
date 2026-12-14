import {
	ListBoxCollectionDescriptor,
	ListBoxDescriptor,
	TCollectionExtension,
	TDragAndDropCollectionExtension,
	TVirtualCollectionExtension,
	installCollectionAdapterExtensions,
	type ICollectionAdapterSetupOptions,
} from '@soxa-ui/setup'
import type { IListBox, TListBoxCollectionFacade } from '@soxa-ui/core'
import {
	createWebcAdapterContext,
	joinBindings,
	useAdapter,
	useCollectionAdapter,
} from '../../adapter'
import type { TBinding, TUpdateListener } from '../../adapter'
import { createWebcElevator } from '../../adapter/elevator/factory'

export function setupListBox(
	host: HTMLElement,
	ctrl: IListBox | undefined,
	props: Record<string, unknown>,
	onUpdate: TUpdateListener,
	options?: ICollectionAdapterSetupOptions<TListBoxCollectionFacade>,
): TBinding<IListBox, TListBoxCollectionFacade> {
	const adapter = createWebcAdapterContext(host, ListBoxDescriptor(), { ctrl, props })
	const elevator = createWebcElevator(host)

	const collectionAdapter = createWebcAdapterContext(
		host,
		ListBoxCollectionDescriptor(),
		{ props, options: { owner: adapter.instance, engine: props['engine'] } },
		{ bundle: adapter.bundle },
	)
		.use(TCollectionExtension, { elevator })
		.use(TDragAndDropCollectionExtension, { elevator })
		// Окно обёртки `Virtual`; спискам в слотах элементов окно не наследуется
		.use(TVirtualCollectionExtension, { elevator })

	installCollectionAdapterExtensions(collectionAdapter, elevator, options)

	const facade = useCollectionAdapter(collectionAdapter, host, onUpdate)
	const owner = useAdapter(adapter, host, onUpdate)

	return joinBindings(owner, facade)
}
