<script lang="ts">
	import ButtonGroupTemplate from './ButtonGroupTemplate.svelte'
	import { setupButtonGroup } from './setup.component'
	import type { ButtonGroupProps } from './base.component'

	let { ref = $bindable(), ...props }: ButtonGroupProps = $props()
	const mountId = $props.id()

	const binding = setupButtonGroup(() => props, mountId, (node) => (ref = node))
</script>

<ButtonGroupTemplate {binding} {props} />
