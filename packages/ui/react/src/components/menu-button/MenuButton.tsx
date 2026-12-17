import { useSetupMenuButton } from './setup.component'
import type { MenuButtonProps } from './base.component'
import { roleIcon } from '../../adapter'
import { renderMenu } from '../menu/Menu'
import { Button } from '../button'
import { Icon } from '../icon'

const ArrowIcon = roleIcon('arrowDown')

export function MenuButton(props: MenuButtonProps) {
	const binding = useSetupMenuButton(props)

	return renderMenu(binding, props, ({ triggerAria, triggerDataset }) => (
		<Button
			embedded="menu-button.trigger"
			tag="button"
			type="button"
			ctrl={binding.triggerButton}
			trailing={<Icon embedded="menu-button.arrow" tag={ArrowIcon} />}
			{...triggerAria}
			{...triggerDataset}
		/>
	))
}
