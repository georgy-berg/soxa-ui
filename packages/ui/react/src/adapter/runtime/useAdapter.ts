/**
 * useAdapter — связка adapter-context с React через обмен `adapter.connect()`:
 * состояние — внешнее хранилище `useSyncExternalStore`, входы — эффектом,
 * события — колбэкам-пропсам, корень — `TRootRef`.
 * AGENTS.md (React), «Связка и состояние».
 */

import {
	useEffect,
	useInsertionEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useSyncExternalStore,
} from 'react'
import {
	TCollectionAriaState,
	collectionInitialInputs,
	collectionInitialState,
	toInstanceState,
} from '@soxa-ui/setup'
import type {
	IAdapterContext,
	TExchange,
	IComponentContract,
	TAdapterState,
	TStateSnapshot,
} from '@soxa-ui/setup'
import type { IPluginBundle } from '@soxa-ui/plugins'
import { ReactProfile } from '../common/profile'
import { isAccepting } from './useAdapterContext'
import { TRootRef, consumerRefOf, type TRootSource } from './root-ref.class'

export type TBinding<
	C extends IComponentContract = IComponentContract,
	TProps extends object = object,
> = {
	ctrl: C['instance']
	plugins: IPluginBundle | null
	/** Ref корня: привязка к `TElementPlugin`, и тот же узел — `ref` потребителя. */
	ref: (el: Element | null) => void
	/** Ref корня внутри обёртки (`toWrappedRootProps`): только привязка. */
	bindRef: (el: Element | null) => void
	/** Корень значением — для `useRootElement`. */
	root: TRootSource
	/** Пропсы, которые компонент не съел: уходят атрибутами в DOM. */
	forwardProps: Partial<TProps>
	state: TAdapterState<C>
}

/** Связка, к которой добавляют фасад: компонента или уже с фасадом. */
type TOwnerBinding<TProps extends object> = {
	forwardProps: Partial<TProps>
	state: object
}

/** Связка `TOwner` вместе с фасадом коллекции `F`: состояние обоих. */
export type TCollectionBinding<
	TOwner extends TOwnerBinding<TProps>,
	F extends IComponentContract,
	TProps extends object,
> = Omit<TOwner, 'state'> & { state: TOwner['state'] & TAdapterState<F> }

/** Only a prepared collection has a temporary state port. Release it at acceptance. */
function bind(adapter: IAdapterContext) {
	const binding = adapter.connect(ReactProfile)
	let source = collectionInitialState(adapter, binding.state)
	let handoff: { base: TStateSnapshot; snapshot: TStateSnapshot } | undefined
	let current: object = {}

	return {
		binding,
		update(props: object) {
			current = props
		},
		listen() {
			const stop = binding.events.listen((name, args) => {
				if (isAccepting(adapter)) return

				const callback: unknown = Reflect.get(current, name)

				if (typeof callback === 'function') callback(...args)
			})

			adapter.events.on('detach', stop)

			return () => {
				adapter.events.off('detach', stop)
				stop()
			}
		},
		getSnapshot() {
			const base = source.getSnapshot()
			if (handoff?.base === base) return handoff.snapshot

			handoff = undefined
			return base
		},
		subscribe: (notify: () => void) =>
			source instanceof TCollectionAriaState
				? source.subscribe(notify, (direct) => {
						const base = direct.getSnapshot()
						const snapshot = source.getSnapshot()

						// Keep the first render only until the next exchange revision.
						if (base !== snapshot) handoff = { base, snapshot }
						source = direct
					})
				: source.subscribe(notify),
	}
}

/** A binding and its root belong to the context, across all renders of that context. */
function useContextValue<T>(adapter: IAdapterContext, create: (context: IAdapterContext) => T): T {
	const ref = useRef<{ adapter: IAdapterContext; value: T } | null>(null)

	if (ref.current?.adapter !== adapter) ref.current = { adapter, value: create(adapter) }

	return ref.current.value
}

function useExchange(
	adapter: IAdapterContext,
	props: object,
): { binding: TExchange; state: TStateSnapshot } {
	const { binding, subscribe, getSnapshot, update, listen } = useContextValue(adapter, bind)
	const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)

	useInsertionEffect(() => update(props), [update, props])

	// Replaying unchanged inputs must preserve changes made by the model.
	useEffect(() => {
		binding.inputs.full(collectionInitialInputs(adapter, props))
	}, [props, binding])

	// Subscribe before ready. The layout cleanup also runs on a replay without removal.
	useLayoutEffect(listen, [listen])

	return { binding, state }
}

export function useAdapter<C extends IComponentContract, TProps extends object>(
	adapter: IAdapterContext<C>,
	props: TProps,
): TBinding<C, TProps> {
	const { binding, state } = useExchange(adapter, props)
	const root = useContextValue(adapter, (context) => new TRootRef(context))
	const consumer = consumerRefOf(props)

	// `ref` потребителя — до привязки ref узлов; сменился только он — после
	useInsertionEffect(() => root.consume(consumer), [root, consumer])
	useLayoutEffect(() => root.sync(), [root, consumer])

	const forwardProps = useMemo(() => binding.forward(props), [props, binding])

	return {
		ctrl: adapter.instance,
		plugins: adapter.bundle,
		ref: root.attach,
		bindRef: root.bind,
		root,
		forwardProps,
		state: toInstanceState<C>(state),
	}
}

/**
 * Связка компонента вместе с фасадом его коллекции. `ctrl` и корень —
 * компонента; фасад добавляет своё состояние и отбирает свои имена из того,
 * что компонент не съел.
 */
export function useCollectionAdapter<
	TOwner extends TOwnerBinding<TProps>,
	F extends IComponentContract,
	TProps extends object,
>(owner: TOwner, facade: IAdapterContext<F>, props: TProps): TCollectionBinding<TOwner, F, TProps> {
	const { binding, state } = useExchange(facade, props)
	const forwardProps = useMemo(
		() => binding.forward(owner.forwardProps),
		[owner.forwardProps, binding],
	)
	return { ...owner, forwardProps, state: { ...toInstanceState<F>(state), ...owner.state } }
}
