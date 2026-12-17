import type { TComponentSize } from '../../../../common'
import { TButton, type IButtonProps, type TButtonView } from '../../button'
import type { IButtonGroup } from '../types'
import type { IButtonGroupItem } from './types'

/** A button that preserves its local inputs while inheriting group settings. */
export class TButtonGroupItem extends TButton implements IButtonGroupItem {
	private _membership?: {
		group: IButtonGroup
		own: Pick<IButtonProps, 'size' | 'variant' | 'view' | 'disabled'>
	}

	constructor(props: Partial<IButtonProps> = {}) {
		super(props)
		this.classes.add('so-button-group-item', false)
	}

	/** Apply the nearest group's defaults without changing the local inputs. */
	applyButtonGroup(group: IButtonGroup | undefined): void {
		const own = this._membership?.own ?? {
			size: this.size,
			variant: this.variant,
			view: this.view,
			disabled: this.disabled,
		}

		this._membership = group ? { group, own } : undefined
		super.size = group?.size ?? own.size ?? TButton.defaultValues.size
		super.variant = own.variant ?? group?.variant
		super.view = own.view ?? group?.view
		super.disabled = Boolean(group?.disabled || own.disabled)
	}

	override get size() {
		return super.size
	}

	override set size(value: TComponentSize) {
		if (this._membership) this._membership.own.size = value
		super.size = this._membership?.group.size ?? value
	}

	override get variant(): IButtonProps['variant'] {
		return super.variant
	}

	override set variant(value: IButtonProps['variant']) {
		if (this._membership) this._membership.own.variant = value
		super.variant = value ?? this._membership?.group.variant
	}

	override get disabled() {
		return super.disabled
	}

	override set disabled(value: boolean) {
		if (this._membership) this._membership.own.disabled = value
		super.disabled = Boolean(this._membership?.group.disabled || value)
	}

	override get view() {
		return super.view
	}

	override set view(value: TButtonView | undefined) {
		if (this._membership) this._membership.own.view = value
		super.view = value ?? this._membership?.group.view
	}
}
