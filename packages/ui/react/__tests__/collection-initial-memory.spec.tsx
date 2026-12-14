import { queryObjects } from 'node:v8'
import { act, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { createEngineTabs, TTabsItem, TTabsItemCollectionFacade } from '@soxa-ui/core'
import { Tabs } from '@soxa-ui/react'
import { TCollectionAriaState } from '@soxa-ui/setup'
import { afterEach, expect, it, vi } from 'vitest'
import { TCollectionTransaction } from '../../../core/src/components/base/collection/engine/transactions/transaction.class'
import { Example, initial, selected, watchSubscriptions } from './initial-collection.helpers'
import { mount, track } from './mount'

const facades = () => queryObjects(TTabsItemCollectionFacade, { format: 'count' })
const receipts = () => queryObjects(TCollectionTransaction, { format: 'count' })

afterEach(() => {
	vi.useRealTimers()
	vi.restoreAllMocks()
})

it('releases transaction receipts and ARIA state ports while a prepared collection stays mounted', () => {
	const engine = createEngineTabs({ items: initial.items })
	const mounted = mount(<Example engine={engine} />)

	expect(selected(mounted.container)).toEqual(['false', 'true'])
	expect(receipts()).toBe(0)
	expect(queryObjects(TCollectionAriaState, { format: 'count' })).toBe(0)

	expect(selected(mounted.container)).toEqual(['false', 'true'])
})

it.each([false, true])(
	'releases abandoned item renders while the same Tabs stays mounted, initial=%s',
	async (prepared) => {
		vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] })
		const engine = createEngineTabs(prepared ? { items: initial.items } : {})

		// Lazy slot content suspends after item setup. Using use() here would also retain
		// the last suspended fiber for React's development diagnostics.
		const pending = Promise.withResolvers<{ default: () => string }>()
		const LateLabel = lazy(() => pending.promise)
		const second = prepared ? { initial: 1 } : { value: 'b', active: true }

		const view = (attempt?: number) => (
			<Tabs engine={engine} initial={prepared ? initial : undefined}>
				{prepared ? <Tabs.Item initial={0} /> : <Tabs.Item value="a" text="A" active />}
				{attempt !== undefined && (
					<Suspense key={attempt} fallback="Waiting">
						<Tabs.Item {...second}>
							<LateLabel />
						</Tabs.Item>
					</Suspense>
				)}
			</Tabs>
		)

		const container = document.body.appendChild(document.createElement('div'))
		const root = createRoot(container)
		track(root)

		const render = (attempt?: number) => act(async () => root.render(view(attempt)))

		await render()

		const first = container.querySelector('[role=tab]')
		const items = [...engine.extensions.batch.items]
		const active = engine.extensions.activation.activeItem
		const live = watchSubscriptions(engine)

		expect(first?.textContent).toBe('A')
		expect(items.map((item) => item.value)).toEqual(prepared ? ['a', 'b'] : ['a'])
		expect(facades()).toBe(1)
		expect(receipts()).toBe(0)

		for (let attempt = 0; attempt < 3; attempt++) {
			await render(attempt)

			expect(container.textContent).toBe('AWaiting')
			expect(engine.extensions.batch.items).toHaveLength(items.length)
			expect(engine.extensions.activation.activeItem).toBe(active)
		}

		if (prepared) {
			const attempts = receipts()

			expect(attempts).toBeGreaterThan(0)

			// Dropping the receipt alone would skip cleanup of the item context.
			const clear = vi.spyOn(TTabsItemCollectionFacade.prototype, 'clearContext')

			await act(async () => {
				vi.advanceTimersByTime(1000)
			})

			expect(clear).toHaveBeenCalledTimes(attempts)
		}

		expect(container.textContent).toBe('AWaiting')
		expect(live()).toBe(0)

		// Spy histories would otherwise keep the discarded receivers alive during GC.
		vi.clearAllMocks()

		expect(receipts()).toBe(0)
		expect(facades()).toBe(1)
		expect(queryObjects(TTabsItem, { format: 'count' })).toBe(items.length)
		expect(queryObjects(TCollectionAriaState, { format: 'count' })).toBe(0)

		// A late resolution must not revive the abandoned item.
		await render()
		await act(async () => pending.resolve({ default: () => 'B' }))

		expect(container.textContent).toBe('A')
		expect(container.querySelector('[role=tab]')).toBe(first)
		expect(engine.extensions.activation.activeItem).toBe(active)
		expect(engine.extensions.batch.items).toHaveLength(items.length)
		items.forEach((item, index) => expect(engine.extensions.batch.items[index]).toBe(item))
	},
	30000,
)
