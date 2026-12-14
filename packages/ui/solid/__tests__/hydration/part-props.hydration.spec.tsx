/** An initially missing attribute set can appear after server markup has already been claimed. */

import { describe, it, expect } from 'vitest'
import { PartProbe } from './pages'
import { expectServedNodes, hydrateServed, markupOf, serve } from './serve'

describe('набор части · гидратация', () => {
	it('набор, которого у сервера не было, после гидратации — в узле', () => {
		const container = serve(markupOf('part-probe'))
		const served = [...container.querySelectorAll('span')]

		expect(served.map((node) => node.hasAttribute('data-probe'))).toEqual([false])

		hydrateServed(container, () => <PartProbe />)

		const nodes = [...container.querySelectorAll('span')]

		expectServedNodes(nodes, served)
		expect(nodes.map((node) => node.getAttribute('data-probe'))).toEqual(['entered'])
	})
})
