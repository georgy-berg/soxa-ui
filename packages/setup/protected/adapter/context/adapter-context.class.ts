/**
 * TAdapterContext — a component for the time of its mount: instance, bundle,
 * exchange and extensions. Extensions are keyed by their class, as
 * `TPluginBundle` keys plugins.
 *
 * `bindElement` is a method of the context, not an extension: all six adapters
 * bind the root to `TElementPlugin`, and an extension each of them would have
 * to remember to install.
 *
 * The context's life is four phases: assembled, accepted by the framework
 * (`attach`), being removed (`detach`), destroyed. When the second and the
 * third come only the adapter's runtime knows: acceptance is the assembly
 * itself for Vue, Solid, Svelte, Angular and Web Components and the commit for
 * React; removal begins before the children go. So a phase is a method of the
 * context, as `bindElement` is, not a step every component remembers. The
 * context reports each phase to its listeners. A bundle owner also releases
 * the contexts sharing its plugins before it destroys them.
 *
 * The exchange members and the assembly props are held until the first
 * `connect()`: extensions read the props in their constructors (a collection
 * item's `meta`), the exchange starts its input memory from them and finds
 * its routes and owners by the members. From then on the exchange lives on
 * its own values, and the context lets both go: the props may be a snapshot
 * of one framework pass, and held until unmount they would keep stale values —
 * a table's previous row list with all its records.
 *
 * One exchange per mount: the first `connect()` creates it, a repeat with the
 * same profile returns it — a framework may call the binding's initializer
 * twice, and there are no assembly props left to start a second one. Another
 * profile is an error: one mount, one framework.
 *
 * The event bus and the extension list are created on first access: a
 * collection facade and a component without extensions have none.
 */

import { TEvented } from '@soxa-ui/core'
import { TElementPlugin } from '@soxa-ui/plugins'
import type { IPluginBundle } from '@soxa-ui/plugins'
import type { IComponentContract, IComponentDescriptor } from '../../define'
import type { IAdapterProfile } from '../../naming'
import { TExchange } from '../exchange/exchange.class'
import type { TMember } from '../exchange/member.class'
import { TSurface } from '../surface'
import { TOwnBundle } from './own-bundle.class'
import type { IAdapterContext, IBundleTenancy, TAdapterEvents, TAnyExtensionCtor } from './types'

/** What the first `connect()` creates the exchange from. */
interface IAssembly {
	readonly members: readonly TMember[]
	readonly props: object
}

/** Only operations still available to this mount have a handler. */
interface IContextState {
	attach?(context: TAdapterContext<IComponentContract>): void
	detach?(context: TAdapterContext<IComponentContract>): void
	destroy?(context: TAdapterContext<IComponentContract>): void
}

/** The extension was created by this very class, not by a subclass or a base. */
function isExact(extension: unknown, ExtensionCtor: TAnyExtensionCtor): boolean {
	return (
		typeof extension === 'object' &&
		extension !== null &&
		Object.getPrototypeOf(extension) === ExtensionCtor.prototype
	)
}

export class TAdapterContext<C extends IComponentContract> implements IAdapterContext<C> {
	// Shared states advance before notifying listeners, which may call back into the context.
	private static readonly _destroyed: IContextState = {}

	private static readonly _detached: IContextState = {
		destroy(context) {
			context._state = TAdapterContext._destroyed
			context._dispose()
		},
	}

	private static readonly _attached: IContextState = {
		...TAdapterContext._detached,
		detach(context) {
			context._state = TAdapterContext._detached
			context._events?.emit('detach')
		},
	}

	private static readonly _assembled: IContextState = {
		...TAdapterContext._attached,
		attach(context) {
			context._state = TAdapterContext._attached
			context._accept()
		},
	}

	/** Only bundles created by this runtime participate in shared teardown. */
	private static readonly _owners = new WeakMap<
		IPluginBundle,
		TAdapterContext<IComponentContract>
	>()
	private _facades?: IAdapterContext[]
	private _events?: TEvented<TAdapterEvents>
	/**
	 * Extensions, from the first one. A list, not a map by class: a context
	 * usually has one extension, and a map would cost three times as much.
	 */
	private _extensions?: unknown[]
	/** Before the first `connect()` — the members and assembly props, after it — the mount's exchange. */
	private _link: IAssembly | TExchange
	private _state = TAdapterContext._assembled

	constructor(
		readonly descriptor: IComponentDescriptor,
		readonly instance: C['instance'],
		private readonly _tenancy: IBundleTenancy,
		members: readonly TMember[],
		props: object,
		readonly embedded: string | undefined,
	) {
		this._link = { members, props }

		const { bundle } = _tenancy
		if (!bundle) return

		if (_tenancy instanceof TOwnBundle) {
			TAdapterContext._owners.set(bundle, this)
		} else {
			const owner = TAdapterContext._owners.get(bundle)
			if (owner) (owner._facades ??= []).push(this)
		}
	}

	get events(): TEvented<TAdapterEvents> {
		return (this._events ??= new TEvented())
	}

	get bundle(): IPluginBundle | null {
		return this._tenancy.bundle
	}

	get props(): object | undefined {
		return this._link instanceof TExchange ? undefined : this._link.props
	}

	connect(profile: IAdapterProfile): TExchange {
		const surface = TSurface.of(this.descriptor, profile)
		const link = this._link
		const exchange =
			link instanceof TExchange ? link : new TExchange(link.members, surface, link.props)

		if (exchange.surface !== surface) {
			throw new Error(
				`Обмен ${this.descriptor.ctor.name} уже заведён в другом профиле: одно монтирование — один фреймворк`,
			)
		}

		// The input memory has its own values now: the members and assembly props are not needed
		this._link = exchange

		return exchange
	}

	use(ExtensionCtor: TAnyExtensionCtor, options?: unknown): this {
		const extension = new ExtensionCtor(this, options)
		const extensions = (this._extensions ??= [])
		const index = extensions.findIndex((current) => isExact(current, ExtensionCtor))

		if (index === -1) extensions.push(extension)
		else extensions[index] = extension

		return this
	}

	get<T>(ExtensionCtor: new (...args: any[]) => T): T | undefined {
		const extension = this._extensions?.find((current) => isExact(current, ExtensionCtor))

		return extension instanceof ExtensionCtor ? extension : undefined
	}

	bindElement(element: Element | null): void {
		const plugin = this.bundle?.get(TElementPlugin)

		if (plugin) plugin.element = element
	}

	attach(): void {
		this._state.attach?.(this)
	}

	detach(): void {
		this._state.detach?.(this)
	}

	destroy(): void {
		this.detach()
		this._state.destroy?.(this)
	}

	private _accept(): void {
		try {
			this._events?.emit('attach')
		} catch (error) {
			// A facade may already have registered itself before its owner even attaches.
			const assembly = (this.bundle && TAdapterContext._owners.get(this.bundle)) ?? this

			assembly.destroy()
			throw error
		}
	}

	private _dispose(): void {
		if (this.bundle) this._releaseBundle(this.bundle)

		this._events?.emit('destroy')
		this._extensions = undefined
		this._tenancy.destroy()
	}

	private _releaseBundle(bundle: IPluginBundle): void {
		const owner = TAdapterContext._owners.get(bundle)

		if (owner !== this) {
			if (!owner?._facades) return

			const index = owner._facades.indexOf(this)
			if (index !== -1) owner._facades.splice(index, 1)
			return
		}

		TAdapterContext._owners.delete(bundle)
		if (!this._facades) return

		// Stop all consumers before one facade's departure updates another.
		for (const facade of this._facades) facade.detach()
		for (const facade of this._facades) facade.destroy()
		this._facades = undefined
	}
}
