import { Show, For, type Accessor, type JSX } from 'solid-js'
import type { TTreeRenderEntry, TTreeRenderItem } from '@soxa-ui/core'
import { Elevate, Root, createRootProps, resolveSlot } from '../../adapter'
import { TreeItem } from './item'
import { setupTree } from './setup.component'
import type { TreeProps } from './base.component'

function itemOf(entry: TTreeRenderEntry): TTreeRenderItem | undefined {
	return entry.kind === 'item' ? entry : undefined
}

function fillerStyle(entry: TTreeRenderEntry): JSX.CSSProperties | undefined {
	return entry.kind === 'filler' ? entry.style : undefined
}

export function Tree(props: TreeProps): JSX.Element {
	return renderTree(setupTree(props), props)
}

export type TTreeBinding = Pick<
	ReturnType<typeof setupTree>,
	'ref' | 'forwardProps' | 'state' | 'layer'
>

export function renderTree(binding: TTreeBinding, props: TreeProps): JSX.Element {
	const state = binding.state
	const layout = () => state.layout ?? []
	const root = createRootProps(() => ({
		state,
		sets: [state.attrs, state.aria, state.dataset],
		forward: binding.forwardProps(),
	}))
	const empty = resolveSlot(
		() => props.empty,
		() => ({}),
	)

	const drawEntry = (entry: Accessor<TTreeRenderEntry>) => (
		<Show
			when={itemOf(entry())}
			fallback={
				<div class="so-tree__filler" aria-hidden="true" style={fillerStyle(entry())} />
			}
		>
			{(item) => (
				<TreeItem ctrl={item().item} entry={item()} slots={props}>
					<For each={item().children.map((child) => child.key)}>
						{(_, index) => drawEntry(() => item().children[index()])}
					</For>
				</TreeItem>
			)}
		</Show>
	)

	return (
		<Show when={state.rendered}>
			<Root tag={state.tag} attributes={root} ref={binding.ref}>
				<Elevate layer={binding.layer}>
					<Show when={state.layout?.length} fallback={empty()}>
						<For each={layout().map((entry) => entry.key)}>
							{(_, index) => drawEntry(() => layout()[index()])}
						</For>
					</Show>
				</Elevate>
			</Root>
		</Show>
	)
}
