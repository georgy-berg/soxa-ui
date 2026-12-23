import { afterEach, expect, it } from 'vitest'
import { defineComponent, h, markRaw, nextTick, ref, renderSlot, type Component } from 'vue'
import { Button, Icon } from '@soxa-ui/vue'
import { hydrate, unmountHydrated } from './hydrate'

afterEach(unmountHydrated)

/** Check that hydration preserved the server node before inspecting its attributes. */
async function hydrateRoot(component: Component, selector: string, beforeHydrate?: () => void) {
	let original: Element | null = null

	const { server, client, warnings } = await hydrate(
		() => h(component),
		(container) => {
			original = container.querySelector(selector)
			beforeHydrate?.()
		},
	)
	await nextTick()

	const root = client.querySelector(selector)
	const initial = server.querySelector(selector)

	if (!root || !initial) throw new Error(`Missing ${selector}`)

	expect(root).toBe(original)
	expect(warnings).toEqual([])

	return { initial, root }
}

it('reconciles fallthrough data and ARIA attributes once, then lets Vue own updates', async () => {
	const attributes = ref<Record<string, string | boolean | null>>({
		'data-state': 'server',
		'data-server-only': 'old',
		'data-v-step': 'server',
		'data-v-tour': 'remove',
		'aria-current': 'page',
		'aria-hidden': true,
	})
	const parent = {
		__scopeId: 'data-v-11111111',
		render: () => h(Button, { text: 'Continue', ...attributes.value }),
	}

	const { root: button } = await hydrateRoot(parent, 'button', () => {
		attributes.value = {
			'data-state': 'client',
			'data-client-only': 'new',
			'data-v-step': 'client',
			'data-v-new': 'add',
			'data-disabled': 'consumer',
			'aria-current': null,
			'aria-hidden': false,
		}
	})

	expect(button.hasAttribute('data-v-11111111')).toBe(true)
	expect(button.getAttribute('data-v-step')).toBe('client')
	expect(button.hasAttribute('data-v-tour')).toBe(false)
	expect(button.getAttribute('data-v-new')).toBe('add')
	expect(button.getAttribute('data-state')).toBe('client')
	expect(button.hasAttribute('data-server-only')).toBe(false)
	expect(button.getAttribute('data-client-only')).toBe('new')
	expect(button.getAttribute('data-disabled')).toBe('consumer')
	expect(button.hasAttribute('aria-current')).toBe(false)
	expect(button.getAttribute('aria-hidden')).toBe('false')

	attributes.value = { 'data-state': 'updated', 'aria-current': 'step' }
	await nextTick()

	expect(button.getAttribute('data-state')).toBe('updated')
	expect(button.getAttribute('aria-current')).toBe('step')
	expect(button.hasAttribute('data-client-only')).toBe(false)
	expect(button.hasAttribute('data-v-step')).toBe(false)
	expect(button.hasAttribute('data-v-11111111')).toBe(true)
})

it.each([true, false])(
	'preserves scopes on a shared root with a scoped wrapper: %s',
	async (scoped) => {
		const wrapper = {
			__scopeId: scoped ? 'data-v-11111111' : undefined,
			render: () => h(Button, { text: 'Continue' }),
		}
		const parent = { __scopeId: 'data-v-22222222', render: () => h(wrapper) }

		const { initial, root } = await hydrateRoot(parent, 'button')

		expect(initial.hasAttribute('data-v-22222222')).toBe(true)
		expect(root.hasAttribute('data-v-22222222')).toBe(true)
		expect(root.hasAttribute('data-v-11111111')).toBe(scoped)
	},
)

it('preserves the slot host and content scopes on the same button', async () => {
	const slotHost = defineComponent({
		__scopeId: 'data-v-33333333',
		setup(_props, { slots }) {
			return () => h('section', [renderSlot(slots, 'default')])
		},
	})
	const parent = {
		__scopeId: 'data-v-22222222',
		render: () => h(slotHost, null, { default: () => h(Button, { text: 'Continue' }) }),
	}

	const { initial, root } = await hydrateRoot(parent, 'button')

	expect(initial.hasAttribute('data-v-33333333-s')).toBe(true)
	expect(root.hasAttribute('data-v-33333333-s')).toBe(true)
	expect(root.hasAttribute('data-v-22222222')).toBe(true)
})

it('keeps the glyph and parent scopes when Icon renders a component as its root', async () => {
	const glyph = markRaw({
		__scopeId: 'data-v-44444444',
		render: () => h('svg', [h('path')]),
	})
	const parent = { __scopeId: 'data-v-22222222', render: () => h(Icon, { tag: glyph }) }

	const { initial, root } = await hydrateRoot(parent, 'svg')

	expect(initial.hasAttribute('data-v-44444444')).toBe(true)
	expect(root.hasAttribute('data-v-44444444')).toBe(true)
	expect(root.hasAttribute('data-v-22222222')).toBe(true)
})

it('removes stale data even if it matches the scope of a different root', async () => {
	let server = true
	const layout = {
		render: () => h('section', [h(Button, server ? { 'data-v-55555555': 'old' } : {})]),
	}
	const parent = { __scopeId: 'data-v-55555555', render: () => h(layout) }

	const { initial, root } = await hydrateRoot(parent, 'button', () => {
		server = false
	})

	expect(initial.getAttribute('data-v-55555555')).toBe('old')
	expect(root.parentElement?.hasAttribute('data-v-55555555')).toBe(true)
	expect(root.hasAttribute('data-v-55555555')).toBe(false)
})
