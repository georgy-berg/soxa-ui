import type { TAria, IComponentView, TDefaultValues } from '@soxa-ui/core'
import { TBasePlugin } from '../../base'
import type { IPluginContext } from '../../base'
import type {
	IAriaLinks,
	IAriaParts,
	IAriaPluginOptions,
	IAriaPluginProps,
	TAriaPluginEvents,
} from './types'

const NO_LINKS: IAriaLinks = {}

const NO_PARTS: IAriaParts = {}

function sameLinks(a: IAriaLinks, b: IAriaLinks): boolean {
	return a.labelledBy === b.labelledBy && a.describedBy === b.describedBy
}

/** Applies accessible names and descriptions to the component or its designated part. */
export class TAriaPlugin extends TBasePlugin<any, TAriaPluginEvents> {
	static defaultValues: TDefaultValues<
		IAriaPluginProps,
		never,
		'label' | 'labelledBy' | 'describedBy'
	> = {
		label: undefined,
		labelledBy: undefined,
		describedBy: undefined,
	}

	private _aria: TAria | null = null
	private _label = TAriaPlugin.defaultValues.label
	private _labelledBy = TAriaPlugin.defaultValues.labelledBy
	private _describedBy = TAriaPlugin.defaultValues.describedBy
	private _links: IAriaLinks = NO_LINKS
	private _parts: IAriaParts = NO_PARTS
	private _role: string | undefined

	override install(ctx: IPluginContext, options?: IAriaPluginOptions): void {
		super.install(ctx, options)

		this._aria = options?.target?.(ctx) ?? ctx.getInstance<IComponentView>()?.aria ?? null
		this._role = options?.role

		this._apply()
	}

	get label(): string | undefined {
		return this._label
	}

	set label(value: string | undefined) {
		const oldLabel = this.label

		if (this._label === value) return

		this._label = value
		this._apply()
		this.events.emit('change:label', { newValue: value, oldValue: oldLabel })
	}

	get labelledBy(): string | undefined {
		return this._labelledBy
	}

	set labelledBy(value: string | undefined) {
		const oldLabelledBy = this.labelledBy

		if (this._labelledBy === value) return

		this._labelledBy = value
		this._apply()
		this.events.emit('change:labelledBy', { newValue: value, oldValue: oldLabelledBy })
	}

	get describedBy(): string | undefined {
		return this._describedBy
	}

	set describedBy(value: string | undefined) {
		const oldDescribedBy = this.describedBy

		if (this._describedBy === value) return

		this._describedBy = value
		this._apply()
		this.events.emit('change:describedBy', { newValue: value, oldValue: oldDescribedBy })
	}

	/** Label and description supplied by the surrounding field. */
	get links(): IAriaLinks {
		return this._links
	}

	set links(value: IAriaLinks) {
		if (sameLinks(value, this._links)) return

		this._links = value
		this._apply()
	}

	/** Descriptions from internal parts such as a character counter. */
	get parts(): IAriaParts {
		return this._parts
	}

	set parts(value: IAriaParts) {
		if (value.describedBy === this._parts.describedBy) return

		this._parts = value
		this._apply()
	}

	get named(): boolean {
		return !!(this._label || this._labelledBy || this._links.labelledBy)
	}

	private _apply(): void {
		const aria = this._aria

		if (!aria) return

		// An inherited aria-labelledby would override an explicit aria-label.
		const labelledBy = this._labelledBy || (this._label ? undefined : this._links.labelledBy)
		// Read field help first, then part descriptions, then the local description.
		const describedBy = [this._links.describedBy, this._parts.describedBy, this._describedBy]
			.filter(Boolean)
			.join(' ')

		aria.add('aria-label', this._label || null)
		aria.add('aria-labelledby', labelledBy || null)
		aria.add('aria-describedby', describedBy || null)

		if (!this._role) return

		// An unnamed icon stays decorative until it receives a name.
		aria.add('role', this.named ? this._role : null)
		aria.add('aria-hidden', this.named ? null : 'true')
	}

	override destroy(): void {
		this._aria = null
		this._label = undefined
		this._labelledBy = undefined
		this._describedBy = undefined
		this._links = NO_LINKS
		this._parts = NO_PARTS
		this._role = undefined

		super.destroy()
	}
}
