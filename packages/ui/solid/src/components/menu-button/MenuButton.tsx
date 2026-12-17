import { setupMenuButton } from './setup.component'
import type { MenuButtonProps } from './base.component'
import { renderMenu } from '../menu/Menu'
import { Button } from '../button'

export function MenuButton(props: MenuButtonProps) {
	const binding = setupMenuButton(props)

	return renderMenu(binding, props, (scope) => (
		<Button
			embedded="menu-button.trigger"
			tag="button"
			type="button"
			ctrl={binding.triggerButton}
			{...scope.triggerAria}
			{...scope.triggerDataset}
		/>
	))
}
