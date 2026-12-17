import {
	MenuButtonCollectionDescriptor,
	MenuButtonDescriptor,
	TCollectionExtension,
	installCollectionAdapterExtensions,
	type ICollectionAdapterSetupOptions,
} from '@soxa-ui/setup'
import type { IMenuButton, IMenuButtonProps, TMenuCollectionFacade } from '@soxa-ui/core'
import {
	AngularElevatorFactory,
	createAngularAdapterContext,
	joinBindings,
	useAdapter,
	useCollectionAdapter,
} from '../../adapter'
import type { TBinding } from '../../adapter'

export function setupMenuButton(
	ctrl: IMenuButton | undefined,
	props: object,
	engine: IMenuButtonProps['engine'],
	options?: ICollectionAdapterSetupOptions<TMenuCollectionFacade>,
): TBinding<IMenuButton, TMenuCollectionFacade> {
	const adapter = createAngularAdapterContext(MenuButtonDescriptor(), { ctrl, props })
	const owner = useAdapter(adapter)

	const collectionAdapter = createAngularAdapterContext(
		MenuButtonCollectionDescriptor(),
		{ props, options: { owner: adapter.instance, engine } },
		{ bundle: adapter.bundle },
	).use(TCollectionExtension, { elevator: AngularElevatorFactory })

	installCollectionAdapterExtensions(collectionAdapter, AngularElevatorFactory, options)

	return joinBindings(owner, useCollectionAdapter(collectionAdapter))
}
