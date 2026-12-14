import { createResource, createSignal, For, Index, Show, Suspense } from 'solid-js'
import { Tabs } from '@soxa-ui/solid'
import { setupTabs, renderTabs, setupTabsContent } from '../../src/authoring'
import type { TStreamedPageProps } from './pages'

export function ConsumerEvent(props: { activated?: () => void }) {
	const [active, setActive] = createSignal(false)

	return (
		<div>
			<Show when={active()}>
				<b>Activated</b>
			</Show>
			<Tabs
				onItemActivated={() => {
					props.activated?.()
					setActive((previous) => !previous)
				}}
				content={<Tabs.Content value="b">Panel B</Tabs.Content>}
			>
				<Tabs.Item value="a" text="A" />
				<Tabs.Item value="b" text="B" active />
			</Tabs>
			<Show when={active()}>
				<i>After</i>
			</Show>
		</div>
	)
}

export function ConsumerState() {
	const binding = setupTabs({})

	return renderTabs(binding, {
		get leading() {
			return (
				<span>
					<For each={binding.state.activeItem ? ['Active'] : []}>
						{(label) => <b>{label}</b>}
					</For>
				</span>
			)
		},

		get children() {
			return (
				<>
					<Tabs.Item value="a" text="A" />
					<Tabs.Item value="b" text="B" active />
				</>
			)
		},
	})
}

function Panel() {
	const { state } = setupTabsContent({ value: 'b' })

	return (
		<Index each={state.rendered && state.active ? ['Panel B'] : []}>
			{(label) => <section>{label()}</section>}
		</Index>
	)
}

function Later(props: TStreamedPageProps) {
	const [ready] = createResource(() => props.wait?.then(() => true) ?? true)

	return (
		<Show when={ready()}>
			<Tabs.Item value="b" text="B" active />
		</Show>
	)
}

export function ConsumerStream(props: TStreamedPageProps) {
	return (
		<Tabs content={<Panel />}>
			<Tabs.Item value="a" text="A" />
			<Suspense>
				<Later wait={props.wait} />
			</Suspense>
		</Tabs>
	)
}
