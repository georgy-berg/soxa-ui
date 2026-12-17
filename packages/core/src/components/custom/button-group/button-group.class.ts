import type { TOrientation } from '../../../common'
import type { TDefaultValues } from '../../base/component'
import { TStylable } from '../../base/stylable'
import type { TButtonView } from '../button/types'
import type { IButtonGroup, IButtonGroupProps, TButtonGroupEvents } from './types'

/** Presentation defaults for independent actions. Each button keeps its own tab stop. */
export class TButtonGroup
	extends TStylable<IButtonGroupProps, TButtonGroupEvents>
	implements IButtonGroup
{
	static override baseClass = 'so-button-group'
	static defaultValues: typeof TStylable.defaultValues &
		TDefaultValues<IButtonGroupProps, 'orientation' | 'disabled', 'view'> = {
		...TStylable.defaultValues,
		tag: 'span',
		orientation: 'horizontal',
		disabled: false,
		view: undefined,
	}

	protected _orientation: TOrientation
	protected _view: TButtonView | undefined
	protected _disabled: boolean

	constructor(props: Partial<IButtonGroupProps> = {}) {
		super(props)

		const defaults = (new.target as typeof TButtonGroup).defaultValues

		this._orientation = props.orientation ?? defaults.orientation
		this._view = props.view ?? defaults.view
		this._disabled = props.disabled ?? defaults.disabled

		this.aria.add('role', 'group')
		this.classes.swap({ prefix: '--orientation-', newValue: this.orientation })
		this._syncDisabled()
	}

	get orientation(): TOrientation {
		return this._orientation
	}

	set orientation(value: TOrientation) {
		const oldValue = this._orientation

		if (oldValue === value) return

		this._orientation = value
		this.classes.swap({ prefix: '--orientation-', oldValue, newValue: value })
		this.events.emit('change:orientation', { oldValue, newValue: value })
	}

	get view(): TButtonView | undefined {
		return this._view
	}

	set view(value: TButtonView | undefined) {
		const oldValue = this._view

		if (oldValue === value) return

		this._view = value

		this.events.emit('change:view', { oldValue, newValue: value })
	}

	get disabled(): boolean {
		return this._disabled
	}

	set disabled(value: boolean) {
		const oldValue = this._disabled

		if (oldValue === value) return

		this._disabled = value
		this._syncDisabled()
		this.events.emit('change:disabled', { oldValue, newValue: value })
	}

	private _syncDisabled() {
		this.aria.add('aria-disabled', this.disabled ? 'true' : null)
		this.dataset.add('disabled', this.disabled)
	}

	override getProps(): IButtonGroupProps {
		return {
			...super.getProps(),
			orientation: this.orientation,
			view: this.view,
			disabled: this.disabled,
		}
	}
}
