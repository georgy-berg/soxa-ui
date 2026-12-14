import { useCallback, useInsertionEffect, useRef } from 'react'

/** Install the part's native listener at commit, before a click can reach the owner. */
export function useClickAction(action: (event: Event) => void): (node: Element | null) => void {
	const current = useRef(action)
	const target = useRef<Element | null>(null)
	const onClick = useCallback((event: Event) => current.current(event), [])

	useInsertionEffect(() => {
		current.current = action
	}, [action])

	// Composed refs can forward a replacement node or null directly.
	return useCallback(
		(node: Element | null) => {
			if (target.current === node) return

			target.current?.removeEventListener('click', onClick)
			target.current = node
			node?.addEventListener('click', onClick)
		},
		[onClick],
	)
}
