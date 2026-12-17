import { it, expect, afterEach } from 'vitest'
import { userEvent } from 'vitest/browser'
import { h, defineComponent, ref } from 'vue'
import { ButtonGroup, MenuButton } from '@soxa-ui/vue'
import { render, cleanup } from './render'

afterEach(cleanup)

export function buttonGroupChecks(theme: string) {
	it(theme + ' keeps the menu arrow outside the clipped caption', () => {
		document.documentElement.dataset.soTheme = theme
		const node = render(
			defineComponent({
				render: () => h(MenuButton, { text: 'More actions' }),
			}),
		)
		const trigger = node.querySelector('button')
		const caption = trigger?.querySelector('.so-button__text')
		const arrow = trigger?.querySelector('.so-button__text + svg.so-icon')

		if (!trigger || !caption || !arrow) throw new Error('Missing menu caption or trailing icon')

		expect(getComputedStyle(caption, '::after').content).toBe('none')
		expect(arrow.getAttribute('aria-hidden')).toBe('true')
		const width = arrow.getBoundingClientRect().width
		expect(width).toBeGreaterThan(0)

		trigger.style.width = '5em'
		expect(caption.scrollWidth).toBeGreaterThan(caption.clientWidth)
		expect(arrow.getBoundingClientRect().width).toBe(width)
	})

	it.each(['horizontal', 'vertical'] as const)(
		theme + ' positions %s dividers in RTL',
		(orientation) => {
			document.documentElement.dataset.soTheme = theme
			const node = render(
				defineComponent({
					render: () =>
						h(ButtonGroup, { orientation, direction: 'rtl' }, () => [
							h(ButtonGroup.Item, { text: 'Run' }),
							h(ButtonGroup.Item, { text: 'Retry' }),
							h(MenuButton, { aria_label: 'More' }),
							h(ButtonGroup.Item, { text: 'Cancel', view: 'outlined' }),
						]),
				}),
			)
			const [first, action, menu, outlined] = node.querySelectorAll('button')
			expect(getComputedStyle(first, '::before').content).toBe('none')
			expect(getComputedStyle(outlined, '::before').content).toBe('none')

			for (const button of [action, menu]) {
				const divider = getComputedStyle(button, '::before')
				expect(divider.content).not.toBe('none')
				expect(divider.pointerEvents).toBe('none')
				expect(divider.position).toBe('absolute')
				if (orientation === 'horizontal') {
					expect(divider.right).toBe('0px')
					expect(divider.width).toBe('1px')
				} else {
					expect(divider.top).toBe('0px')
					expect(divider.height).toBe('1px')
				}
			}
		},
	)

	it(theme + ' joins three actions and keeps tab order and menu focus independent', async () => {
		document.documentElement.dataset.soTheme = theme
		const calls: string[] = []
		const disabled = ref(false)
		const vertical = ref(false)
		const node = render(
			defineComponent({
				render: () =>
					h(
						'form',
						{
							style: 'padding:60px',
							onSubmit: (event: Event) => {
								event.preventDefault()
								calls.push('submit')
							},
						},
						[
							h(
								ButtonGroup,
								{
									disabled: disabled.value,
									aria_label: 'Build',
									orientation: vertical.value ? 'vertical' : 'horizontal',
								},
								() => [
									h(ButtonGroup.Item, {
										text: 'Run',
										type: 'button',
										onClick: () => calls.push('run'),
									}),
									h(ButtonGroup.Item, {
										text: 'Retry',
										type: 'button',
										view: 'outlined',
										onClick: () => calls.push('retry'),
									}),
									h(MenuButton, {
										aria_label: 'More',
										view: 'outlined',
										items: [{ value: 'log', text: 'Log' }],
										placement: 'bottom-end',
										onChoose: () => calls.push('log'),
									}),
								],
							),
						],
					),
			}),
		)
		const [run, retry, more] = node.querySelectorAll('button')
		await expect.poll(() => more.getBoundingClientRect().height).toBeGreaterThan(0)
		const arrow = more.querySelector('.so-icon')?.getBoundingClientRect()
		if (!arrow) throw new Error('Missing menu arrow')
		const button = more.getBoundingClientRect()
		expect(arrow.left - button.left).toBeCloseTo(button.right - arrow.right, 1)

		expect(run.getBoundingClientRect().right).toBeCloseTo(retry.getBoundingClientRect().left)
		expect(retry.getBoundingClientRect().right).toBeCloseTo(more.getBoundingClientRect().left)
		expect(getComputedStyle(run).borderTopRightRadius).toBe('0px')
		expect(getComputedStyle(more).borderTopLeftRadius).toBe('0px')
		expect(parseFloat(getComputedStyle(more).borderTopRightRadius)).toBeGreaterThan(0)

		await userEvent.click(run)
		run.focus()
		await userEvent.keyboard('{Tab}')
		expect(document.activeElement).toBe(retry)
		await userEvent.keyboard('{Enter}{Tab}')
		expect(document.activeElement).toBe(more)
		await userEvent.keyboard('{ArrowDown}')
		await expect.poll(() => document.activeElement?.getAttribute('role')).toBe('menuitem')
		await userEvent.keyboard('{Escape}')
		await expect.poll(() => document.activeElement).toBe(more)
		await userEvent.keyboard('{ArrowDown}')
		await expect.poll(() => document.activeElement?.getAttribute('role')).toBe('menuitem')
		await userEvent.keyboard('{Enter}')
		await expect.poll(() => calls).toEqual(['run', 'retry', 'log'])
		await expect.poll(() => document.activeElement).toBe(more)
		vertical.value = true
		await expect
			.poll(
				() =>
					getComputedStyle(node.querySelector<HTMLElement>('[role=group]') ?? run)
						.flexDirection,
			)
			.toBe('column')
		expect(run.getBoundingClientRect().bottom).toBeCloseTo(retry.getBoundingClientRect().top)
		expect(retry.getBoundingClientRect().bottom).toBeCloseTo(more.getBoundingClientRect().top)
		expect(getComputedStyle(run).borderBottomLeftRadius).toBe('0px')
		expect(getComputedStyle(more).borderTopRightRadius).toBe('0px')
		disabled.value = true
		await expect.poll(() => node.querySelectorAll('button:disabled').length).toBe(3)
	})
}
