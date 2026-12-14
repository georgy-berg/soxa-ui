// @vitest-environment jsdom
import { expect, it, vi } from 'vitest'
import { createEngineTabs } from '@soxa-ui/core'
import { TCollectionBundlesPlugin, TElementPlugin, TPluginBundle } from '../src'
import { TMarkupOrder } from '../src/custom/collection/markup-order.class'

it('stops tracking a replaced root even when its cleanup arrives late', () => {
	const owner = new TElementPlugin()
	const first = new TElementPlugin()
	const second = new TElementPlugin()
	const order = new TMarkupOrder(createEngineTabs(), owner)
	const item = {}
	const off = vi.spyOn(first.events, 'off')
	const replacementOff = vi.spyOn(second.events, 'off')

	const release = order.add(item, first)
	order.add(item, second)
	expect(off).toHaveBeenCalledWith('bind', expect.any(Function))

	release()
	expect(replacementOff).not.toHaveBeenCalled()
	order.destroy()
	expect(replacementOff).toHaveBeenCalledWith('bind', expect.any(Function))
})

it('moves only markup around data and leaves the engine alone after teardown', async () => {
	const engine = createEngineTabs({ items: ['a', 'data', 'b', 'c'].map((value) => ({ value })) })
	const { batch } = engine.extensions
	const [a, data, b, c] = batch.items
	const owner = new TPluginBundle({}).use(TElementPlugin).use(TCollectionBundlesPlugin)
	const registry = owner.get(TCollectionBundlesPlugin)
	const root = owner.get(TElementPlugin)
	if (!registry || !root) throw new Error('Missing owner plugins')

	registry.bindEngine(engine)
	const list = document.createElement('div')
	root.element = list
	const bundles = batch.items.map((item) => {
		const bundle = new TPluginBundle(item).use(TElementPlugin)
		const node = bundle.get(TElementPlugin)
		if (!node) throw new Error('Missing item root')

		node.element = list.appendChild(document.createElement('button'))
		registry.register(bundle, item)
		if (item !== data) registry.trackMarkup(bundle, item)
		return bundle
	})
	await Promise.resolve()

	list.prepend(list.children[1])
	await Promise.resolve()
	expect(batch.items).toEqual([a, data, b, c])

	list.prepend(list.children[3])
	await Promise.resolve()
	expect(batch.items).toEqual([c, data, a, b])
	expect(batch.shown).toEqual([c, data, a, b])

	owner.destroy()
	list.append(list.children[0])
	await Promise.resolve()
	expect(batch.items).toEqual([c, data, a, b])
	for (const bundle of bundles) bundle.destroy()
})
