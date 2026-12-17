<script lang="ts">
	import { Dynamic, toRootProps } from '../../adapter'
	import type { ButtonGroupProps } from './base.component'
	import type { TButtonGroupBinding } from './setup.component'

	let { binding, props }: { binding: TButtonGroupBinding; props: ButtonGroupProps } = $props()
</script>

<Dynamic
	rendered={binding.state.rendered}
	tag={binding.state.tag}
	attributes={toRootProps(binding.state, [binding.state.attrs, binding.state.aria, binding.state.dataset], binding.forwardProps)}
	attach={binding.attachElement}
>
	{@render props.children?.()}
</Dynamic>
