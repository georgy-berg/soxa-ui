import { it, expect } from 'vitest'
import {
	type TButtonGroupElementProps,
	type TMenuButtonElementProps,
	TButtonGroupItemElement,
	TButtonGroupElement,
	TMenuButtonElement,
} from '../src'

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))

it('groups independent actions with a native menu trigger', async () => {
	const root = document.createElement('span', { is: 'so-button-group' })
	const menu = document.createElement('span', { is: 'so-menu-button' })
	const isGroup = (node: Element): node is TButtonGroupElementProps =>
		node instanceof TButtonGroupElement
	const isMenu = (node: Element): node is TMenuButtonElementProps =>
		node instanceof TMenuButtonElement

	if (!isGroup(root) || !isMenu(menu)) throw new Error('Unregistered button elements')

	root.size = 'lg'
	menu.aria_label = 'More'
	menu.items = [{ text: 'Log', value: 'log' }]
	root.append(new TButtonGroupItemElement(), menu)
	document.body.append(root)
	try {
		await frame()
		await frame()
		expect(root.getAttribute('role')).toBe('group')
		const buttons = root.querySelectorAll('button')
		expect(buttons).toHaveLength(2)
		const trigger = buttons[1]
		expect(trigger.type).toBe('button')
		expect(trigger.getAttribute('aria-haspopup')).toBe('menu')
		expect(trigger.getAttribute('aria-label')).toBe('More')
		expect(trigger.classList.contains('so-button--size-lg')).toBe(true)
		expect(buttons[0].classList.contains('so-button-group-item')).toBe(true)
		expect(buttons[0].classList.contains('so-button--size-lg')).toBe(true)
		expect(buttons[0].hasAttribute('aria-pressed')).toBe(false)
		buttons[0].click()
		expect(trigger.getAttribute('aria-expanded')).toBe('false')

		trigger.click()
		await frame()
		await frame()
		expect(trigger.getAttribute('aria-expanded')).toBe('true')
		expect(document.querySelector('[role=menuitem]')?.textContent).toContain('Log')
	} finally {
		root.remove()
	}
})
