/**
 * A read-only view over the live state of a component and its collection facades.
 */

type TSources = { readonly states: readonly object[] }

function sourceOf({ states }: TSources, key: PropertyKey): object | undefined {
	for (const state of states) if (Object.hasOwn(state, key)) return state
}

const VIEW: ProxyHandler<TSources> = {
	get(target, key) {
		const source = sourceOf(target, key)

		return source && Reflect.get(source, key)
	},
	has: (target, key) => sourceOf(target, key) !== undefined,
	ownKeys: ({ states }) => [...new Set(states.flatMap((state) => Reflect.ownKeys(state)))],
	getOwnPropertyDescriptor(target, key) {
		for (const state of target.states) {
			const descriptor = Reflect.getOwnPropertyDescriptor(state, key)
			if (!descriptor) continue

			// Preserve untracked presence checks, including on frozen server snapshots.
			return {
				value: 'value' in descriptor ? descriptor.value : Reflect.get(state, key),
				configurable: true,
				enumerable: true,
				writable: false,
			}
		}
	},
	set: () => false,
	deleteProperty: () => false,
	defineProperty: () => false,
}

/** Live state for adapters that track individual property reads. */
export function collectionState(
	owner: object,
	...facades: object[]
): Readonly<Record<string, unknown>> {
	return new Proxy<TSources>({ states: [owner, ...facades] }, VIEW)
}
