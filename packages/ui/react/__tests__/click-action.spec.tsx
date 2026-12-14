import { expect, it, vi } from 'vitest'
import { useClickAction } from '../src/authoring'
import { mount } from './mount'

it('releases the previous click target when a composed ref forwards a node or null', () => {
	const action = vi.fn()

	function Part({ id }: { id: string }) {
		const bind = useClickAction(action)

		return (
			<button
				key={id}
				ref={(node) => {
					bind(node)
				}}
			/>
		)
	}

	const { root, render } = mount(<Part id="a" />)
	const first = root()

	first.click()
	expect(action).toHaveBeenCalledTimes(1)

	render(<Part id="b" />)
	first.click()
	expect(action).toHaveBeenCalledTimes(1)

	root().click()
	expect(action).toHaveBeenCalledTimes(2)
})
