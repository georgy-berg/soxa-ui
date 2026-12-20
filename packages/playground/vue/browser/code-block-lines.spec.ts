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

	return { start, end: digits.right, gap: start - digits.right }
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

		expect(find('pre', scene).dir).toBe('ltr')

		const starts: number[] = []
		for (const count of [9, 10, 99, 100, 9]) {
			code.value = Array(count).fill('const a = 1').join('\n')
			await nextTick()

			const first = measureLine(scene, 1)
			const last = measureLine(scene, count)
			starts.push(first.start)

			expect(last.gap).toBeGreaterThan(0)
			expect(last.start).toBeCloseTo(first.start, 0)
			expect(last.end).toBeCloseTo(first.end, 0)
		}

		const [nine, ten, ninetyNine, hundred, back] = starts
		expect(ten).toBeGreaterThan(nine)
		expect(ninetyNine).toBeCloseTo(ten, 0)
		expect(hundred).toBeGreaterThan(ninetyNine)
		expect(back).toBeCloseTo(nine, 0)
	})
})
