import { it, expect } from 'vitest'
import { Component } from '@angular/core'
import { TButtonGroupItemComponent, TButtonGroupComponent, TMenuButtonComponent } from '../src'
import { mountHost, nextFrame, findIn } from './mount'

@Component({
	imports: [TButtonGroupItemComponent, TButtonGroupComponent, TMenuButtonComponent],
	template: `<span so-button-group size="lg"
		><button so-button-group-item type="button">Run</button
		><span so-menu-button aria_label="More" [items]="items"></span
	></span>`,
})
class Host {
	items = [{ text: 'Log', value: 'log' }]
}

it('groups independent actions with a native menu trigger', async () => {
	const fixture = mountHost(Host)
	await nextFrame()
	fixture.detectChanges()
	const root = findIn(fixture, '[so-button-group]', HTMLElement)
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
	await nextFrame()
	fixture.detectChanges()
	expect(trigger.getAttribute('aria-expanded')).toBe('true')
	expect(document.querySelector('[role=menuitem]')?.textContent).toContain('Log')
})
