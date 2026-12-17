import type { TEventSink } from '../../../common'
import type { TMenuVariant } from './types'
import { TStylable } from '../../base/stylable'
import type { TDefaultValues } from '../../base/component'
import { TAria, TClasses } from '../../../common'
import type { TComponentSize, TDatasetAttributes } from '../../../common'
import type {
	IMenu,
	IMenuProps,
	TMenuEvents,
	TMenuOpenOn,
	TMenuPlacement,
	TMenuPoint,
} from './types'
import type { IMenuItem } from './item/types'

const samePoint = (a: TMenuPoint | null, b: TMenuPoint | null): boolean =>
	a === b || (a !== null && b !== null && a.x === b.x && a.y === b.y)

/** Menu state shared by button triggers and context menus. */
export class TMenu<
	TProps extends IMenuProps = IMenuProps,
	TEvents extends TMenuEvents = TMenuEvents,
>
	extends TStylable<TProps, TEvents>
	implements IMenu<TProps, TEvents>
{
	protected override get _sink(): TEventSink<TMenuEvents> {
		return this.events
	}
	static override baseClass = 'so-menu'

	static defaultValues: typeof TStylable.defaultValues &
		TDefaultValues<IMenuProps, 'open' | 'placement' | 'openOn' | 'groupSeparators'> = {
		...TStylable.defaultValues,
		tag: 'span',
		open: false,
		placement: 'bottom-start',
		openOn: 'press',
		groupSeparators: true,
	}

	protected _open!: boolean
	protected _opened = false
	protected _placement: TMenuPlacement
	protected _openOn: TMenuOpenOn
	protected _groupSeparators: boolean
	protected _point: TMenuPoint | null = null
	protected _triggerAria: TAria
	protected _panelClasses: TClasses

	constructor(props: Partial<NoInfer<TProps>> = {}) {
		super(props)

		const ctor = new.target as typeof TMenu

		this._placement = props.placement ?? ctor.defaultValues.placement
		this._openOn = props.openOn ?? ctor.defaultValues.openOn
		this._groupSeparators = props.groupSeparators ?? ctor.defaultValues.groupSeparators

		this._aria.add('role', 'menu')

		this._triggerAria = new TAria()
		this._triggerAria.subscribe((_set, oldValue) =>
			this._sink.emit('change:triggerAria', {
				newValue: this._triggerAria.toObject(),
				oldValue,
			}),
		)

		// The teleported panel needs its own size and variant classes.
		this._panelClasses = new TClasses(`${ctor.baseClass}__panel`)
		this._panelClasses.subscribe((_set, oldValue) =>
			this._sink.emit('change:panelClasses', {
				newValue: this._panelClasses.toArray(),
				oldValue,
			}),
		)

		this._applyPanelSize(this.size)
		this._applyPanelVariant(this.variant)

		this.events.on('change:size', ({ newValue, oldValue }) =>
			this._applyPanelSize(newValue, oldValue),
		)
		this.events.on('change:variant', (payload) => {
			this._applyPanelVariant(payload.newValue, payload.oldValue)
			this._sink.emit('change:panelVariant', payload)
		})

		this._applyOpen(props.open ?? ctor.defaultValues.open)
	}

	get open(): boolean {
		return this._open
	}

	set open(value: boolean) {
		const oldOpen = this.open

		if (this._open === value) return

		this._applyOpen(value)
		this._sink.emit('change:open', { newValue: value, oldValue: oldOpen })
	}

	notifyChoose(_item: IMenuItem): void {
		this.open = false
	}

	get placement(): TMenuPlacement {
		return this._placement
	}

	set placement(value: TMenuPlacement) {
		const oldPlacement = this.placement

		if (this._placement === value) return

		this._placement = value
		this._sink.emit('change:placement', { newValue: value, oldValue: oldPlacement })
	}

	get openOn(): TMenuOpenOn {
		return this._openOn
	}

	set openOn(value: TMenuOpenOn) {
		const oldOpenOn = this.openOn

		if (this._openOn === value) return

		this._openOn = value
		this.point = null
		this._syncTriggerAria()
		this._sink.emit('change:openOn', { newValue: value, oldValue: oldOpenOn })
	}

	get groupSeparators(): boolean {
		return this._groupSeparators
	}

	set groupSeparators(value: boolean) {
		const oldGroupSeparators = this.groupSeparators

		if (this._groupSeparators === value) return

		this._groupSeparators = value
		this._sink.emit('change:groupSeparators', {
			newValue: value,
			oldValue: oldGroupSeparators,
		})
	}

	/** A context menu anchors at this viewport point until it is cleared. */
	get point(): TMenuPoint | null {
		return this._point
	}

	set point(value: TMenuPoint | null) {
		const oldPoint = this.point

		if (samePoint(this._point, value)) return

		this._point = value === null ? null : { x: value.x, y: value.y }
		this._sink.emit('change:point', { newValue: this._point, oldValue: oldPoint })
	}

	get triggerAria(): TAria {
		return this._triggerAria
	}

	get triggerDataset(): TDatasetAttributes {
		return { 'data-selected': this._open ? 'true' : 'false' }
	}

	get panelClasses(): TClasses {
		return this._panelClasses
	}

	get panelVariant(): TMenuVariant | undefined {
		return this.variant
	}

	/** Items mount on first open and stay mounted across subsequent closes. */
	get contentRendered(): boolean {
		return this._opened
	}

	protected _applyOpen(value: boolean): void {
		this._open = value

		if (value) this._opened = true

		this._syncTriggerAria()

		this._dataset.add('open', value)
	}

	/** Context menu targets do not expose menu button attributes. */
	protected _syncTriggerAria(): void {
		const button = this._openOn === 'press'

		this._triggerAria.add('aria-haspopup', button ? 'menu' : null)
		this._triggerAria.add('aria-expanded', button ? String(this._open) : null)
	}

	protected _applyPanelSize(newValue: TComponentSize, oldValue?: TComponentSize): void {
		this._panelClasses.swap({ prefix: '--size-', oldValue, newValue })
	}

	protected _applyPanelVariant(
		newValue: TMenuVariant | undefined,
		oldValue?: TMenuVariant,
	): void {
		this._panelClasses.swap({ prefix: '--variant-', oldValue, newValue })
	}

	override getProps(): TProps {
		return {
			...super.getProps(),
			open: this._open,
			placement: this._placement,
			openOn: this._openOn,
			groupSeparators: this._groupSeparators,
		}
	}
}
