import { it, expect, afterEach } from 'vitest'
import { commands, userEvent } from 'vitest/browser'
import { h, defineComponent, ref } from 'vue'
import { Button, ButtonGroup, MenuButton, ToggleButton, ToggleGroup } from '@soxa-ui/vue'
import { find } from './colors'
import { render, cleanup } from './render'
import { settled } from './transitions'

afterEach(cleanup)

export function buttonGroupChecks(theme: string) {
	const face = (button: HTMLElement) =>
		getComputedStyle(button, theme === 'burg' ? '::after' : null)

	for (const scheme of [theme, theme + '-dark']) {
		it.each([undefined, 'filled', 'outlined', 'plain', 'none'] as const)(
			scheme + ' matches Button backgrounds in a mixed group with view %s',
			async (view) => {
				document.documentElement.dataset.soTheme = scheme
				const node = render({
					render: () => [
						h('span', 'Outside'),
						h(Button, { view, text: 'Reference' }),
						h(ButtonGroup, { view }, () => [
							h(ButtonGroup.Item, { text: 'Action' }),
							h(ToggleButton, { view, text: 'Toggle' }),
							h(ToggleGroup, { view, items: [{ text: 'Option' }] }),
						]),
					],
				})
				const outside = find('span', node)
				await userEvent.hover(outside)
				for (const selector of ['.so-button-group', '.so-toggle-group']) {
					expect(getComputedStyle(find(selector, node)).backgroundColor).toBe(
						'rgba(0, 0, 0, 0)',
					)
				}

				const buttons = [...node.querySelectorAll('button')]
				expect(buttons).toHaveLength(4)
				const [reference, , toggle, segment] = buttons
				await Promise.all(buttons.map(settled))
				const idle = face(reference).backgroundColor
				for (const button of buttons) expect(face(button).backgroundColor).toBe(idle)

				await userEvent.hover(reference)
				await settled(reference)
				const hover = face(reference).backgroundColor
				await commands.mouseDown()
				let active: string
				try {
					await settled(reference)
					active = face(reference).backgroundColor
				} finally {
					await commands.mouseUp()
				}
				for (const button of buttons.slice(1)) {
					await userEvent.hover(button)
					await settled(button)
					expect(face(button).backgroundColor).toBe(hover)
				}
				await userEvent.click(toggle)
				await userEvent.click(segment)
				await userEvent.hover(outside)
				for (const button of [toggle, segment]) {
					expect(button.dataset.selected).toBe('true')
					await settled(button)
					expect(face(button).backgroundColor).toBe(active)
				}
			},
		)
	}

	for (const orientation of ['horizontal', 'vertical'] as const) {
		it.each(['plain', 'outlined'] as const)(
			theme + ' joins ' + orientation + ' %s toggles into one outlined group in RTL',
			async (view) => {
				document.documentElement.dataset.soTheme = theme
				const layout = { orientation, direction: 'rtl' } as const
				const node = render({
					render: () =>
						h(ButtonGroup, { ...layout, view: 'outlined' }, () => [
							h(ToggleButton, { text: 'Auto', view: 'outlined' }),
							h(ToggleGroup, {
								...layout,
								view,
								items: [{ text: 'Dev' }, { text: 'Prod' }],
							}),
							h(MenuButton, { aria_label: 'More' }),
						]),
				})
				const group = find('.so-toggle-group', node)
				const [before, dev, prod, menu] = node.querySelectorAll('button')
				const horizontal = orientation === 'horizontal'
				const frame = getComputedStyle(group)
				expect(frame.borderWidth).toBe('0px')
				expect(frame.padding).toBe('0px')
				expect(frame.gap).toBe('0px')
				expect(frame.borderRadius).toBe('0px')
				for (const button of [dev, prod]) {
					expect(button.classList.contains('so-button--view-' + view)).toBe(true)
					expect(button.offsetHeight).toBe(before.offsetHeight)
					expect(face(button).borderRadius).toBe('0px')
					expect(face(button).borderTopColor).toBe(face(before).borderTopColor)
					expect(face(button).borderWidth).toBe(face(before).borderWidth)
				}
				for (const [left, right] of [
					[before, dev],
					[dev, prod],
					[prod, menu],
				]) {
					const a = left.getBoundingClientRect()
					const b = right.getBoundingClientRect()
					expect(horizontal ? a.left : a.bottom).toBeCloseTo(horizontal ? b.right : b.top)
				}

				// ToggleGroup attaches its keyboard listener on the first frame after mount.
				await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))

				before.focus()
				await userEvent.tab()
				expect(document.activeElement).toBe(dev)
				await userEvent.keyboard(horizontal ? '{ArrowLeft}' : '{ArrowDown}')
				await expect.poll(() => document.activeElement).toBe(prod)
				expect(prod.matches(':focus-visible')).toBe(true)
				expect(parseFloat(getComputedStyle(prod).outlineOffset)).toBeLessThan(0)
				await userEvent.keyboard(' ')
				expect(prod.getAttribute('aria-pressed')).toBe('true')
				expect(dev.getAttribute('aria-pressed')).toBe('false')
				await userEvent.tab()
				expect(document.activeElement).toBe(menu)
			},
		)
	}

	it(theme + ' keeps only the outer corners when toggles flank a menu', () => {
		document.documentElement.dataset.soTheme = theme
		const toggles = () =>
			h(ToggleGroup, { view: 'plain', items: [{ text: 'A' }, { text: 'B' }] })
		const node = render({
			render: () =>
				h(ButtonGroup, { view: 'outlined' }, () => [
					toggles(),
					h(MenuButton, { aria_label: 'More' }),
					toggles(),
				]),
		})
		const [first, second, menu, third, last] = node.querySelectorAll('button')
		expect(parseFloat(face(first).borderStartStartRadius)).toBeGreaterThan(0)
		expect(face(first).borderStartEndRadius).toBe('0px')
		expect(face(last).borderStartStartRadius).toBe('0px')
		expect(face(last).borderStartEndRadius).toBe(face(first).borderStartStartRadius)
		for (const button of [second, menu, third]) expect(face(button).borderRadius).toBe('0px')
		for (const button of [first, second, third, last]) {
			expect(face(button).borderTopColor).toBe(face(menu).borderTopColor)
			expect(face(button).borderInlineStartWidth).toBe('1px')
			expect(face(button).borderInlineEndWidth).toBe(button === last ? '1px' : '0px')
		}
	})

	it(theme + ' keeps the shared outline steady on hover and keyboard focus', async () => {
		document.documentElement.dataset.soTheme = theme
		const node = render(
			defineComponent({
				render: () =>
					h(ButtonGroup, { view: 'outlined' }, () => [
						h(ButtonGroup.Item, { text: 'Run' }),
						h(ButtonGroup.Item, { text: 'Retry' }),
						h(MenuButton, { aria_label: 'More' }),
					]),
			}),
		)
		const [first, retry, menu] = node.querySelectorAll('button')

		await userEvent.hover(first)
		await settled(retry)
		const border = face(retry).borderColor
		const fill = face(retry).backgroundColor

		await userEvent.hover(retry)
		await settled(retry)
		expect(face(retry).backgroundColor).not.toBe(fill)
		expect(face(retry).borderColor).toBe(border)

		retry.focus()
		await userEvent.keyboard('{Tab}')
		await settled(menu)
		expect(document.activeElement).toBe(menu)
		expect(getComputedStyle(menu).outlineStyle).not.toBe('none')
		expect(face(menu).borderColor).toBe(border)
	})

	it.each(['horizontal', 'vertical'] as const)(
		theme + ' draws one border at each %s join, including menu triggers',
		(orientation) => {
			document.documentElement.dataset.soTheme = theme
			const node = render(
				defineComponent({
					render: () =>
						h(ButtonGroup, { orientation, direction: 'rtl', view: 'outlined' }, () => [
							h(ButtonGroup.Item, { text: 'Run' }),
							h(ButtonGroup.Item, { text: 'Retry' }),
							h(MenuButton, { aria_label: 'More' }),
							h(ButtonGroup.Item, { text: 'Cancel' }),
						]),
				}),
			)

			const buttons = node.querySelectorAll('button')
			expect(buttons).toHaveLength(4)
			buttons.forEach((button, index) => {
				expect(button.classList.contains('so-button--view-outlined')).toBe(true)
				expect(getComputedStyle(button, '::before').content).toBe('none')

				const face = getComputedStyle(button, theme === 'burg' ? '::after' : null)
				const horizontal = orientation === 'horizontal'
				expect(horizontal ? face.borderInlineStartWidth : face.borderBlockStartWidth).toBe(
					'1px',
				)
				expect(horizontal ? face.borderInlineEndWidth : face.borderBlockEndWidth).toBe(
					index === buttons.length - 1 ? '1px' : '0px',
				)
			})
		},
	)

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
