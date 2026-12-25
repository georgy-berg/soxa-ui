import { Component, signal } from '@angular/core'
import { it, expect } from 'vitest'
import { SlotDirective } from '../src/adapter/runtime/slot.directive'
import { TMenuButtonComponent } from '../src/components/menu-button/menu-button.component'
import { mountHost, nextFrame, find, findIn } from './mount'

@Component({
	imports: [TMenuButtonComponent, SlotDirective],
	template: `
		<span so-menu-button aria_label="Actions" [size]="size()" [items]="items">
			<ng-template slot="trigger">
				<button type="button" class="extra-trigger">Extra</button>
			</ng-template>
			<ng-template slot="item" let-text="text">Action: {{ text }}</ng-template>
			<ng-template slot="item-header" let-text="text" let-open="open">
				{{ text }} {{ open ? 'expanded' : 'collapsed' }}
			</ng-template>
		</span>
		<span so-menu-button text="Without slot" [items]="items"></span>
	`,
})
class Host {
	readonly size = signal<'lg' | 'sm'>('lg')
	readonly items = [
		{ text: 'Open', value: 'open' },
		{ text: 'Share', value: 'share', items: [{ text: 'Link', value: 'link' }] },
	]
}

async function render() {
	const fixture = mountHost(Host)

	async function settle() {
		fixture.detectChanges()
		await nextFrame()
		fixture.detectChanges()
	}

	await settle()

	const root = findIn(fixture, '[so-menu-button]', HTMLElement)
	const trigger = find(root, 'button.so-menu-button__trigger', HTMLButtonElement)

	return { fixture, root, trigger, settle }
}

function panelOf(trigger: HTMLElement) {
	const id = trigger.getAttribute('aria-controls')

	if (!id) throw new Error('The trigger must point to its menu panel')

	const panel = find(document, `#${id}[role="menu"]`, HTMLElement)

	expect(trigger.id).not.toBe('')
	expect(panel.getAttribute('aria-labelledby')).toBe(trigger.id)

	return panel
}

function click(target: HTMLElement): void {
	target.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'mouse' }))
	target.focus()
	target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
}

function press(target: HTMLElement, key: string): void {
	target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
}

it('renders one built-in trigger with or without a trigger slot', async () => {
	const { fixture, root, trigger } = await render()
	const withoutSlot = findIn(fixture, '[so-menu-button]:nth-of-type(2)', HTMLElement)

	expect(root.querySelectorAll('button')).toHaveLength(1)
	expect(root.querySelector('.extra-trigger')).toBeNull()
	expect(trigger.getAttribute('aria-label')).toBe('Actions')
	expect(withoutSlot.querySelectorAll('button')).toHaveLength(1)
	expect(withoutSlot.querySelector('button')?.classList).toContain('so-menu-button__trigger')
})

it('keeps the trailing arrow in sync with the trigger size', async () => {
	const { fixture, trigger } = await render()
	const arrow = find(trigger, 'svg[slot="trailing"][so-icon]', SVGElement)

	expect(trigger.classList).toContain('so-button--size-lg')
	expect(arrow.classList).toContain('so-icon--size-lg')

	fixture.componentInstance.size.set('sm')
	fixture.detectChanges()

	expect(trigger.classList).toContain('so-button--size-sm')
	expect(arrow.classList).toContain('so-icon--size-sm')
	expect(arrow.classList).not.toContain('so-icon--size-lg')
})

it('opens the initial items by keyboard and returns focus to the same trigger on Escape', async () => {
	const { trigger, settle } = await render()
	const panel = panelOf(trigger)

	expect(trigger.getAttribute('aria-expanded')).toBe('false')
	expect(panel.querySelector('[role="menuitem"]')).toBeNull()

	trigger.focus()
	press(trigger, 'ArrowDown')
	await settle()

	const row = find(panel, '[role="menuitem"]', HTMLElement)

	expect(trigger.getAttribute('aria-expanded')).toBe('true')
	expect(panelOf(trigger)).toBe(panel)
	expect(row.textContent?.trim()).toBe('Action: Open')
	expect(document.activeElement).toBe(row)

	press(row, 'Escape')
	await settle()

	expect(trigger.getAttribute('aria-expanded')).toBe('false')
	expect(panelOf(trigger)).toBe(panel)
	expect(document.activeElement).toBe(trigger)
})

it('opens on click and preserves the item and submenu slot contexts', async () => {
	const { root, trigger, settle } = await render()

	click(trigger)
	await settle()

	const panel = panelOf(trigger)
	const share = find(panel, '[role="menuitem"][aria-haspopup="menu"]', HTMLElement)

	expect(root.querySelectorAll('button')).toHaveLength(1)
	expect(trigger.getAttribute('aria-expanded')).toBe('true')
	expect(share.textContent?.trim()).toBe('Share collapsed')

	click(share)
	await settle()

	const link = find(panelOf(share), '[role="menuitem"]', HTMLElement)

	expect(share.textContent?.trim()).toBe('Share expanded')
	expect(link.textContent?.trim()).toBe('Action: Link')
})
