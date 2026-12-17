import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect } from 'vitest'
import Button from '../src/components/button/Button.vue'
import GroupItem from '../src/components/button-group/item/Item.vue'
import Menu from '../src/components/menu/Menu.vue'
import MenuButton from '../src/components/menu-button/MenuButton.vue'

/** Inspect the source of the render function actually used by each component. */
export function templateSource(root: string, file: string): string {
	function shared(owner: object, component: object, source: string) {
		const render = Reflect.get(owner, 'render')
		expect(render).toBeTypeOf('function')
		expect(Reflect.get(component, 'render')).toBe(render)

		return readFileSync(join(root, source), 'utf8')
	}

	if (file === 'button-group/item/Item.vue') return shared(Button, GroupItem, 'button/Button.vue')
	if (file === 'menu-button/MenuButton.vue') return shared(Menu, MenuButton, 'menu/Menu.vue')

	return readFileSync(join(root, file), 'utf8')
}
