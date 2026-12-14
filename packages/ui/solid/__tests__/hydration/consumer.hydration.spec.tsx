import { describe, expect, it, vi } from 'vitest'
import { createRenderEffect, createRoot } from 'solid-js'
import { TAlertDialog, type TActionEvent } from '@soxa-ui/core'
import { setupAlertDialog } from '../../src/authoring'
import { ConsumerEvent, ConsumerState, ConsumerStream } from './consumer'
import { hydrateServed, markupOf, serve, serveStreamed } from './serve'

describe('Consumer JSX using native Solid control flow', () => {
	it('updates Show from a notification and keeps subsequent clicks synchronous', () => {
		const container = serve(markupOf('consumer-event'))
		const first = container.querySelector('[role=tab]')
		const activated = vi.fn()

		expect(container.querySelector('i')).toBeNull()

		hydrateServed(container, () => <ConsumerEvent activated={activated} />)

		const tabs = container.querySelectorAll<HTMLElement>('[role=tab]')
		expect(tabs[0]).toBe(first)
		expect(activated).toHaveBeenCalledTimes(1)
		expect(container.querySelectorAll('i')).toHaveLength(1)
		expect(container.querySelector('b')?.textContent).toBe('Activated')
		expect(Array.from(tabs, (tab) => tab.tabIndex)).toEqual([-1, 0])
		expect(container.querySelector('[role=tabpanel]')?.textContent).toBe('Panel B')

		tabs[0]?.click()
		expect(activated).toHaveBeenCalledTimes(2)
		expect(container.querySelector('i')).toBeNull()
		expect(container.querySelector('b')).toBeNull()
		expect(container.querySelector('[role=tabpanel]')).toBeNull()

		tabs[1]?.click()
		expect(activated).toHaveBeenCalledTimes(3)
		expect(container.querySelector('[role=tabpanel]')?.textContent).toBe('Panel B')
	})

	it('answers cancelable actions synchronously while hydrating', () => {
		const ctrl = new TAlertDialog({ visible: true })
		const confirm = vi.fn((action: TActionEvent) => action.preventDefault())

		hydrateServed(serve(''), () => {
			setupAlertDialog({ ctrl, onConfirm: confirm })
			ctrl.confirm()
			expect(confirm).toHaveBeenCalledTimes(1)
			expect(ctrl.visible).toBe(true)

			return null
		})
	})

	it('keeps new reads live and rebinds earlier readers when a value changes back', () => {
		const ctrl = new TAlertDialog({ visible: true })
		const events: boolean[] = []
		const earlier: unknown[] = []
		const later: unknown[] = []

		hydrateServed(serve(''), () => {
			const { state } = setupAlertDialog({
				ctrl,
				onChangeVisible: ({ newValue }) => events.push(newValue),
			})

			createRenderEffect(() => {
				earlier.push(state.visible)
			})
			ctrl.visible = false
			createRenderEffect(() => {
				later.push(state.visible)
			})
			ctrl.visible = true

			expect(earlier).toEqual([true])
			expect(later).toEqual([false])
			expect(events).toEqual([])

			return null
		})

		expect(events).toEqual([false, true])
		expect(earlier).toEqual([true, true])
		expect(later).toEqual([false, true])

		ctrl.visible = false
		expect(earlier.at(-1)).toBe(false)
		expect(later.at(-1)).toBe(false)
		expect(events).toEqual([false, true, false])
	})

	it('drains events from a callback after those that were queued first', () => {
		const ctrl = new TAlertDialog({ visible: true })
		const values: boolean[] = []

		hydrateServed(serve(''), () => {
			setupAlertDialog({
				ctrl,
				onChangeVisible: ({ newValue }) => {
					values.push(newValue)
					if (values.length === 1) ctrl.visible = false
				},
			})

			ctrl.visible = false
			ctrl.visible = true
			return null
		})

		expect(values).toEqual([false, true, false])
	})

	it('stops a pending batch when its first callback unmounts the binding', () => {
		const ctrl = new TAlertDialog({ visible: true })
		const values: boolean[] = []

		hydrateServed(serve(''), () => {
			createRoot((dispose) => {
				setupAlertDialog({
					ctrl,
					onChangeVisible: ({ newValue }) => {
						values.push(newValue)
						dispose()
					},
				})
				ctrl.visible = false
				ctrl.visible = true
			})

			return null
		})

		expect(values).toEqual([false])
	})

	it('drops pending notifications when the binding leaves before mount', () => {
		const changed = vi.fn()

		hydrateServed(serve(''), () => {
			createRoot((dispose) => {
				const ctrl = new TAlertDialog({ visible: true })
				setupAlertDialog({ ctrl, onChangeVisible: changed })

				ctrl.visible = false
				expect(changed).not.toHaveBeenCalled()
				dispose()
			})

			return null
		})

		expect(changed).not.toHaveBeenCalled()
	})

	it('updates For in an earlier slot from the collection binding', () => {
		const container = serve(markupOf('consumer-state'))

		hydrateServed(container, () => <ConsumerState />)

		expect(container.querySelector('b')?.textContent).toBe('Active')
		expect(
			Array.from(
				container.querySelectorAll<HTMLElement>('[role=tab]'),
				(tab) => tab.tabIndex,
			),
		).toEqual([-1, 0])
	})

	it('updates Index from a custom panel binding after a streamed item joins', async () => {
		const stream = serveStreamed(markupOf('consumer-stream'))

		hydrateServed(stream.container, () => <ConsumerStream />, stream.options)
		expect(stream.container.querySelector('section')).toBeNull()

		stream.deliver()
		await stream.resolve()
		expect(stream.container.querySelector('section')?.textContent).toBe('Panel B')

		stream.container.querySelector<HTMLElement>('[role=tab]')?.click()
		expect(stream.container.querySelector('section')).toBeNull()
	})
})
