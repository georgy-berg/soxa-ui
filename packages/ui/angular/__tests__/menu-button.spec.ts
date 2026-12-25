import { Component, signal } from '@angular/core'
import { it, expect } from 'vitest'
import { SlotDirective } from '../src/adapter/runtime/slot.directive'
import { TMenuButtonComponent } from '../src/components/menu-button/menu-button.component'
import { mountHost, nextFrame, find, findIn } from './mount'

@Component({
	imports: [TMenuButtonComponent, SlotDirective],
	template: `
		<span so-menu-button text="With slot" [size]="size()" [items]="items">
			<ng-template slot="trigger">
				<button type="button" class="extra-trigger">Extra</button>
			</ng-template>
		</span>
		<span so-menu-button text="Without slot" [size]="size()" [items]="items"></span>
	`,
})
class Host {
	readonly size = signal<'lg' | 'sm'>('lg')
	readonly items = [{ text: 'Open', value: 'open' }]
}

async function render() {
	const fixture = mountHost(Host)

	await nextFrame()
	fixture.detectChanges()

	return fixture
}

function click(target: HTMLElement): void {
	target.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'mouse' }))
	target.focus()
	target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
}

function press(target: HTMLElement, key: string): void {
	target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
}

it('renders one built-in trigger and does not instantiate a trigger slot', async () => {
	const fixture = await render()
	const rootCount = fixture.nativeElement.querySelectorAll('[so-menu-button]').length
	const withSlot = findIn(fixture, '[so-menu-button]:first-of-type', HTMLElement)
	const withoutSlot = findIn(fixture, '[so-menu-button]:nth-of-type(2)', HTMLElement)

	expect(rootCount).toBe(2)

	expect(withSlot.querySelectorAll('button')).toHaveLength(1)
	expect(withSlot.querySelector('.extra-trigger')).toBeNull()
	expect(withoutSlot.querySelectorAll('button')).toHaveLength(1)

	const arrow = findIn(fixture, '[so-menu-button] svg[so-icon]', SVGElement)

	expect(arrow.classList).toContain('so-icon--size-lg')

	fixture.componentInstance.size.set('sm')
	fixture.detectChanges()

	expect(arrow.classList).toContain('so-icon--size-sm')
	expect(arrow.classList).not.toContain('so-icon--size-lg')
})

it('opens by click and keyboard and returns focus on Escape', async () => {
	const fixture = await render()
	const root = findIn(fixture, '[so-menu-button]', HTMLElement)
	const trigger = findIn(fixture, '[so-menu-button] button', HTMLButtonElement)
	const panel = () => {
		const id = trigger.getAttribute('aria-controls')

		if (!id) throw new Error('The trigger must point to its menu panel')

		return find(document, `#${id}`, HTMLElement)
	}

	click(trigger)
	await nextFrame()
	fixture.detectChanges()

	expect(trigger.getAttribute('aria-expanded')).toBe('true')
	expect(trigger.getAttribute('aria-controls')).toBe(panel().id)
	expect(root.querySelectorAll('button')).toHaveLength(1)

	const row = panel().querySelector<HTMLElement>('[role="menuitem"]')
	if (!row) throw new Error('The menu item must render after opening')

	press(row, 'Escape')
	await nextFrame()
	fixture.detectChanges()

	expect(trigger.getAttribute('aria-expanded')).toBe('false')
	expect(document.activeElement).toBe(trigger)

	trigger.focus()
	press(trigger, 'ArrowDown')
	await nextFrame()
	fixture.detectChanges()

	expect(trigger.getAttribute('aria-expanded')).toBe('true')
	expect(document.activeElement).toBe(panel().querySelector('[role="menuitem"]'))
})
