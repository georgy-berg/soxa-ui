import { createEngine } from '@soxa-ui/core'
import type { IButtonGroupItem, IButton, IButtonGroup, IPlainExtension } from '@soxa-ui/core'
import type { TInstanceContext } from '../../../protected/adapter/context'
import type { IElevatorKey, TElevatorFactory } from '../../../protected/adapter/elevator'

type TButtonGroupContext = {
	owner: IButtonGroup
	items: IPlainExtension<IButtonGroupItem>
}

// The menu has its own collection. Only its trigger joins the surrounding group.
const BUTTON_GROUP: IElevatorKey<TButtonGroupContext> = { name: 'soxa:button-group' }

function isGroupItem(button: IButton): button is IButtonGroupItem {
	return 'applyButtonGroup' in button && typeof button.applyButtonGroup === 'function'
}

export class TButtonGroupExtension {
	constructor(
		context: TInstanceContext<IButtonGroup>,
		{ elevator }: { elevator: TElevatorFactory },
	) {
		const owner = context.instance
		const { plain, batch } = createEngine<IButtonGroupItem>().extensions
		const sync = () => batch.items.forEach((button) => button.applyButtonGroup(owner))

		elevator(BUTTON_GROUP).down({ owner, items: plain })

		context.events.on('attach', () => {
			owner.events.on('change:size', sync)
			owner.events.on('change:variant', sync)
			owner.events.on('change:view', sync)
			owner.events.on('change:disabled', sync)
			sync()
		})

		context.events.on('destroy', () => {
			owner.events.off('change:size', sync)
			owner.events.off('change:variant', sync)
			owner.events.off('change:view', sync)
			owner.events.off('change:disabled', sync)
		})
	}
}

/** Render inherited values during SSR. Only committed buttons enter the collection. */
export class TGroupedButtonExtension {
	constructor(context: TInstanceContext<IButton>, { elevator }: { elevator: TElevatorFactory }) {
		const button = context.instance

		if (!isGroupItem(button)) return

		const group = elevator(BUTTON_GROUP).up()

		if (!group) return

		button.applyButtonGroup(group.owner)

		context.events.on('attach', () => {
			group.items.push(button)
			button.applyButtonGroup(group.owner)
		})

		context.events.on('destroy', () => {
			group.items.remove(button)
			button.applyButtonGroup(undefined)
		})
	}
}
