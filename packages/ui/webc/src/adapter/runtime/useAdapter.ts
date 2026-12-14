/**
 * The Web Components binding over an assembled adapter context. The platform
 * has no reactivity: state is a plain object, `onUpdate` reports a change,
 * and the element base schedules the render. Core events are `CustomEvent`s
 * on the element; from the owner's markup they do not bubble. AGENTS.md (Web
 * Components), «Связка».
 */

import type { TActionEvent } from '@soxa-ui/core'
import { collectionState, collectionInitialInputs, toInstanceState } from '@soxa-ui/setup'
import type {
	IAdapterContext,
	IComponentContract,
	TAdapterState,
	TInstanceState,
} from '@soxa-ui/setup'
import { WebcProfile } from '../common/profile'
import { isOwnerMarkup } from './marks'

/**
 * Instance properties with plugin outputs, and facade properties. Outputs go
 * in one view with the instance, the owner's facade with the facade: from an
 * intersection of three views TypeScript does not infer the instance from the
 * expected type of the template context.
 */
export type TBindingState<
	TInstance,
	TFacade = unknown,
	TOutputs = unknown,
	TOwnerFacade = unknown,
> = TInstanceState<TInstance & TOutputs> & TInstanceState<TFacade & TOwnerFacade>

/** `TFacade` is the collection facade; the template calls collection commands via its context. */
type TExchange<TState> = {
	readonly state: TState
	syncProps(props: object): void
	detach(): void
	destroy(): void
}

export type TBinding<
	TInstance = object,
	TFacade = unknown,
	TOutputs = unknown,
	TOwnerFacade = unknown,
> = TExchange<TBindingState<TInstance, TFacade, TOutputs, TOwnerFacade>> & {
	readonly ctrl: TInstance
	readonly facade: TFacade
	bindElement(el: Element | null): void
}

export type TCollectionBinding<TFacade = object> = TExchange<TInstanceState<TFacade>> & {
	readonly facade: TFacade
}

export type TUpdateListener = (name: string, value: unknown) => void

/**
 * An event "before" (a `TActionEvent` argument) is cancelable: cancelling it
 * cancels the core event.
 *
 * A removed element sends nothing: the consumer took it down, and what its
 * teardown stirs (the blur of the removed node, the markup items leaving the
 * collection) is news to no one, as in the other adapters
 * (benchmarks/parity/README.md). An element moved elsewhere is assembled anew
 * on connecting (`ElementBase`), so its state starts over there too.
 */
function dispatch(
	host: HTMLElement,
	name: string,
	args: readonly unknown[],
	bubbles: boolean,
	action?: TActionEvent,
): void {
	if (!host.isConnected) return

	const detail = args.length > 1 ? args : args[0]
	const event = new CustomEvent(name, {
		detail,
		bubbles,
		composed: true,
		cancelable: action !== undefined,
	})

	if (!host.dispatchEvent(event)) action?.preventDefault()
}

function useExchange<C extends IComponentContract>(
	adapter: IAdapterContext<C>,
	host: HTMLElement,
	onUpdate: TUpdateListener,
): TExchange<TAdapterState<C>> {
	const binding = adapter.connect(WebcProfile)
	const bubbles = !isOwnerMarkup(host)
	const state: Record<string, unknown> = {}

	// The subscription hands over every property's value at once: that fills the state
	const unsubscribe = binding.state.subscribe((name, value) => {
		state[name] = value
		onUpdate(name, value)
	})

	// A failed attachment can detach the binding before the host receives it.
	let unbindEvents: (() => void) | undefined

	adapter.events.on('detach', () => {
		unbindEvents?.()
		unbindEvents = undefined
		unsubscribe()
	})

	adapter.attach()

	// Events after the acceptance: what it writes is the starting state, as in
	// the other adapters (benchmarks/parity/README.md). A component with
	// collection facades binds them first: the facade, accepted, writes into
	// the component (the months of Calendar's grids, Table's `dataset`)
	unbindEvents = binding.events.listen(
		(name, args) => dispatch(host, name, args, bubbles),
		(name, args) => dispatch(host, name, args, bubbles, args[0]),
	)

	return {
		state: toInstanceState<C>(state),

		// A delta, not `full`: the element passes one attribute or property at a time
		syncProps(props: object): void {
			binding.inputs.delta(collectionInitialInputs(adapter, props))
		},

		detach(): void {
			adapter.detach()
		},

		destroy(): void {
			adapter.destroy()
		},
	}
}

export function useAdapter<C extends IComponentContract>(
	adapter: IAdapterContext<C>,
	host: HTMLElement,
	onUpdate: TUpdateListener,
): TBinding<C['instance'], unknown, C['plugins']['outputs']> {
	return {
		...useExchange(adapter, host, onUpdate),
		ctrl: adapter.instance,
		facade: undefined,

		bindElement(el: Element | null): void {
			adapter.bindElement(el)
		},
	}
}

export function useCollectionAdapter<C extends IComponentContract>(
	adapter: IAdapterContext<C>,
	host: HTMLElement,
	onUpdate: TUpdateListener,
): TCollectionBinding<C['instance']> {
	return {
		...useExchange(adapter, host, onUpdate),
		facade: adapter.instance,
	}
}

export function joinBindings<TInstance, TFacade, TOutputs, TOwnerFacade = unknown>(
	owner: TBinding<TInstance, unknown, TOutputs>,
	facade: TCollectionBinding<TFacade>,
	ownerFacade?: TCollectionBinding<TOwnerFacade>,
): TBinding<TInstance, TFacade, TOutputs, TOwnerFacade> {
	const facades: TExchange<Readonly<Record<string, unknown>>>[] = ownerFacade
		? [facade, ownerFacade]
		: [facade]
	const state = collectionState(owner.state, ...facades.map((each) => each.state))

	return {
		// The owner and both facades seed all declared keys when they subscribe.
		state: state as TBindingState<TInstance, TFacade, TOutputs, TOwnerFacade>,
		ctrl: owner.ctrl,
		facade: facade.facade,

		syncProps(props: object): void {
			owner.syncProps(props)

			for (const each of facades) each.syncProps(props)
		},

		bindElement: owner.bindElement,

		detach(): void {
			owner.detach()

			for (const each of facades) each.detach()
		},

		destroy(): void {
			for (const each of facades) each.destroy()

			owner.destroy()
		},
	}
}
