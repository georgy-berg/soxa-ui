import type { IButton } from '../../button'
import type { IButtonGroup } from '../types'

export interface IButtonGroupItem extends IButton {
	applyButtonGroup(group: IButtonGroup | undefined): void
}
