import { Show, type JSX } from 'solid-js'
import { Root, createRootProps, renderSlot } from '../../adapter'
import { setupSkeleton } from './setup.component'
import type { SkeletonProps } from './base.component'

/**
 * Заглушка поверх будущего содержимого. Корень есть всегда: `rendered` и `visible`
 * решают только, показана ли заглушка (`present`), — в раскладку корня их нет.
 */
export function Skeleton(props: SkeletonProps): JSX.Element {
	return renderSkeleton(setupSkeleton(props), props)
}

export type TSkeletonBinding = Pick<
	ReturnType<typeof setupSkeleton>,
	'state' | 'forwardProps' | 'ref'
>

export function renderSkeleton(binding: TSkeletonBinding, props: SkeletonProps): JSX.Element {
	const state = binding.state
	const root = createRootProps(() => ({
		state: { classes: state.classes, layout_styles: state.layout_styles },
		sets: [state.attrs, state.aria],
		forward: binding.forwardProps(),
	}))

	return (
		<Root tag={state.tag} attributes={root} ref={binding.ref}>
			<Show when={state.present}>
				<div class="so-skeleton__placeholder" aria-hidden="true" />
			</Show>
			{renderSlot(props.children)}
		</Root>
	)
}
