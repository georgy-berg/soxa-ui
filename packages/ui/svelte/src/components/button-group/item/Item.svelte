<script lang="ts">
	import ButtonGroupItemTemplate from '../../button/ButtonTemplate.svelte'
	import { setupButtonGroupItem } from './setup.component'
	import type { ButtonGroupItemProps } from './base.component'

	let { ref = $bindable(), ...props }: ButtonGroupItemProps = $props()
	const mountId = $props.id()
	const binding = setupButtonGroupItem(() => props, mountId, (node) => (ref = node))
</script>

<ButtonGroupItemTemplate {binding} {props} />
