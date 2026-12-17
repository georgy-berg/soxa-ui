import { useSetupMenuButton } from './setup.component'
import type { MenuButtonProps } from './base.component'
import { renderMenu } from '../menu/Menu'
import { Button } from '../button'

export function MenuButton(props: MenuButtonProps) {
	const binding = useSetupMenuButton(props)

	return renderMenu(binding, props, ({ triggerAria, triggerDataset }) => (
		<Button
			embedded="menu-button.trigger"
			tag="button"
			type="button"
			ctrl={binding.triggerButton}
			{...triggerAria}
			{...triggerDataset}
		/>
	))
}
