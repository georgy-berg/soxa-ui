/**
 * The state a prepared mount renders before acceptance.
 */
import type { TPluginMount } from '@soxa-ui/plugins'
import {
	sameValue,
	type TStateListener,
	type TStateSnapshot,
} from '../../../protected/adapter/exchange'
import type { TCollectionStatePort } from './aria-state.types'

function recordOf(value: unknown): Readonly<Record<string, unknown>> {
	return typeof value === 'object' && value !== null
		? Object.fromEntries(Object.entries(value))
		: {}
}

/**
 * The shared model with the mount's patches over it (`TPluginMount.patches`).
 * Only the server render and a React render before commit need it: once the
 * mount is accepted, the patches are gone and the model is read as it is.
 *
 * A component and its collection facade share one bundle and so one mount:
 * a patch applies only to a field this state has, or the facade's state would
 * carry the patch alone over the component's whole field.
 */
export class TCollectionAriaState {
	private _prepared?: {
		base: TStateSnapshot
		patches: TPluginMount['patches']
		snapshot: TStateSnapshot
	}

	constructor(
		private readonly _state: TCollectionStatePort,
		private readonly _mount: TPluginMount,
	) {}

	getSnapshot(): TStateSnapshot {
		const base = this._state.getSnapshot()
		const prepared = this._prepared
		const patches = this._mount.patches

		if (prepared && prepared.base === base && prepared.patches === patches)
			return prepared.snapshot

		// Acceptance replaces the patched fields with model values. Compare only
		// those records shallowly, once at the handoff. Other fields keep their identity.
		if (prepared && this._mount.accepted) {
			const { snapshot } = prepared
			const matches = Object.keys(base).every((key) =>
				Object.hasOwn(prepared.patches, key)
					? sameValue(base[key], snapshot[key])
					: Object.is(base[key], snapshot[key]),
			)

			this._prepared = matches ? { base, patches, snapshot } : undefined
			return matches ? snapshot : base
		}

		const fields = this._patched(base)

		if (fields.length === 0) {
			this._prepared = undefined
			return base
		}

		const snapshot = { ...base }

		for (const name of fields) {
			snapshot[name] = Object.freeze({
				...recordOf(base[name]),
				...patches[name],
			})
		}

		this._prepared = { base, patches, snapshot: Object.freeze(snapshot) }

		return snapshot
	}

	/** A consumer that keeps the port can switch to the exchange state at acceptance. */
	subscribe(
		listener: TStateListener,
		accepted?: (state: TCollectionStatePort) => void,
	): () => void {
		const state = this._state

		if (accepted && this._mount.accepted) {
			// Subscribing refreshes any changes made since the last render.
			const release = state.subscribe(listener)
			accepted(state)

			return release
		}

		const patched = this._patched(state.getSnapshot())
		const pending: { view?: TCollectionAriaState } = { view: this }

		// Acceptance can change the rendered field without a model event.
		this._mount.defer(() => {
			if (!pending.view) return

			pending.view = undefined
			accepted?.(state)

			for (const name of patched) listener(name, state.getSnapshot()[name])
		})

		const release = state.subscribe((name) =>
			listener(name, (pending.view ?? state).getSnapshot()[name]),
		)

		return () => {
			pending.view = undefined
			release()
		}
	}

	private _patched(base: TStateSnapshot): string[] {
		return Object.keys(this._mount.patches).filter((name) => Object.hasOwn(base, name))
	}
}
