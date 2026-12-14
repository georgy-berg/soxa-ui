import { useCallback, useInsertionEffect, useRef, type RefCallback } from 'react'

/** Install the part's native listener at commit, before a click can reach the owner. */
export function useClickAction(action: (event: Event) => void): RefCallback<Element> {
	const current = useRef(action)

	useInsertionEffect(() => {
		current.current = action
	}, [action])

	return useCallback((node) => {
		if (!node) return

		const onClick = (event: Event) => current.current(event)

		node.addEventListener('click', onClick)

		return () => node.removeEventListener('click', onClick)
	}, [])
}
