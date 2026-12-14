import {
	installCollectionAdapterExtensions,
	type ICollectionAdapterSetupOptions,
	PaginationCollectionDescriptor,
	PaginationDescriptor,
	TCollectionExtension,
} from '@soxa-ui/setup'
import type { IPagination, TPaginationCollectionFacade } from '@soxa-ui/core'
import {
	createWebcAdapterContext,
	joinBindings,
	useAdapter,
	useCollectionAdapter,
} from '../../adapter'
import type { TBinding, TUpdateListener } from '../../adapter'
import { createWebcElevator } from '../../adapter/elevator/factory'

export function setupPagination(
	host: HTMLElement,
	ctrl: IPagination | undefined,
	props: Record<string, unknown>,
	onUpdate: TUpdateListener,
	options?: ICollectionAdapterSetupOptions<TPaginationCollectionFacade>,
): TBinding<IPagination, TPaginationCollectionFacade> {
	const adapter = createWebcAdapterContext(host, PaginationDescriptor(), { ctrl, props })

	const elevator = createWebcElevator(host)
	const collectionAdapter = createWebcAdapterContext(
		host,
		PaginationCollectionDescriptor(),
		{ props, options: { owner: adapter.instance, engine: props['engine'] } },
		{ bundle: adapter.bundle },
	).use(TCollectionExtension, { elevator })

	installCollectionAdapterExtensions(collectionAdapter, elevator, options)

	const facade = useCollectionAdapter(collectionAdapter, host, onUpdate)
	const owner = useAdapter(adapter, host, onUpdate)

	return joinBindings(owner, facade)
}
