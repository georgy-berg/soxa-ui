import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick, ref } from 'vue'
import { CodeBlock } from '@soxa-ui/vue'
import { find } from './colors'
import { render } from './render'
import orenStyles from '../src/themes/oren.css?inline'
import burgStyles from '../src/themes/burg.css?inline'

const stylesheet = document.createElement('style')

afterEach(() => {
	stylesheet.remove()
	document.documentElement.removeAttribute('data-so-theme')
})

function measureLine(scene: HTMLElement, number: number) {
	const line = find('.so-code-block__line:nth-child(' + number + ')', scene)
	const gutter = find('.so-code-block__gutter', line)
	const text = find('.so-code-block__text', line)
	const range = document.createRange()

	range.selectNodeContents(gutter)
	const digits = range.getBoundingClientRect()
	const start = text.getBoundingClientRect().left

	return { start, end: digits.right, left: digits.left, gap: start - digits.right }
}

describe.each([
	{ theme: 'oren', styles: orenStyles },
	{ theme: 'burg', styles: burgStyles },
])('CodeBlock line numbers in $theme', ({ theme, styles }) => {
	it.each(['ltr', 'rtl'])('aligns digits and resizes the gutter in a %s page', async (dir) => {
		document.documentElement.dataset.soTheme = theme
		stylesheet.textContent = styles
		document.head.append(stylesheet)

		const code = ref('')
		const scene = render({
			render: () =>
				h('div', { dir }, [h(CodeBlock, { code: code.value, lineNumbers: true })]),
		})

		const pre = find('pre', scene)
		expect(pre.dir).toBe('ltr')

		const starts: number[] = []
		for (const count of [2, 9, 10, 99, 100, 2]) {
			code.value = Array(count).fill('const a = 1').join('\n')
			await nextTick()

			const first = measureLine(scene, 1)
			const last = measureLine(scene, count)
			starts.push(first.start)

			// The widest number defines the left edge of the entire column.
			const inset = last.left - pre.getBoundingClientRect().left
			expect(last.gap).toBeCloseTo(inset, 0)
			expect(last.gap).toBeGreaterThanOrEqual(parseFloat(getComputedStyle(pre).fontSize))
			expect(last.start).toBeCloseTo(first.start, 0)
			expect(last.end).toBeCloseTo(first.end, 0)
		}

		const [two, nine, ten, ninetyNine, hundred, back] = starts
		expect(nine).toBeCloseTo(two, 0)
		expect(ten).toBeGreaterThan(nine)
		expect(ninetyNine).toBeCloseTo(ten, 0)
		expect(hundred).toBeGreaterThan(ninetyNine)
		expect(back).toBeCloseTo(two, 0)
	})
})
