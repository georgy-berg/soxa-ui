import { expect, it, onTestFinished } from 'vitest'
import { commands, userEvent } from 'vitest/browser'
import { h, nextTick, ref } from 'vue'
import { createEngineToasts, TSplitter } from '@soxa-ui/core'
import {
	Accordion,
	Alert,
	Button,
	Calendar,
	CheckBox,
	DateInput,
	DatePicker,
	FileUpload,
	Input,
	NumberInput,
	RadioGroup,
	Rating,
	Select,
	Slider,
	Splitter,
	Switch,
	Textarea,
	Toasts,
	ToggleButton,
	ToggleGroup,
} from '@soxa-ui/vue'
import { find, pixel, style } from './colors'
import { render } from './render'

import '@soxa-ui/theme-burg'

const variants = ['normal', 'negative', 'positive'] as const
const themes = ['burg', 'burg-dark']

function themeColor(root: HTMLElement, token: string): string {
	const probe = document.createElement('span')
	probe.style.color = 'var(--so-' + token + ')'
	root.append(probe)
	const color = style(probe).color
	probe.remove()
	return color
}

it.each(themes)(
	'waits for Splitter hover and highlights a drag immediately in %s',
	async (theme) => {
		const ctrl = new TSplitter({ panels: [{ id: 'files' }, { id: 'editor' }] })
		const scene = render({
			render: () =>
				h(Splitter, { ctrl, 'data-so-theme': theme, style: { width: '400px' } }, () => [
					h(Splitter.Panel, { panel: 'files' }, () => 'Files'),
					h(Splitter.Handle, { panel: 'files', aria_label: 'Files' }),
					h(Splitter.Panel, { panel: 'editor' }, () => 'Editor'),
				]),
		})
		const root = find('.so-splitter', scene)
		const panel = find('.so-splitter__panel', root)
		const handle = find('[role="separator"]', root)
		const grip = find('.so-splitter__grip', handle)
		const colors = () =>
			[
				style(handle, '::before').backgroundColor,
				style(grip, '::before').backgroundColor,
			].map((color) => pixel([color]))
		const themeColors = (divider: string, mark: string) =>
			[divider, mark].map((token) => pixel([themeColor(root, token)]))
		const idle = themeColors('neutral-300', 'neutral-400')
		const hover = themeColors('neutral-400', 'neutral-500')
		const active = themeColors('component-text', 'neutral-500')

		await userEvent.hover(panel)
		grip.style.color = 'red'
		expect(colors()).toEqual(idle)
		grip.style.removeProperty('color')
		await userEvent.hover(handle)
		expect(style(handle, '::before').transitionDelay).toBe('0.2s')

		await userEvent.hover(panel)
		root.style.setProperty('--so-splitter-hover-delay', '600ms')
		await userEvent.hover(handle)
		expect(colors()).toEqual(idle)
		await userEvent.hover(panel)
		expect(colors()).toEqual(idle)

		await userEvent.hover(handle)
		await expect.poll(colors).toEqual(hover)
		await userEvent.hover(panel)
		await userEvent.hover(handle)
		expect(style(handle).cursor).toBe('col-resize')
		const capturedCursor = new Promise((resolve) => {
			root.addEventListener(
				'gotpointercapture',
				(event) => resolve(style(event.target as HTMLElement).cursor),
				{ once: true },
			)
		})
		await commands.mouseDown()
		try {
			expect(handle.hasAttribute('data-dragging')).toBe(true)
			expect(colors()).toEqual(active)
		} finally {
			await commands.mouseUp()
		}
		await expect(capturedCursor).resolves.toBe('col-resize')
		expect(style(handle).cursor).toBe('col-resize')
	},
)

it.each(themes)('draws and rotates the Splitter grip views in %s', async (theme) => {
	const ctrl = new TSplitter({ view: 'ribs', panels: [{ id: 'files' }, { id: 'editor' }] })
	const scene = render({
		render: () =>
			h(Splitter, { ctrl, style: { width: '400px' }, 'data-so-theme': theme }, () => [
				h(Splitter.Panel, { panel: 'files' }, () => 'Files'),
				h(Splitter.Handle, { panel: 'files', aria_label: 'Files' }),
				h(Splitter.Panel, { panel: 'editor' }, () => 'Editor'),
			]),
	})
	const root = find('.so-splitter', scene)
	const grip = find('.so-splitter__grip', root)
	const shape = () => style(grip, '::before')

	expect(style(grip).backgroundColor).toBe('rgba(0, 0, 0, 0)')
	expect(style(grip).boxShadow).toBe('none')
	expect(shape().height).toBe('1px')
	expect(shape().boxShadow.match(/-?[24]px/g)).toEqual(['-4px', '-2px', '2px', '4px'])
	expect(style(grip).rotate).toBe('none')

	ctrl.orientation = 'vertical'
	await nextTick()
	expect(style(grip).rotate).toBe('90deg')

	ctrl.view = 'rails'
	await nextTick()
	expect(style(grip).backgroundColor).toBe('rgba(0, 0, 0, 0)')
	expect(style(grip).boxShadow).toBe('none')
	expect(shape().height).toBe('20px')
	expect(shape().borderInlineStartWidth).toBe('1px')
	expect(shape().borderInlineEndWidth).toBe('1px')
	expect(style(grip).rotate).toBe('90deg')

	const handle = find('[role="separator"]', root)
	for (const orientation of ['horizontal', 'vertical'] as const) {
		ctrl.orientation = orientation
		const dividerDimension = orientation === 'horizontal' ? 'width' : 'height'
		for (const width of [undefined, 1, 4, 12]) {
			ctrl.width = width
			ctrl.view = 'rails'
			await nextTick()
			const dividerWidth = parseFloat(style(handle, '::before')[dividerDimension])
			const railsWidth = parseFloat(shape().width)
			expect(
				(railsWidth - dividerWidth) / 2 - parseFloat(shape().borderInlineStartWidth),
			).toBe(1)

			ctrl.view = 'ribs'
			await nextTick()
			expect((parseFloat(shape().width) - dividerWidth) / 2).toBe(2)
		}
	}

	ctrl.view = 'line'
	await nextTick()
	expect(shape().width).toBe('12px')
	expect(shape().height).toBe('24px')
	expect(shape().boxShadow).toBe('none')
	expect(style(grip).rotate).toBe('90deg')
})

it.each(themes)('colors all Button views in %s', (theme) => {
	const scene = render({
		render: () =>
			h(
				'div',
				{ 'data-so-theme': theme },
				variants.map((variant) =>
					h('div', { 'data-case': variant }, [
						h(Button, { variant, view: 'filled', text: 'Filled' }),
						h(Button, { variant, view: 'outlined', text: 'Outlined' }),
						h(Button, { variant, view: 'plain', text: 'Plain' }),
					]),
				),
			),
	})
	const root = find('[data-so-theme]', scene)
	const tones = ['component-text', 'negative-700', 'positive-700'].map((token) =>
		themeColor(root, token),
	)
	for (const [index, variant] of variants.entries()) {
		const row = find('[data-case="' + variant + '"]', root)
		const filled = find('.so-button--view-filled', row)
		const outlined = find('.so-button--view-outlined', row)
		const plain = find('.so-button--view-plain', row)

		expect(style(filled, '::after').backgroundColor).toBe(tones[index])
		expect(style(outlined).color).toBe(tones[index])
		expect(style(outlined, '::after').borderTopColor).toBe(
			index === 0 ? themeColor(root, 'neutral-300') : tones[index],
		)
		expect(style(plain).color).toBe(tones[index])
	}
})

it.each(themes)('respects Accordion views and their focus in %s', async (theme) => {
	const views = [undefined, 'none', 'filled', 'outlined', 'plain'] as const
	const scene = render({
		render: () =>
			h(
				'div',
				{ 'data-so-theme': theme },
				views.map((view) =>
					h(Accordion, { view, 'data-case': view ?? 'default' }, () => [
						h(Accordion.Item, { value: 'first', text: 'First' }, () => 'Content'),
						h(Accordion.Item, { value: 'second', text: 'Second' }, () => 'More'),
					]),
				),
			),
	})
	for (const view of views) {
		const root = find('[data-case="' + (view ?? 'default') + '"]', scene)
		const item = find('.so-accordion-item', root)
		const isNoneView = view === undefined || view === 'none'

		expect(style(item).borderBlockEndWidth).toBe(isNoneView ? '1px' : '0px')
		if (!isNoneView) continue

		const header = find('.so-accordion-item__header', item)
		const fill = () => style(header, '::after').backgroundColor
		const transparent = 'rgba(0, 0, 0, 0)'
		expect(fill()).toBe(transparent)

		await userEvent.hover(header)
		expect(fill()).toBe(transparent)
		await commands.mouseDown()
		try {
			expect(fill()).toBe(transparent)
		} finally {
			await commands.mouseUp()
		}

		await expect.poll(() => header.getAttribute('aria-expanded')).toBe('true')
		expect(fill()).toBe(transparent)
		header.focus()
		await userEvent.keyboard('{Tab}')
		const next = find(
			'.so-accordion-item + .so-accordion-item .so-accordion-item__header',
			root,
		)
		expect(next.matches(':focus-visible')).toBe(true)
		expect(style(next).outlineStyle).toBe('solid')
		expect(style(next, '::after').borderTopColor).toBe(transparent)
	}
})

it.each(themes)('updates the painted field borders in %s', async (theme) => {
	const variant = ref<(typeof variants)[number]>('normal')
	const scene = render({
		render: () =>
			h('div', { 'data-so-theme': theme }, [
				h(Input, { variant: variant.value, class: 'test-input' }),
				h(NumberInput, { variant: variant.value }),
				h(Textarea, { variant: variant.value }),
				h(DateInput, { variant: variant.value, class: 'test-date-input' }),
				h(DatePicker, { variant: variant.value }),
				h(DatePicker, { variant: variant.value, mode: 'range' }),
				h(Select, { variant: variant.value }),
			]),
	})
	const root = find('[data-so-theme]', scene)
	const fields = [
		'.test-input',
		'.so-number-input',
		'.so-textarea',
		'.test-date-input',
		'.so-date-picker__field',
		'.so-date-picker--mode-range',
		'.so-select__field',
	].map((selector) => find(selector, root))
	const tones = ['neutral-300', 'negative-700', 'positive-700'].map((token) =>
		themeColor(root, token),
	)

	for (const [index, value] of variants.entries()) {
		variant.value = value
		await nextTick()
		for (const field of fields) {
			expect(style(field).borderTopColor, field.className).toBe(tones[index])
		}
	}

	find('.so-textarea textarea', root).focus()
	expect(style(fields[2]).borderTopColor).toBe(tones[2])
	expect(style(fields[2]).outlineWidth).toBe('3px')

	fields[2].dataset.invalid = 'true'
	expect(style(fields[2]).borderTopColor).toBe(tones[1])
})

it.each(themes)('paints button groups and input controls in %s', async (theme) => {
	const variant = ref<(typeof variants)[number]>('normal')
	const scene = render({
		render: () =>
			h('div', { 'data-so-theme': theme }, [
				h(ToggleButton, { variant: variant.value, text: 'List' }),
				h(ToggleGroup, { variant: variant.value }, () =>
					h(ToggleGroup.Item, { text: 'Grid' }),
				),
				h(CheckBox, { variant: variant.value, value: true }),
				h(Switch, { variant: variant.value, value: true }),
				h(RadioGroup, { variant: variant.value, value: 'pickup' }, () =>
					h(RadioGroup.Item, { value: 'pickup' }, () => 'Pickup'),
				),
				h(Slider, { variant: variant.value, value: 50 }),
				h(Rating, { variant: variant.value, value: 3 }),
				h(Calendar, {
					variant: variant.value,
					months: ['2026-05-01'],
					value: '2026-05-12',
				}),
				h(FileUpload, { variant: variant.value }),
			]),
	})
	const root = find('[data-so-theme]', scene)
	const parts = [
		['.so-toggle-button', 'backgroundColor', '::after'],
		['.so-toggle-group-item', 'backgroundColor', '::after'],
		['.so-check-box__container', 'backgroundColor'],
		['.so-switch__track', 'backgroundColor'],
		['.so-radio-group-item__indicator', 'backgroundColor'],
		['.so-slider__range', 'backgroundColor'],
		['.so-rating__star-fill', 'color'],
		['.so-calendar-item[data-selected="true"] .so-calendar-item__day', 'backgroundColor'],
		['.so-file-upload__dropzone', 'borderTopColor'],
	] as const

	for (const [value, token] of [
		['normal', 'component-text'],
		['negative', 'negative-700'],
		['positive', 'positive-700'],
	] as const) {
		variant.value = value
		await nextTick()
		for (const [selector, property, pseudo] of parts) {
			const element = find(selector, root)
			const color = themeColor(
				root,
				token === 'component-text' && selector === '.so-file-upload__dropzone'
					? 'neutral-300'
					: token,
			)
			expect(style(element, pseudo)[property], selector).toBe(color)
		}
	}
})

it.each(themes)('keeps the full Alert and Toasts palettes in %s', async (theme) => {
	document.documentElement.dataset.soTheme = theme
	onTestFinished(() => document.documentElement.removeAttribute('data-so-theme'))

	const messages = [
		['normal', undefined, 'neutral-500'],
		['accent', 'info', 'accent-700'],
		['positive', 'success', 'positive-700'],
		['caution', 'warning', 'caution-700'],
		['negative', 'error', 'negative-700'],
	] as const
	const engine = createEngineToasts()
	const scene = render({
		render: () =>
			h('div', { 'data-so-theme': theme }, [
				h(Toasts, { engine, duration: 0, max: messages.length }),
				...messages.map(([variant]) => h(Alert, { key: variant, variant })),
			]),
	})
	const root = find('[data-so-theme]', scene)
	await nextTick()
	for (const [variant, type] of messages) {
		engine.extensions.toasts.show({ type, text: variant, view: 'filled' })
	}
	await nextTick()

	for (const [variant, type, token] of messages) {
		const alert = find('.so-alert--variant-' + variant, root)
		const toast = find(
			type
				? '.so-toasts-item--type-' + type + ' .so-toasts-item__card'
				: '.so-toasts-item:not([class*="--type-"]) .so-toasts-item__card',
		)

		const tone = themeColor(root, token)
		expect(style(alert).borderInlineStartColor).toBe(tone)
		expect(style(toast).backgroundColor).toBe(tone)
	}
})

it.each(themes)('keeps shared semantic overrides independent in %s', (theme) => {
	const scene = render({
		render: () =>
			h('div', { 'data-so-theme': theme }, [
				h(Input, { value: 'Shared tokens' }),
				h(Button, { text: 'Negative', variant: 'negative', view: 'filled' }),
				h(Switch, { value: true }),
				h(Slider, { value: 50 }),
			]),
	})
	const root = find('[data-so-theme]', scene)
	root.style.setProperty('--so-component-surface', '#f0e2d5')
	root.style.setProperty('--so-component-knob', '#7d56ab')
	root.style.setProperty('--so-component-text', '#18325b')
	root.style.setProperty('--so-component-focus-ring', '#be3b61')
	root.style.setProperty('--so-negative-700', '#b12569')
	const field = find('.so-input', root)
	const button = find('.so-button--variant-negative', root)

	expect(style(field).backgroundColor).toBe(themeColor(root, 'component-surface'))
	expect(style(field).color).toBe(themeColor(root, 'component-text'))
	for (const selector of ['.so-switch__track--thumb', '.so-slider__thumb']) {
		expect(style(find(selector, root)).backgroundColor, selector).toBe(
			themeColor(root, 'component-knob'),
		)
	}
	expect(style(button, '::after').backgroundColor).toBe(themeColor(root, 'negative-700'))
	expect(style(button).color).toBe(themeColor(root, 'neutral-50'))
	find('input', field).focus()
	expect(style(field).outlineColor).toBe(themeColor(root, 'component-focus-ring'))
	expect(style(field).outlineWidth).toBe('3px')

	for (const token of [
		'component-surface',
		'component-knob',
		'component-text',
		'component-focus-ring',
		'negative-700',
	]) {
		root.style.removeProperty('--so-' + token)
	}
	root.dataset.soTheme = theme === 'burg' ? 'burg-dark' : 'burg'
	expect(style(field).backgroundColor).toBe(themeColor(root, 'component-surface'))
	expect(style(field).color).toBe(themeColor(root, 'component-text'))
	expect(style(field).outlineColor).toBe(themeColor(root, 'component-focus-ring'))
	expect(style(button, '::after').backgroundColor).toBe(themeColor(root, 'negative-700'))
})
