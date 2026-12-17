import { renderButton } from '../../button/Button'
import type { ButtonGroupItemProps } from './base.component'
import { useSetupButtonGroupItem } from './setup.component'

export function ButtonGroupItem(props: ButtonGroupItemProps) {
	return renderButton(useSetupButtonGroupItem(props), props)
}
