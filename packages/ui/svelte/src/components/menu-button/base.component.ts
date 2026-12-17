import type { IMenuButton } from '@soxa-ui/core'
import type { MenuButtonCollectionDescriptor, MenuButtonDescriptor } from '@soxa-ui/setup'
import type { EventProps, UseDomProps } from '../../types'

export type MenuButtonEventProps = EventProps<typeof MenuButtonDescriptor> &
	EventProps<typeof MenuButtonCollectionDescriptor>

export type MenuButtonProps = UseDomProps<
	typeof MenuButtonDescriptor,
	IMenuButton,
	MenuButtonEventProps
>
