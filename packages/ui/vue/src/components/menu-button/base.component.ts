import { useEmits, useProps } from '../../adapter'
import type { TEmits, TProps, UseProps } from '../../types/common'
import { MenuButtonDescriptor, MenuButtonCollectionDescriptor } from '@soxa-ui/setup'
import type { IMenuButton } from '@soxa-ui/core'

export const emitsMenuButton: TEmits = [
	...useEmits(MenuButtonDescriptor()),
	...useEmits(MenuButtonCollectionDescriptor()),
]

export const propsMenuButton: TProps = {
	...(useProps(MenuButtonDescriptor()) as TProps),
	...(useProps(MenuButtonCollectionDescriptor()) as TProps),
}

export type MenuButtonProps = UseProps<typeof MenuButtonDescriptor, IMenuButton>

export default {
	name: 'BaseMenuButton',
	emits: emitsMenuButton,
	props: propsMenuButton,
}
