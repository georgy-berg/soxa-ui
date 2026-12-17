import type { TValuePayload } from '../../../common'
import type { IButton, TButtonView } from '../button/types'
import type { IMenu, IMenuProps, TMenuEvents } from '../menu/types'

export interface IMenuButtonProps extends IMenuProps {
	text?: string
	disabled?: boolean
	view?: TButtonView
}

export type TMenuButtonEvents = TMenuEvents & {
	'change:text': (payload: TValuePayload<string>) => void
	'change:disabled': (payload: TValuePayload<boolean>) => void
	'change:view': (payload: TValuePayload<TButtonView | undefined>) => void
}

export interface IMenuButton extends IMenu<IMenuButtonProps, TMenuButtonEvents> {
	readonly triggerButton: IButton
	text: string
	disabled: boolean
	view: TButtonView | undefined
	getProps(): IMenuButtonProps
}
