import {
	installCollectionAdapterExtensions,
	type ICollectionAdapterSetupOptions,
	CalendarCollectionDescriptor,
	CalendarDescriptor,
	TCollectionExtension,
} from '@soxa-ui/setup'
import type { ICalendar, TCalendarCollectionFacade } from '@soxa-ui/core'
import {
	createWebcAdapterContext,
	joinBindings,
	useAdapter,
	useCollectionAdapter,
} from '../../adapter'
import type { TBinding, TUpdateListener } from '../../adapter'
import { createWebcElevator } from '../../adapter/elevator/factory'

export function setupCalendar(
	host: HTMLElement,
	ctrl: ICalendar | undefined,
	props: Record<string, unknown>,
	onUpdate: TUpdateListener,
	options?: ICollectionAdapterSetupOptions<TCalendarCollectionFacade>,
): TBinding<ICalendar, TCalendarCollectionFacade> {
	const adapter = createWebcAdapterContext(host, CalendarDescriptor(), { ctrl, props })

	const elevator = createWebcElevator(host)
	const collectionAdapter = createWebcAdapterContext(
		host,
		CalendarCollectionDescriptor(),
		{ props, options: { owner: adapter.instance, engine: props['engine'] } },
		{ bundle: adapter.bundle },
	).use(TCollectionExtension, { elevator })

	installCollectionAdapterExtensions(collectionAdapter, elevator, options)

	const facade = useCollectionAdapter(collectionAdapter, host, onUpdate)
	const owner = useAdapter(adapter, host, onUpdate)

	return joinBindings(owner, facade)
}
