import { it, expect } from 'vitest'
import { act } from 'react'
import { ButtonGroup, MenuButton } from '../src'
import { mount, nextFrame } from './mount'

it('groups independent actions with a native menu trigger', async () => {
	const app = mount(
		<ButtonGroup size="lg">
			<ButtonGroup.Item text="Run" type="button" />
			<MenuButton aria_label="More" items={[{ text: 'Log', value: 'log' }]} />
		</ButtonGroup>,
	)
	await nextFrame()
	const root = app.root()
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

	await act(async () => {
		trigger.click()
		await Promise.resolve()
	})
	await nextFrame()
	expect(trigger.getAttribute('aria-expanded')).toBe('true')
	expect(document.querySelector('[role=menuitem]')?.textContent).toContain('Log')
})
