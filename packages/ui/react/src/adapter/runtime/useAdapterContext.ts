/**
 * useAdapterContext — keeps the component's contexts between renders and owns
 * their whole life: assembly on the first render, acceptance at the commit,
 * and removal on a committed change of layer or unmount. An effect replay
 * can repeat without changing the child's place in its parent's collection.
 * AGENTS.md (React), «Срок жизни контекста».
 */

import {
	useContext,
	useEffect,
	useEffectEvent,
	useId,
	useInsertionEffect,
	useMemo,
	useReducer,
	useRef,
} from 'react'
import {
	createAdapterContext,
	TCollectionPreparation,
	TCollectionPreparationLifetime,
	collectionPreparationConfig,
} from '@soxa-ui/setup'
import type { IAdapterContext, TElevatorFactory } from '@soxa-ui/setup'
import type { ICollectionTransaction } from '@soxa-ui/core'
import { ElevatorContext, type TElevatorLayer } from '../elevator/layer'
import { LocaleContext } from '../locale/context'
import { TReactElevatorScope } from '../elevator/scope.class'
import { TDrafts } from './drafts.class'

/** The context assembly the hook gives the factory: the signature of `createAdapterContext`. */
export type TCreateAdapterContext = typeof createAdapterContext

/** What the factory assembles: the component's context, or several (its own and the facade's). */
export type TAdapterContexts = IAdapterContext | readonly IAdapterContext[]

export type TAssembly<T extends TAdapterContexts> = {
	/** Exactly what the factory returned. */
	readonly contexts: T
	/** The layer: the parent's plus what the assembly put down. Children get it via `Elevate`. */
	readonly layer: TElevatorLayer
}

const nextVersion = (version: number) => version + 1

/** Assemblies React has not accepted yet, shared by all components. */
const drafts = new TDrafts()

function isList(contexts: TAdapterContexts): contexts is readonly IAdapterContext[] {
	return Array.isArray(contexts)
}

function listOf(contexts: TAdapterContexts): readonly IAdapterContext[] {
	return isList(contexts) ? contexts : [contexts]
}

const accepting = new Set<IAdapterContext>()

/** Each context's own acceptance supplies its initial state. Its parent hears the entry. */
export function isAccepting(context: IAdapterContext): boolean {
	return accepting.has(context)
}

interface IEffectState {
	accept?(built: TBuilt<TAdapterContexts>): void
	detach?(built: TBuilt<TAdapterContexts>): void
	release(built: TBuilt<TAdapterContexts>): void
	readonly expire?: () => void
}

/** One owner for drafts, committed contexts and their collection membership. */
class TBuilt<T extends TAdapterContexts> {
	private static readonly _removed: IEffectState = {
		release: (built) => built.destroy(),
	}

	private static readonly _mounted: IEffectState = {
		detach(built) {
			built._effect = TBuilt._removed

			for (const context of listOf(built.contexts)) context.detach()
		},
		release(built) {
			if (built.scope.readsLayer) built._awaitReplay()
			else built.destroy()
		},
	}

	private static readonly _draft: IEffectState = {
		...TBuilt._mounted,
		accept(built) {
			built._effect = TBuilt._mounted
			built._commit()
		},
	}

	private _effect: IEffectState | undefined = TBuilt._draft
	private _receipt?: ICollectionTransaction

	/** Preparation tracks resources; native acceptance alone confirms this attempt. */
	prepare(preparation: TCollectionPreparation | undefined): void {
		this._receipt = preparation?.pending(listOf(this.contexts), this.destroy)

		// Prepared collections already own a rollback deadline.
		if (!this._receipt && this._held?.length) drafts.expire(this._held)
	}

	/**
	 * @param contexts exactly what the factory returned
	 * @param scope the elevator the contexts are assembled on
	 * @param _held `ctrl` and the collection engine that came from outside
	 */
	constructor(
		readonly contexts: T,
		readonly scope: TReactElevatorScope,
		private _held: readonly object[] | undefined,
	) {}

	get destroyed(): boolean {
		return !this._effect
	}

	accept(): void {
		this._effect?.accept?.(this)
	}

	detach(): void {
		this._effect?.detach?.(this)
	}

	readonly release = (): void => {
		this._effect?.release(this)
	}

	/**
	 * The consumers of the contexts being accepted hear nothing of what the
	 * acceptance writes (an item entering its collection): that is the
	 * starting state, as in the other adapters, where the consumer starts
	 * listening after the acceptance. React accepts in a passive effect, after
	 * the consumer started listening in a layout effect (before the first
	 * paint, so `ready` of `TElementPlugin` is not lost), and accepts the
	 * children before the owner, whose consumer has to hear them enter.
	 */
	private _commit(): void {
		this._releaseDraft()?.commit()
		const contexts = listOf(this.contexts)

		for (const context of contexts) accepting.add(context)
		try {
			for (const context of contexts) context.attach()
		} catch (error) {
			// A failed effect never returns its release callback to React.
			this.destroy()
			throw error
		} finally {
			for (const context of contexts) accepting.delete(context)
		}
	}

	/** Removing an item from a live parent can change selection. Keep the registration
	 * through a synchronous effect replay. A real deletion detaches at commit. */
	private _awaitReplay(): void {
		const expire = () => {
			if (this._effect?.expire === expire) this.destroy()
		}

		this._effect = {
			expire,
			detach: TBuilt._mounted.detach,
			release: TBuilt._removed.release,
			accept(built) {
				built._effect = TBuilt._mounted
			},
		}

		queueMicrotask(expire)
	}

	get pendingRelease(): (() => void) | undefined {
		return this._effect?.expire
	}

	readonly destroy = (): void => {
		this.detach()
		if (!this._effect) return

		this._effect = undefined
		this._releaseDraft()?.cancel()

		for (const context of [...listOf(this.contexts)].reverse()) context.destroy()
	}

	private _releaseDraft(): ICollectionTransaction | undefined {
		const receipt = this._receipt
		this._receipt = undefined

		if (this._held) {
			drafts.forget(this._held)
			this._held = undefined
		}

		return receipt
	}
}

function onRemoval<T extends TAdapterContexts>(ref: { current: TBuilt<T> | null }) {
	return () => ref.current?.detach()
}

export function useAdapterContext<T extends TAdapterContexts>(
	factory: (create: TCreateAdapterContext, elevator: TElevatorFactory) => T,
): TAssembly<T> {
	const mountId = useId()
	const locale = useContext(LocaleContext)
	const parent = useContext(ElevatorContext)
	const ref = useRef<TBuilt<T> | null>(null)
	const preparationLifetime = useRef<TCollectionPreparationLifetime | null>(null)

	// The layer the last effect setup ran with
	const settled = useRef<TElevatorLayer | null>(null)
	const [, rerender] = useReducer(nextVersion, 0)

	const assemble = (layer: TElevatorLayer): TBuilt<T> => {
		const scope = new TReactElevatorScope(layer)
		let preparation: TCollectionPreparation | undefined
		const held: object[] = []

		// A retry of a discarded render over the same `ctrl` keeps the discarded one's id
		let id = mountId

		// A mount id and a locale given explicitly as options stay with whoever
		// gave them
		const create: TCreateAdapterContext = (descriptor, options, config) => {
			// One preparation per assembly pass: its receipt covers every context of it
			config = collectionPreparationConfig(descriptor, config, () => {
				preparationLifetime.current ??= new TCollectionPreparationLifetime()

				return (preparation ??= new TCollectionPreparation(
					scope.elevator,
					preparationLifetime.current,
				))
			})

			const taken = drafts.take(options)

			held.push(...taken.held)
			id = taken.mountId ?? id

			return createAdapterContext(descriptor, { mountId: id, locale, ...options }, config)
		}

		const built = new TBuilt(factory(create, scope.elevator), scope, held)

		drafts.add(held, built.destroy, id)

		// Register rollback only after all contexts exist, so it can release the whole assembly.
		try {
			built.prepare(preparation)
		} catch (error) {
			built.destroy()

			throw error
		}

		return built
	}

	// The factory of the last render, not of the one the effect saw
	const rebuild = useEffectEvent(() => assemble(parent))

	if (!ref.current || ref.current.destroyed) {
		ref.current = assemble(parent)
	}

	const built = ref.current

	// A stale read layer sets the effect up again with the new one
	const source = built.scope.isStale(parent) ? parent : settled.current

	useInsertionEffect(() => onRemoval(ref), [source])

	// A new render while hidden needs a fresh assembly. A synchronous replay has no render.
	const pendingRelease = built.pendingRelease
	useEffect(() => {
		settled.current = source

		pendingRelease?.()

		// A repeated setup: the component is alive, but its contexts are destroyed
		if (ref.current?.destroyed) {
			ref.current = rebuild()
			rerender()
		}

		const current = ref.current

		if (!current) return

		current.accept()

		return current.release
	}, [source])

	const layer = useMemo(() => built.scope.layerOver(parent), [built, parent])

	return { contexts: built.contexts, layer }
}
