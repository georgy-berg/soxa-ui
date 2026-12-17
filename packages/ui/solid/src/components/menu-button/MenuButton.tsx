import { setupMenuButton } from './setup.component'
import type { MenuButtonProps } from './base.component'
import { roleIcon } from '../../adapter'
import { renderMenu } from '../menu/Menu'
import { Button } from '../button'
import { Icon } from '../icon'

const ARROW = roleIcon('arrowDown')

export function MenuButton(props: MenuButtonProps) {
	const binding = setupMenuButton(props)

	return renderMenu(binding, props, (scope) => (
		<Button
			embedded="menu-button.trigger"
			tag="button"
			type="button"
			ctrl={binding.triggerButton}
			trailing={<Icon embedded="menu-button.arrow" tag={ARROW} />}
			{...scope.triggerAria}
			{...scope.triggerDataset}
		/>
	))
}
