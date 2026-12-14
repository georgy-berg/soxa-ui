import {
	installCollectionAdapterExtensions,
	type ICollectionAdapterSetupOptions,
	TCollectionExtension,
	TVirtualCollectionExtension,
	TreeCollectionDescriptor,
	TreeDescriptor,
} from '@soxa-ui/setup'
import type { TTree, TTreeCollectionFacade } from '@soxa-ui/core'
import {
	createWebcAdapterContext,
	joinBindings,
	useAdapter,
	useCollectionAdapter,
} from '../../adapter'
import type { TBinding, TUpdateListener } from '../../adapter'
import { createWebcElevator } from '../../adapter/elevator/factory'

export function setupTree(
	host: HTMLElement,
	ctrl: TTree | undefined,
	props: Record<string, unknown>,
	onUpdate: TUpdateListener,
	options?: ICollectionAdapterSetupOptions<TTreeCollectionFacade>,
): TBinding<TTree, TTreeCollectionFacade> {
	const adapter = createWebcAdapterContext(host, TreeDescriptor(), { ctrl, props })
	const elevator = createWebcElevator(host)
	const collectionAdapter = createWebcAdapterContext(
		host,
		TreeCollectionDescriptor(),
		{ props, options: { owner: adapter.instance, engine: props['engine'] } },
		{ bundle: adapter.bundle },
	)
		.use(TCollectionExtension, { elevator })
		.use(TVirtualCollectionExtension, { elevator })

	installCollectionAdapterExtensions(collectionAdapter, elevator, options)
	const facade = useCollectionAdapter(collectionAdapter, host, onUpdate)

	return joinBindings(useAdapter(adapter, host, onUpdate), facade)
}
