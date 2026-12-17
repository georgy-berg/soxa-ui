import { it, expect } from 'vitest'
import { TButtonGroupItem, TButtonGroup, TMenuButton } from '../src'

it('resolves group defaults and restores edits made while the group is disabled', () => {
	const group = new TButtonGroup({ size: 'lg', view: 'ghost', disabled: true })
	const button = new TButtonGroupItem({ size: 'sm', view: 'solid' })

	button.applyButtonGroup(group)
	expect(button.disabled).toBe(true)
	expect(button.view).toBe('solid')
	expect(button.size).toBe('lg')

	button.view = undefined
	button.disabled = false
	expect(button.disabled).toBe(true)
	expect(button.view).toBe('ghost')

	button.applyButtonGroup(undefined)
	expect(button.size).toBe('sm')
	expect(button.disabled).toBe(false)
	expect(button.view).toBeUndefined()
})

it('closes the menu when the trigger becomes disabled', () => {
	const menu = new TMenuButton({ text: 'Actions', open: true })
	expect(menu.triggerButton.text).toBe('Actions')
	menu.disabled = true
	expect(menu.open).toBe(false)
	menu.open = true
	expect(menu.open).toBe(false)
	menu.disabled = false
	menu.open = true
	expect(menu.triggerAria.toObject()['aria-expanded']).toBe('true')
})
