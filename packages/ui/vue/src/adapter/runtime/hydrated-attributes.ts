import { getCurrentInstance, onMounted, type VNode } from 'vue'

const isHydrationAttribute = (name: string): boolean =>
	name.startsWith('aria-') || name.startsWith('data-')

/** Reconcile attributes Vue leaves untouched while hydrating an existing root. */
export function useHydratedAttributes(): void {
	const instance = getCurrentInstance()

	// A hydrated component already has its server node during setup. Keep
	// ordinary client mounts and server renders out of this extra pass.
	if (!instance?.vnode.el) return

	onMounted(() => {
		let root: VNode = instance.subTree

		while (root.component) root = root.component.subTree

		if (typeof root.type !== 'string' || !(root.el instanceof Element)) return

		const element = root.el
		const props = root.props ?? {}
		const scopeAttributes = new Set<string>()
		let owner: ReturnType<typeof getCurrentInstance> = instance

		// Vue applies every ancestor scope and slot scope to a shared root element.
		while (owner) {
			if (owner.vnode.scopeId) scopeAttributes.add(owner.vnode.scopeId)

			// Vue keeps slotted scope IDs on the vnode without exposing them in its public type.
			const slotScopeIds: unknown = Reflect.get(owner.vnode, 'slotScopeIds')

			if (Array.isArray(slotScopeIds)) {
				for (const scopeId of slotScopeIds) {
					if (typeof scopeId === 'string') scopeAttributes.add(scopeId)
				}
			}

			owner = owner.parent
		}

		// Read the rendered vnode, including fallthrough attributes and consumer
		// overrides. The model alone does not describe the final DOM attributes.
		for (const name of element.getAttributeNames()) {
			if (isHydrationAttribute(name) && !scopeAttributes.has(name) && props[name] == null) {
				element.removeAttribute(name)
			}
		}

		for (const name of Object.keys(props)) {
			if (!isHydrationAttribute(name) || props[name] == null) continue

			const value = String(props[name])

			if (element.getAttribute(name) !== value) element.setAttribute(name, value)
		}
	})
}
