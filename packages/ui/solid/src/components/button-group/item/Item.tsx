import { renderButton } from '../../button/Button'
import type { ButtonGroupItemProps } from './base.component'
import { setupButtonGroupItem } from './setup.component'

export function ButtonGroupItem(props: ButtonGroupItemProps) {
	return renderButton(setupButtonGroupItem(props), props)
}
