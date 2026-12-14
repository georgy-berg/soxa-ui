// A component wrapper importing React is itself a client module.
import { memo } from 'react'
import type { FunctionComponent } from 'react'

export function bounded(component: FunctionComponent) {
	return memo(component)
}
