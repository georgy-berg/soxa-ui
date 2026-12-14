import {
	RadioGroupCollectionDescriptor,
	RadioGroupDescriptor,
	TCollectionExtension,
	TFieldControlExtension,
	installCollectionAdapterExtensions,
	type ICollectionAdapterSetupOptions,
} from '@soxa-ui/setup'
import type { IRadioGroup, TRadioGroupCollectionFacade } from '@soxa-ui/core'
import {
	createWebcAdapterContext,
	joinBindings,
	useAdapter,
	useCollectionAdapter,
} from '../../adapter'
import type { TBinding, TUpdateListener } from '../../adapter'
import { createWebcElevator } from '../../adapter/elevator/factory'

export function setupRadioGroup(
	host: HTMLElement,
	ctrl: IRadioGroup | undefined,
	props: Record<string, unknown>,
	onUpdate: TUpdateListener,
	options?: ICollectionAdapterSetupOptions<TRadioGroupCollectionFacade>,
): TBinding<IRadioGroup, TRadioGroupCollectionFacade> {
	const elevator = createWebcElevator(host)
	// `Field` связывается с группой; радио под ней связку поля не берут
	const adapter = createWebcAdapterContext(host, RadioGroupDescriptor(), {
		ctrl,
		props,
	}).use(TFieldControlExtension, { elevator })

	const collectionAdapter = createWebcAdapterContext(
		host,
		RadioGroupCollectionDescriptor(),
		{ props, options: { owner: adapter.instance, engine: props['engine'] } },
		{ bundle: adapter.bundle },
	).use(TCollectionExtension, { elevator })

	installCollectionAdapterExtensions(collectionAdapter, elevator, options)

	const facade = useCollectionAdapter(collectionAdapter, host, onUpdate)
	const owner = useAdapter(adapter, host, onUpdate)

	return joinBindings(owner, facade)
}
