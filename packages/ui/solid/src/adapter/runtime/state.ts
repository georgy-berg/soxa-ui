import {
	batch,
	createSignal,
	getListener,
	getOwner,
	onMount,
	runWithOwner,
	type Signal,
} from 'solid-js'
import { isServer } from 'solid-js/web'
import type { IUpdateListener } from '@soxa-ui/setup'
import { hydrating } from '../common/hydration'

/**
 * Values follow the exchange immediately. Only tracked reads need a signal.
 * A signal marks a change, so a reader that first saw B during A → B → A
 * also observes the final A. No value is stored in the signal.
 */
export class TBindingState implements IUpdateListener {
	private readonly _owner = getOwner()
	private readonly _values: Record<string, unknown> = Object.create(null)
	private readonly _signals = new Map<PropertyKey, Signal<void>>()
	private _depth = 0
	private _scheduled = false
	private _dirty?: Set<() => void>
	private _notifications?: Array<() => void>

	readonly state = new Proxy(this._values, {
		get: (_, key) => this._read(key),
		set: () => false,
		deleteProperty: () => false,
		defineProperty: () => false,
	})

	private _read(key: PropertyKey): unknown {
		if (getListener()) {
			let signal = this._signals.get(key)

			if (!signal) {
				signal = createSignal<void>(undefined, { equals: false, internal: true })
				this._signals.set(key, signal)
			}

			signal[0]()
		}

		return Reflect.get(this._values, key)
	}

	readonly write = (key: string, value: unknown): void => {
		const previous = this._values[key]
		this._values[key] = value

		const signal = this._signals.get(key)

		if (!signal || Object.is(previous, value)) return

		;(this._dirty ??= new Set()).add(signal[1])
		this._publish()
	}

	begin(): void {
		this._depth++
	}

	end(): void {
		if (this._depth > 0) this._depth--
		this._publish()
	}

	/** Server rendering and the first client pass must see the same surrounding JSX. */
	notify(deliver: () => void): void {
		if (isServer) return
		if (this._notifications) {
			this._notifications.push(deliver)
			return
		}

		if (!this._scheduled && !hydrating()) return deliver()

		this._notifications = [deliver]
		this._publish()
	}

	/** A child may leave before the binding whose state it changed. */
	private _publish(): void {
		if (this._depth || this._scheduled || (!this._dirty && !this._notifications)) return

		if (!hydrating()) return this._flush()

		this._scheduled = true
		runWithOwner(this._owner, () => onMount(() => this._flush()))
	}

	private _flush(): void {
		const dirty = this._dirty
		const notifications = this._notifications

		this._scheduled = false
		this._dirty = undefined

		batch(() => {
			dirty?.forEach((publish) => publish())
			if (!notifications) return

			// A callback may append another event or detach the binding.
			this.begin()
			try {
				for (const deliver of notifications) deliver()
			} finally {
				this._notifications = undefined
				this.end()
			}
		})
	}

	detach(): void {
		this._dirty = undefined
		if (this._notifications) this._notifications.length = 0
		this._notifications = undefined
	}
}
