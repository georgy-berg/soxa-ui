import { expect, it } from 'vitest'
import { h } from 'vue'
import { useIcons } from '@soxa-ui/setup'
import * as lucide from '@soxa-ui/icons-lucide'
import { ListBox } from '@soxa-ui/vue'
import { find } from './colors'
import { classicScrollbars } from './engine'
import { render } from './render'

import '@soxa-ui/theme-burg'

useIcons(lucide)

const items = Array.from({ length: 14 }, (_, value) => ({ value, text: `Item ${value + 1}` }))

it.each(['burg', 'burg-dark'])(
	'scrolls only when ListBox height is limited at 150% zoom in %s',
	(theme) => {
		const scene = render({
			render: () =>
				h('div', { 'data-so-theme': theme, style: { width: '272px', zoom: 1.5 } }, [
					h(ListBox, {
						items,
						value: 0,
						mode: 'single',
						view: 'plain',
						size: 'sm',
						indicator: 'end',
						style: { width: '100%', '--so-list-box-padding': '0px', border: 0 },
					}),
				]),
		})
		const box = find('.so-list-box', scene)
		const list = find('.so-list-box__list', box)

		// Chromium can reserve scrollbar space even when scroll and client sizes round to the same value.
		expect(list.clientWidth).toBe(list.offsetWidth)
		expect(list.clientHeight).toBe(list.offsetHeight)

		box.style.maxHeight = '160px'
		list.scrollTop = list.scrollHeight

		expect(list.scrollTop).toBeGreaterThan(0)
		expect(list.clientHeight).toBe(list.offsetHeight)
		if (classicScrollbars) expect(list.clientWidth).toBeLessThan(list.offsetWidth)
	},
)
