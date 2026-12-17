import { it, expect } from 'vitest'
import { renderToString } from 'vue/server-renderer'
import { mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'
import { Button, ButtonGroup, MenuButton, Menu } from '../src'

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))

it('groups independent actions with a native menu trigger', async () => {
	const chosen: unknown[] = []
	const app = mount(ButtonGroup, {
		attachTo: document.body,
		props: { size: 'lg' },
		slots: {
			default: () => [
				h(Button, { text: 'Run', type: 'button' }),
				h(
					MenuButton,
					{
						aria_label: 'More',
						onChoose: (entry: { value: unknown }) => chosen.push(entry.value),
					},
					() => [
						h(Menu.Group, { label: 'Actions' }, () =>
							h(Menu.Item, { text: 'Log', value: 'log' }),
						),
						h(Menu.Separator),
					],
				),
			],
		},
	})
	try {
		await frame()
		const root = app.element
		expect(root.getAttribute('role')).toBe('group')
		const buttons = root.querySelectorAll('button')
		expect(buttons).toHaveLength(2)
		const trigger = buttons[1]
		expect(trigger.type).toBe('button')
		expect(trigger.getAttribute('aria-haspopup')).toBe('menu')
		expect(trigger.getAttribute('aria-label')).toBe('More')
		expect(trigger.classList.contains('so-button--size-lg')).toBe(true)
		expect(buttons[0].hasAttribute('aria-pressed')).toBe(false)
		buttons[0].click()
		expect(trigger.getAttribute('aria-expanded')).toBe('false')

		trigger.click()
		await frame()
		expect(trigger.getAttribute('aria-expanded')).toBe('true')
		expect(document.querySelector('[role=menuitem]')?.textContent).toContain('Log')
		document.querySelector<HTMLElement>('[role=menuitem]')?.click()
		await frame()
		expect(chosen).toEqual(['log'])
		expect(trigger.getAttribute('aria-expanded')).toBe('false')
		expect(document.activeElement).toBe(trigger)
		trigger.click()
		await frame()
		await app.setProps({ disabled: true })
		await nextTick()
		expect(trigger.disabled).toBe(true)
		expect(buttons[0].disabled).toBe(true)
		expect(trigger.getAttribute('aria-expanded')).toBe('false')
		await app.setProps({ disabled: false })
		expect(trigger.disabled).toBe(false)
	} finally {
		app.unmount()
	}
})

it('renders grouped controls and their accessible names before hydration', async () => {
	const html = await renderToString(
		h(ButtonGroup, { size: 'lg', orientation: 'vertical', disabled: true }, () => [
			h(Button, { text: 'Run' }),
			h(MenuButton, { aria_label: 'More', items: [{ text: 'Log', value: 'log' }] }),
		]),
	)
	const root = document.createElement('div')
	root.innerHTML = html
	expect(
		root.firstElementChild?.classList.contains('so-button-group--orientation-vertical'),
	).toBe(true)
	expect(root.querySelectorAll('button:disabled.so-button--size-lg')).toHaveLength(2)
	expect(root.querySelector('[aria-haspopup="menu"]')?.getAttribute('aria-label')).toBe('More')
})
