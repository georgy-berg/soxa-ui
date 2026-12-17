import '../menu'
import { MenuButtonCollectionDescriptor, MenuButtonDescriptor } from '@soxa-ui/setup'
import type { IMenuButton, TMenuCollectionFacade } from '@soxa-ui/core'
import { ElementBase, defineElement } from '../../adapter'
import type { TElementClassOf, TElementType } from '../../adapter'

import { menuButtonTemplate } from '../menu/menu.template'
import { setupMenuButton } from './setup.component'

export const TMenuButtonElement: TElementClassOf<
	typeof HTMLSpanElement,
	typeof MenuButtonDescriptor,
	IMenuButton,
	TMenuCollectionFacade
> = ElementBase(HTMLSpanElement, {
	descriptor: MenuButtonDescriptor,
	facade: MenuButtonCollectionDescriptor,
	template: menuButtonTemplate,
	root: { strategy: 'host', sets: ['attrs', 'dataset'] },
	setup: setupMenuButton,
})

defineElement('so-menu-button', TMenuButtonElement, 'span')

export type TMenuButtonElementProps = TElementType<typeof TMenuButtonElement>
