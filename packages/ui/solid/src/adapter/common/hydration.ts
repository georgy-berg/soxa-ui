import {
	createEffect,
	createMemo,
	createSignal,
	sharedConfig,
	untrack,
	type Accessor,
} from 'solid-js'
import { isServer } from 'solid-js/web'

/**
 * Открыто ли окно гидратации — условие `isHydrating` из `solid-js/web` без
 * узла (сам он не экспортирован). `done` — гидратацию сорвало расхождение или
 * первое делегированное событие, и Solid снова пишет в узлы.
 */
export function hydrating(): boolean {
	return !isServer && Boolean(sharedConfig.context) && !sharedConfig.done
}

/**
 * A consumer can supply attributes from a signal outside the exchange. A DOM
 * spread remembers writes even while Solid skips them during hydration.
 * Track the source once and let Solid's user effect publish after the window.
 */
export function createAttributes<T>(read: Accessor<T>): Accessor<T> {
	const source = createMemo(read)

	if (!hydrating()) return source

	const [current, publish] = createSignal(untrack(source))

	createEffect(() => {
		const next = source()

		publish(() => next)
	})

	return current
}
