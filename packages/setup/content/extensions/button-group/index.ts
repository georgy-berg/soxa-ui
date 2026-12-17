import type { IButtonGroupItem, IButton, IButtonGroup } from '@soxa-ui/core'
import type { TInstanceContext } from '../../../protected/adapter/context'
import type { IElevatorKey, TElevatorFactory } from '../../../protected/adapter/elevator'

const BUTTON_GROUP: IElevatorKey<IButtonGroup> = { name: 'soxa:button-group' }

function isGroupItem(button: IButton): button is IButtonGroupItem {
	return 'applyButtonGroup' in button && typeof button.applyButtonGroup === 'function'
}

export class TButtonGroupExtension {
	constructor(
		context: TInstanceContext<IButtonGroup>,
		{ elevator }: { elevator: TElevatorFactory },
	) {
		elevator(BUTTON_GROUP).down(context.instance)
	}
}

/** Apply defaults during assembly, but subscribe to the owner only after attachment. */
export class TGroupedButtonExtension {
	constructor(context: TInstanceContext<IButton>, { elevator }: { elevator: TElevatorFactory }) {
		const button = context.instance

		if (!isGroupItem(button)) return

		const group = elevator(BUTTON_GROUP).up()

		if (!group) return

		const sync = () => button.applyButtonGroup(group)

		sync()
		context.events.on('attach', () => {
			group.events.on('change:size', sync)
			group.events.on('change:variant', sync)
			group.events.on('change:view', sync)
			group.events.on('change:disabled', sync)
			sync()
		})

		context.events.on('destroy', () => {
			group.events.off('change:size', sync)
			group.events.off('change:variant', sync)
			group.events.off('change:view', sync)
			group.events.off('change:disabled', sync)
			button.applyButtonGroup(undefined)
		})
	}
}
