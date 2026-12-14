/** StrictMode must leave exactly one live set of subscriptions on an external engine. */

import { describe, it, expect } from 'vitest'
import { StrictMode, act } from 'react'
import { createRoot } from 'react-dom/client'
import { TListBox, createEngineListBox } from '@soxa-ui/core'
import { watchSubscriptions } from './initial-collection.helpers'
import { ListBox } from '@soxa-ui/react'

const ITEMS = [
	{ value: 'a', text: 'Первый' },
	{ value: 'b', text: 'Второй' },
]

/** Список над движком снаружи: владелец и движок собраны заранее, слежка — до монтирования. */
async function mountList(strict: boolean) {
	const owner = new TListBox()
	const engine = createEngineListBox({ owner, items: ITEMS })
	const live = watchSubscriptions(engine)
	const container = document.createElement('div')
	const root = createRoot(container)
	const list = <ListBox ctrl={owner} engine={engine} />

	document.body.append(container)

	act(() => root.render(strict ? <StrictMode>{list}</StrictMode> : list))
	// Микрозадачи: набор и движок объявляются на них
	await act(async () => {})

	return {
		live,
		unmount: () => {
			act(() => root.unmount())
			container.remove()
		},
	}
}

describe('движок снаружи', () => {
	it('StrictMode keeps the same number of live subscriptions', async () => {
		const plain = await mountList(false)
		const strict = await mountList(true)

		expect(plain.live()).toBeGreaterThan(0)
		expect(strict.live()).toBe(plain.live())

		plain.unmount()
		strict.unmount()
	})

	it('после размонтирования подписок на движке не остаётся', async () => {
		const plain = await mountList(false)
		const strict = await mountList(true)

		plain.unmount()
		strict.unmount()

		expect(plain.live()).toBe(0)
		expect(strict.live()).toBe(0)
	})
})
