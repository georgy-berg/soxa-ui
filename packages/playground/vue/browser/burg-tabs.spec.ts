import { afterEach, expect, it } from 'vitest'
import { commands, page, userEvent } from 'vitest/browser'
import { h } from 'vue'
import { Tabs, TabsItem } from '@soxa-ui/vue'
import { find, style, systemColor } from './colors'
import { forcedColors, reducedMotion } from './media'
import { pseudoBox } from './pseudo-box'
import { pseudoTransitionRuns, transitionEvents } from './transitions'
import { render } from './render'

import '@soxa-ui/theme-burg'

const labels = ['Account', 'Password and security', 'Settings']

const views = ['line', 'contained', 'outline'] as const

const mountTabs = (
	view: (typeof views)[number],
	{ theme = 'burg', width = 480 }: { theme?: string | null; width?: number } = {},
) =>
	render({
		render: () =>
			h('div', { 'data-so-theme': theme, style: { width: width + 'px' } }, [
				h(Tabs, { view }, () =>
					labels.map((text, index) =>
						h(TabsItem, { key: text, value: text, text, active: index === 0 }),
					),
				),
			]),
	})

afterEach(async () => {
	if (matchMedia('(forced-colors: active)').matches) await forcedColors('none')
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) await reducedMotion('no-preference')
})

it.each(views)('keeps the selected %s tab transparent while pressed', async (view) => {
	const scene = mountTabs(view)
	const selected = find('[role="tab"][aria-selected="true"]', scene)
	const background = style(selected, '::after').backgroundColor

	await userEvent.hover(selected)
	await commands.mouseDown()

	try {
		expect(selected.matches(':active')).toBe(true)
		expect(style(selected, '::after').backgroundColor).toBe(background)
	} finally {
		await commands.mouseUp()
	}
})

const expectMarkerOn = async (bar: HTMLElement, item: Element) => {
	await expect
		.poll(() => {
			const marker = pseudoBox(bar, '::before')
			const tab = item.getBoundingClientRect()
			return (
				Math.abs(marker.left - bar.scrollLeft - tab.left) < 1 &&
				Math.abs(marker.width - tab.width) < 1
			)
		})
		.toBe(true)
}

const mountStretchTabs = (width: number) =>
	render({
		render: () =>
			h('div', { 'data-so-theme': 'burg', style: { width: width + 'px' } }, [
				h(Tabs, { view: 'line', size: 'sm', alignment: 'stretch' }, () => [
					h(TabsItem, { value: 'properties', text: 'Свойства', active: true }),
					h(TabsItem, { value: 'scenarios', text: 'Сценарии' }),
				]),
			]),
	})

it.each([257, 256.75])(
	'keeps the underline inside a %spx bar with stretched tabs',
	async (width) => {
		const scene = mountStretchTabs(width)
		const bar = find('.so-tabs__bar', scene)
		const [first, second] = scene.querySelectorAll('.so-tabs-item')

		await expectMarkerOn(bar, first)
		await page.getByRole('tab', { name: 'Сценарии' }).click()
		await expect.poll(() => bar.style.getPropertyValue('--so-tabs-active-moving')).toBe('')

		await expectMarkerOn(bar, second)
		expect(bar.scrollWidth).toBe(bar.clientWidth)
		expect(bar.offsetHeight).toBe(bar.clientHeight)
	},
)

it('keeps the button face inside a stretched tab at fractional zoom', async () => {
	const root = document.documentElement
	const zoom = root.style.zoom
	root.style.zoom = '1.5'

	try {
		const scene = mountStretchTabs(420)
		const bar = find('.so-tabs__bar', scene)

		await expect.poll(() => parseFloat(style(bar, '::before').width)).toBeGreaterThan(0)

		// Subpixel overflow can reserve a scrollbar even when both widths round to 420.
		expect(bar.scrollWidth).toBe(bar.clientWidth)
		expect(bar.offsetHeight).toBe(bar.clientHeight)
	} finally {
		root.style.zoom = zoom
	}
})

it('keeps the underline on the last tab when the list really overflows', async () => {
	const scene = mountStretchTabs(100)
	const bar = find('.so-tabs__bar', scene)
	const [first, second] = scene.querySelectorAll('.so-tabs-item')

	await expectMarkerOn(bar, first)
	expect(bar.scrollWidth).toBeGreaterThan(bar.clientWidth)

	bar.scrollLeft = bar.scrollWidth
	await page.getByRole('tab', { name: 'Сценарии' }).click()
	await expectMarkerOn(bar, second)
	expect(bar.scrollLeft).toBeGreaterThan(0)
})

it('slides the underline when a line tab is clicked', async () => {
	const scene = mountTabs('line')
	const bar = find('.so-tabs__bar', scene)
	const [first, second] = scene.querySelectorAll('.so-tabs-item')

	await expectMarkerOn(bar, first)
	expect(style(bar).borderBlockEndWidth).toBe('0px')
	expect(style(bar, '::before').blockSize).toBe('2px')
	expect(style(first, '::after').content).toBe('none')

	const runs = pseudoTransitionRuns(bar, '::before')
	await page.getByRole('tab', { name: labels[1] }).click()
	await transitionEvents()

	expect(runs).toEqual(expect.arrayContaining(['transform', 'width']))
	await expectMarkerOn(bar, second)
})

it.each([
	{ view: 'line', mode: 'system' },
	{ view: 'line', mode: 'full' },
	{ view: 'contained', mode: 'system' },
	{ view: 'contained', mode: 'full' },
] as const)(
	'moves the $view marker with $mode motion on the document theme',
	async ({ view, mode }) => {
		const documentRoot = document.documentElement
		documentRoot.dataset.soTheme = 'burg'
		documentRoot.dataset.soMotion = mode

		try {
			// Full motion also overrides the system preference when the theme is on html.
			await reducedMotion(mode === 'full' ? 'reduce' : 'no-preference')
			const scene = mountTabs(view, { theme: null })
			const bar = find('.so-tabs__bar', scene)
			const [first, second] = scene.querySelectorAll('.so-tabs-item')

			await expectMarkerOn(bar, first)
			const runs = pseudoTransitionRuns(bar, '::before')
			await page.getByRole('tab', { name: labels[1] }).click()
			await transitionEvents()

			expect(runs).toEqual(expect.arrayContaining(['transform', 'width']))
			await expectMarkerOn(bar, second)
		} finally {
			delete documentRoot.dataset.soTheme
			delete documentRoot.dataset.soMotion
		}
	},
)

it.each(['burg', 'burg-dark'])(
	'fits the contained track and slides the card on keyboard selection in %s',
	async (theme) => {
		const scene = mountTabs('contained', { theme })
		const root = find('.so-tabs', scene)
		const bar = find('.so-tabs__bar', scene)
		const [first, second] = scene.querySelectorAll('.so-tabs-item')

		await expectMarkerOn(bar, first)
		expect(bar.clientWidth).toBeLessThan(root.clientWidth)
		expect(style(bar, '::before').backgroundColor).not.toBe(style(bar).backgroundColor)
		expect(style(bar, '::before').boxShadow).not.toBe('none')
		expect(style(first).boxShadow).toBe('none')

		const runs = pseudoTransitionRuns(bar, '::before')
		await page.getByRole('tab', { name: labels[0] }).click()
		await userEvent.keyboard('{ArrowRight}')
		const password = page.getByRole('tab', { name: labels[1] })
		await expect.element(password).toHaveFocus()
		await expect.element(password).toHaveAttribute('aria-selected', 'true')
		await transitionEvents()

		expect(runs).toEqual(expect.arrayContaining(['transform', 'width']))
		await expectMarkerOn(bar, second)
	},
)

it.each(['line', 'contained'] as const)(
	'places the %s marker immediately with reduced motion',
	async (view) => {
		await reducedMotion('reduce')
		const scene = mountTabs(view)
		const bar = find('.so-tabs__bar', scene)
		const [first, second] = scene.querySelectorAll('.so-tabs-item')

		await expectMarkerOn(bar, first)
		const runs = pseudoTransitionRuns(bar, '::before')
		await page.getByRole('tab', { name: labels[1] }).click()
		await expectMarkerOn(bar, second)
		await transitionEvents()

		expect(runs).toEqual([])
	},
)

it('keeps an overflowing contained track scrollable', async () => {
	const scene = mountTabs('contained', { width: 120 })
	const bar = find('.so-tabs__bar', scene)

	expect(bar.clientWidth).toBe(120)
	expect(bar.scrollWidth).toBeGreaterThan(bar.clientWidth)
	await page.getByRole('tab', { name: 'Account' }).click()
	await userEvent.keyboard('{End}')
	await expect.element(page.getByRole('tab', { name: 'Settings' })).toHaveFocus()
	await expect.poll(() => bar.scrollLeft).toBeGreaterThan(0)
})

it('outlines the selected contained tab in forced colors', async () => {
	await forcedColors('active')
	const scene = mountTabs('contained')
	const bar = find('.so-tabs__bar', scene)
	await expectMarkerOn(bar, find('.so-tabs-item[data-selected="true"]', scene))
	expect(style(bar, '::before').outlineStyle).toBe('solid')
	expect(style(bar, '::before').outlineColor).toBe(systemColor('Highlight'))
})
