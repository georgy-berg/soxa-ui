import type { TDefaultValues } from '../../base/component'
import { TMenu } from '../menu/menu.class'
import type { TButtonView } from '../button'
import { TButtonGroupItem } from '../button-group/item'
import type { IMenuButton, IMenuButtonProps, TMenuButtonEvents } from './types'

/** A Menu with a persistent native Button trigger. The menu owns the popup and focus. */
export class TMenuButton extends TMenu<IMenuButtonProps, TMenuButtonEvents> implements IMenuButton {
	static defaultValues: typeof TMenu.defaultValues &
		TDefaultValues<IMenuButtonProps, 'text' | 'disabled', 'view'> = {
		...TMenu.defaultValues,
		text: '',
		disabled: false,
		view: undefined,
	}

	readonly triggerButton: TButtonGroupItem

	constructor(props: Partial<IMenuButtonProps> = {}) {
		super(props)
		const defaults = (new.target as typeof TMenuButton).defaultValues

		this.classes.add('so-menu-button', false)
		this.triggerButton = new TButtonGroupItem({
			text: props.text ?? defaults.text,
			view: props.view ?? defaults.view,
			disabled: props.disabled ?? defaults.disabled,
			size: this.size,
			variant: this.variant,
		})
		this.triggerButton.classes.add('so-menu-button__trigger', false)

		this.events.on('change:size', ({ newValue }) => {
			this.triggerButton.size = newValue
		})
		this.events.on('change:variant', ({ newValue }) => {
			this.triggerButton.variant = newValue
		})
		this.triggerButton.events.on('change:text', (event) =>
			this.events.emit('change:text', event),
		)
		this.triggerButton.events.on('change:view', (event) =>
			this.events.emit('change:view', event),
		)
		this.triggerButton.events.on('change:disabled', (event) => {
			if (event.newValue) this.open = false
			this.events.emit('change:disabled', event)
		})

		if (this.disabled) this.open = false
	}

	override get open() {
		return super.open
	}
	override set open(value: boolean) {
		super.open = value && !this.disabled
	}

	get text() {
		return this.triggerButton.text
	}
	set text(value: string) {
		this.triggerButton.text = value
	}

	get view() {
		return this.triggerButton.view
	}
	set view(value: TButtonView | undefined) {
		this.triggerButton.view = value
	}

	get disabled() {
		return this.triggerButton.disabled
	}
	set disabled(value: boolean) {
		this.triggerButton.disabled = value
	}

	override getProps(): IMenuButtonProps {
		return {
			...super.getProps(),
			text: this.text,
			disabled: this.disabled,
			view: this.view,
		}
	}
}
