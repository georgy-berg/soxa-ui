import type { TMenuCollectionFacade } from '@soxa-ui/core'
import {
	TCollectionExtension,
	MenuButtonDescriptor,
	MenuButtonCollectionDescriptor,
	installCollectionAdapterExtensions,
	type ICollectionAdapterSetupOptions,
} from '@soxa-ui/setup'
import {
	extendBinding,
	roleIcon,
	useAdapter,
	joinBindings,
	useExpose,
	useCollectionAdapter,
	VueElevatorFactory,
	createVueAdapterContext,
	type SetupContext,
} from '../../adapter'
import BaseMenuButton, { type MenuButtonProps } from './base.component'

export function useSetupMenuButton(
	props: MenuButtonProps,
	{ emit }: Pick<SetupContext, 'emit'>,
	options?: ICollectionAdapterSetupOptions<TMenuCollectionFacade>,
) {
	const adapter = createVueAdapterContext(MenuButtonDescriptor(), {
		ctrl: props.ctrl,
		props,
	})

	const collectionAdapter = createVueAdapterContext(
		MenuButtonCollectionDescriptor(),
		{
			props,
			options: { owner: adapter.instance, engine: props.engine },
		},
		{ bundle: adapter.bundle },
	).use(TCollectionExtension, { elevator: VueElevatorFactory })

	installCollectionAdapterExtensions(collectionAdapter, VueElevatorFactory, options)

	const refsCollection = useCollectionAdapter(collectionAdapter, props, emit)
	const refs = useAdapter(adapter, props, emit)

	return extendBinding(joinBindings(refs, refsCollection), {
		triggerButton: adapter.instance.triggerButton,
		arrowIconTag: roleIcon('arrowDown'),
	})
}

export default {
	name: '_MenuButton',
	extends: BaseMenuButton,
	expose: useExpose(),
	setup(props: MenuButtonProps, context: SetupContext) {
		return useSetupMenuButton(props, context)
	},
}
