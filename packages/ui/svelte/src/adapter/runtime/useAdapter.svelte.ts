/**
 * useAdapter — binds an adapter context to Svelte, the counterpart of Vue's
 * `useAdapter`.
 *
 * 1. Core → Svelte: a subscription to the binding state; one raw rune per property
 * 2. Svelte → Core: input props in an effect
 * 3. The component is accepted: `adapter.attach()` at initialisation
 * 4. Events go to the `onXxx` callback props, after the acceptance and until
 *    `detach`
 * 5. The root, by an attachment: to `TElementPlugin`, to the component's
 *    `ref` and to the `rootElement` rune
 * 6. Cleanup on destroy
 *
 * The collection facade is bound by `useCollectionAdapter`.
 * `joinBindings` joins it with the component's binding.
 * AGENTS.md (Svelte), «Связка».
 */

import { onDestroy, untrack } from 'svelte'
import { BROWSER } from 'esm-env'
import {
	collectionState,
	type TJoinedState,
	collectionInitialInputs,
	collectionInitialPrepared,
	collectionInitialState,
	toInstanceState,
} from '@soxa-ui/setup'
import type { IAdapterContext, IComponentContract, TAdapterState, TExchange } from '@soxa-ui/setup'
import { SvelteProfile } from '../common/profile'

/** The props the component did not take; it takes `ref` from `$props()` itself. */
type TForwardProps<TProps extends object> = Omit<Partial<TProps>, 'children' | 'ctrl' | 'ref'>

/** The root's receiver: the component's bindable `ref` prop, `(node) => (ref = node)`. */
export type TRootReceiver = (node: Element | null) => void

/** An assembly without its own root (`setupControl`): there is no one to give the node to. */
const NO_RECEIVER: TRootReceiver = () => {}

export type TBinding<
	C extends IComponentContract = IComponentContract,
	TProps extends object = object,
	TState extends object = TAdapterState<C>,
> = {
	readonly ctrl: C['instance']
	readonly state: TState
	/** The consumer's root attributes, with its attachments (symbol keys). */
	readonly forwardProps: TForwardProps<TProps>
	/** The root bound to `TElementPlugin`; `null` before the render. */
	readonly rootElement: Element | null
	/** The root's attachment: binds to `TElementPlugin`, then the component's `ref`. */
	attachElement: (node: Element) => () => void
	/** Only the binding: for a root inside a wrapper (`toWrappedRootProps`). */
	bindRef: (node: Element) => () => void
	/** Only the `ref`: for the root's wrapper. */
	consumerRef: (node: Element) => () => void
}

/** The binding of a collection facade: it has no `ctrl` and no root of its own. */
export type TCollectionBinding<TState extends object, TProps extends object = object> = {
	readonly state: TState
	/** The attributes the facade leaves; `joinBindings` passes it the component's rest. */
	forward: (props: TForwardProps<TProps>) => TForwardProps<TProps>
}

/** Subscription seeds every key before rendering. Each rune exists before its first tracked read. */
class TProperty {
	value = $state.raw<unknown>()

	constructor(value: unknown) {
		this.value = value
	}
}

type TValues = Record<PropertyKey, TProperty>

const STATE: ProxyHandler<TValues> = {
	get: (values, name) => values[name]?.value,
	getOwnPropertyDescriptor: (values, name) =>
		Object.hasOwn(values, name)
			? {
					// Looking up the owner of a collection key must not subscribe to its value.
					value: untrack(() => values[name].value),
					enumerable: true,
					configurable: true,
					writable: false,
				}
			: undefined,
	set: () => false,
	deleteProperty: () => false,
	defineProperty: () => false,
}

/** What `useAdapter` and `useCollectionAdapter` share. */
function useExchange(
	adapter: IAdapterContext,
	getProps: () => object,
): { exchange: TExchange; state: Readonly<Record<string, unknown>> } {
	const exchange = adapter.connect(SvelteProfile)

	// Prepared server markup needs no membership or foreign event subscriptions.
	if (!BROWSER && collectionInitialPrepared(adapter))
		return { exchange, state: collectionInitialState(adapter, exchange.state).getSnapshot() }

	const values: TValues = Object.create(null)

	// 1. Subscribe right away, not in an effect: there are no effects on the
	// server. The write is untracked: the core changes in the middle of
	// rendering too
	const release = exchange.state.subscribe((name, value) => {
		const property = values[name]

		if (property)
			untrack(() => {
				property.value = value
			})
		else values[name] = new TProperty(value)
	})

	// 2. The effect reads all props, the binding writes only the changed ones
	$effect(() => {
		exchange.inputs.full(collectionInitialInputs(adapter, getProps()))
	})

	let stop: (() => void) | undefined

	// The consumer stops on `detach`: it hears nothing once the teardown began,
	// as in the other adapters (benchmarks/parity/README.md). `detach` comes
	// from a pre-effect's teardown: Svelte destroys a block's effects in the
	// order they were made, and a pre-effect is made at once, before the
	// template's blocks, while `$effect` and `onDestroy` wait for the mount and
	// come after them. Stopped in those, the consumer heard the children go (the
	// markup items leaving the collection with an ever shorter list, the root's
	// unbinding). A collection item is also detached by its collection, before
	// the siblings go one by one (`TCollectionMembers`). The nodes are removed
	// before any effect, so the blur of a removed node still reaches the
	// consumer. The state stops with it: the rest would refresh for nothing
	// while the siblings leave. One listener for both: a second turns the
	// event's handler into a set
	adapter.events.on('detach', () => {
		stop?.()
		stop = undefined
		release()
	})
	$effect.pre(() => () => adapter.detach())

	// Server rendering also owns a context, even though no client effects run.
	onDestroy(() => adapter.destroy())
	adapter.attach()

	// 4. Events after the acceptance: what it writes is the starting state, as
	// in the other adapters (benchmarks/parity/README.md). Calendar and Table bind
	// their facades first to seed the component. A tab writes its value
	// before the facade applies its activation. One
	// subscription for the whole life, at initialisation, like the state: in an
	// effect it began after the children, and the markup items that joined the
	// collection while mounting never reached the consumer. The callback is
	// read lazily and called untracked: an event comes in the middle of
	// rendering too (an item joins inside the owner's block), and a consumer
	// writing its state there would be an unsafe mutation for Svelte.

	stop = exchange.events.listen((exportName, args) => {
		untrack(() => {
			const callback: unknown = Reflect.get(getProps(), exportName)

			if (typeof callback === 'function') callback(...args)
		})
	})

	return { exchange, state: new Proxy(values, STATE) }
}

/**
 * What the binding did not take, plus the consumer's attachments: Svelte
 * passes them as props with symbol keys, and the binding does not see them.
 */
function forwardOf<TProps extends object>(exchange: TExchange, props: TProps): Partial<TProps> {
	const forward = exchange.forward(props)

	for (const key of Object.getOwnPropertySymbols(props)) {
		Reflect.set(forward, key, Reflect.get(props, key))
	}

	return forward
}

/** `receive` is the root's receiver; an assembly without its own root (`setupControl`) has none. */
export function useAdapter<C extends IComponentContract, TProps extends object>(
	adapter: IAdapterContext<C>,
	getProps: () => TProps,
	receive: TRootReceiver = NO_RECEIVER,
): TBinding<C, TProps> {
	const { exchange, state } = useExchange(adapter, getProps)
	const forwardProps = $derived(forwardOf(exchange, getProps()))

	let rootElement = $state.raw<Element | null>(null)

	// 5. A tag change recreates the node: the cleanup unbinds the previous one
	const bindRef = (node: Element): (() => void) => {
		adapter.bindElement(node)
		rootElement = node

		return () => {
			adapter.bindElement(null)
			rootElement = null
		}
	}

	// Untracked: the `bind:ref={get, set}` setter is consumer code, and what it
	// reads would rerun the attachment
	const consumerRef = (node: Element): (() => void) => {
		untrack(() => receive(node))

		return () => untrack(() => receive(null))
	}

	return {
		ctrl: adapter.instance,
		state: toInstanceState<C>(state),
		bindRef,
		consumerRef,

		get forwardProps() {
			return forwardProps
		},

		get rootElement() {
			return rootElement
		},

		attachElement(node: Element) {
			const unbind = bindRef(node)
			const release = consumerRef(node)

			return () => {
				unbind()
				release()
			}
		},
	}
}

/**
 * The adapter of a collection facade: its state and what it leaves of the
 * attributes. No `ctrl` and no root: they are the component's, whose binding
 * `joinBindings` joins the facade with.
 */
export function useCollectionAdapter<F extends IComponentContract, TProps extends object>(
	facade: IAdapterContext<F>,
	getProps: () => TProps,
): TCollectionBinding<TAdapterState<F>, TProps> {
	const { exchange, state } = useExchange(facade, getProps)

	return {
		state: toInstanceState<F>(state),
		forward: (props) => forwardOf(exchange, props),
	}
}

/**
 * One binding of a component and its facades, for the markup: the state of
 * all of them as one view, the attributes of the last facade (each takes its
 * own from the rest of the previous one, the first from the component's),
 * `ctrl` and the root of the component.
 */
export function joinBindings<
	C extends IComponentContract,
	TProps extends object,
	TState extends object,
	TFacade extends object,
>(
	owner: TBinding<C, TProps, TState>,
	facade: TCollectionBinding<TFacade, TProps>,
): TBinding<C, TProps, TJoinedState<TState, TFacade>>
export function joinBindings<
	C extends IComponentContract,
	TProps extends object,
	TState extends object,
	TFacade extends object,
	TOwnerFacade extends object,
>(
	owner: TBinding<C, TProps, TState>,
	facade: TCollectionBinding<TFacade, TProps>,
	ownerFacade: TCollectionBinding<TOwnerFacade, TProps>,
): TBinding<C, TProps, TJoinedState<TJoinedState<TState, TFacade>, TOwnerFacade>>
export function joinBindings(
	owner: TBinding<IComponentContract, object, object>,
	...facades: TCollectionBinding<object, object>[]
): TBinding<IComponentContract, object, object> {
	const forwardProps = $derived(
		facades.reduce((rest, facade) => facade.forward(rest), owner.forwardProps),
	)

	return {
		ctrl: owner.ctrl,
		state: collectionState(owner.state, ...facades.map((facade) => facade.state)),
		attachElement: owner.attachElement,
		bindRef: owner.bindRef,
		consumerRef: owner.consumerRef,

		get forwardProps() {
			return forwardProps
		},

		get rootElement() {
			return owner.rootElement
		},
	}
}
