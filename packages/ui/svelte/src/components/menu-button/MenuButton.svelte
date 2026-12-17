<script lang="ts">
	import MenuButtonTemplate from '../menu/MenuTemplate.svelte'
	import { setupMenuButton } from './setup.component'
	import type { MenuButtonProps } from './base.component'

	let { ref = $bindable(), ...props }: MenuButtonProps = $props()
	const mountId = $props.id()
	const binding = setupMenuButton(() => props, mountId, (node) => (ref = node))
</script>

<MenuButtonTemplate triggerButton={binding.ctrl.triggerButton} {binding} {props} />
