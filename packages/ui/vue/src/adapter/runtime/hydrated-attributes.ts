import { getCurrentInstance, onMounted, type ComponentInternalInstance, type VNode } from 'vue'

const isHydrationAttribute = (name: string): boolean =>
	name.startsWith('aria-') || name.startsWith('data-')

function hasScope(node: VNode, name: string): boolean {
	if (node.scopeId === name) return true

	// Vue stores :slotted() markers separately from the component's own scope.
	return (
		name.endsWith('-s') &&
		'slotScopeIds' in node &&
		Array.isArray(node.slotScopeIds) &&
		node.slotScopeIds.includes(name)
	)
}

/** A scope can reach this element only through components that share its root. */
function isRootScope(owner: ComponentInternalInstance, name: string): boolean {
	if (!name.startsWith('data-v-')) return false

	const root = owner.subTree

	if (hasScope(root, name)) return true

	let current: ComponentInternalInstance | null = owner

	while (current && current.vnode.el === root.el) {
		if (hasScope(current.vnode, name)) return true

		current = current.parent
	}

	return false
}

/** Reconcile attributes Vue leaves untouched while hydrating an existing root. */
export function useHydratedAttributes(): void {
	const instance = getCurrentInstance()

	// A hydrated component already has its server node during setup. Keep
	// ordinary client mounts and server renders out of this extra pass.
	if (!instance?.vnode.el) return

	onMounted(() => {
		// A component tag such as an Icon glyph can supply its own scope and props.
		let owner = instance

		while (owner.subTree.component) owner = owner.subTree.component

		const root = owner.subTree

		if (typeof root.type !== 'string' || !(root.el instanceof Element)) return

		const element = root.el
		const props = root.props ?? {}

		// Check scopes only for attributes that would otherwise be removed.
		for (const name of element.getAttributeNames()) {
			if (!isHydrationAttribute(name) || props[name] != null) continue

			if (!isRootScope(owner, name)) element.removeAttribute(name)
		}

		for (const name of Object.keys(props)) {
			if (!isHydrationAttribute(name) || props[name] == null) continue

			const value = String(props[name])

			if (element.getAttribute(name) !== value) element.setAttribute(name, value)
		}
	})
}
