import {
	SelectCollectionDescriptor,
	SelectDescriptor,
	TCollectionExtension,
	TFieldControlExtension,
	TVirtualCollectionExtension,
	installCollectionAdapterExtensions,
	type ICollectionAdapterSetupOptions,
	type DescriptorPluginOutputs,
	type DescriptorPluginProps,
} from '@soxa-ui/setup'
import type { ISelect, TSelectCollectionFacade } from '@soxa-ui/core'
import {
	createWebcAdapterContext,
	joinBindings,
	useAdapter,
	useCollectionAdapter,
} from '../../adapter'
import type { TBinding, TUpdateListener } from '../../adapter'
import { createWebcElevator } from '../../adapter/elevator/factory'

/**
 * Входы и выходы плагинов Select — их читает шаблон: пометку панели
 * владельцем и `id` Select, проп `TIdPlugin`, который шаблон отдаёт полю.
 */
export type TSelectOutputs = DescriptorPluginProps<typeof SelectDescriptor> &
	DescriptorPluginOutputs<typeof SelectDescriptor>

export function setupSelect(
	host: HTMLElement,
	ctrl: ISelect | undefined,
	props: Record<string, unknown>,
	onUpdate: TUpdateListener,
	options?: ICollectionAdapterSetupOptions<TSelectCollectionFacade>,
): TBinding<ISelect, TSelectCollectionFacade, TSelectOutputs> {
	const elevator = createWebcElevator(host)
	// `Field` связывается с Select, а не с его полем: деталь связку не берёт
	const adapter = createWebcAdapterContext(host, SelectDescriptor(), { ctrl, props }).use(
		TFieldControlExtension,
		{ elevator },
	)

	const collectionAdapter = createWebcAdapterContext(
		host,
		SelectCollectionDescriptor(),
		{ props, options: { owner: adapter.instance, engine: props['engine'] } },
		{ bundle: adapter.bundle },
	)
		.use(TCollectionExtension, { elevator })
		// Окно обёртки `<so-virtual>` над Select
		.use(TVirtualCollectionExtension, { elevator })

	installCollectionAdapterExtensions(collectionAdapter, elevator, options)

	const facade = useCollectionAdapter(collectionAdapter, host, onUpdate)
	const owner = useAdapter(adapter, host, onUpdate)

	return joinBindings(owner, facade)
}
