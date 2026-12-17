import type { TOrientation, TValuePayload } from '../../../common'
import type { IStylable, IStylableProps, TStylableVariantEvents } from '../../base/stylable'
import type { TButtonView, TButtonVariant } from '../button/types'

export interface IButtonGroupProps extends IStylableProps {
	variant?: TButtonVariant
	view?: TButtonView
	orientation?: TOrientation
	disabled?: boolean
}

export type TButtonGroupEvents = TStylableVariantEvents<TButtonVariant | undefined> & {
	'change:orientation': (payload: TValuePayload<TOrientation>) => void
	'change:view': (payload: TValuePayload<TButtonView | undefined>) => void
	'change:disabled': (payload: TValuePayload<boolean>) => void
}

export interface IButtonGroup extends IStylable<IButtonGroupProps, TButtonGroupEvents> {
	orientation: TOrientation
	view: TButtonView | undefined
	disabled: boolean
}
