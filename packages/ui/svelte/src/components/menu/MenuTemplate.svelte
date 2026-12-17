<script lang="ts">
	import { Dynamic, roleIcon, toRootProps } from '../../adapter'
	import type { IButton } from '@soxa-ui/core'
	import { Button } from '../button'
	import { Frame } from '../frame'
	import { Icon } from '../icon'
	import { drawItems } from './submenu/MenuSubmenuTemplate.svelte'

	import type { MenuProps } from './base.component'
	import type { TMenuBinding } from './setup.component'

	import type { TMenuButtonBinding } from '../menu-button/setup.component'

	let { binding, props, triggerButton }: {
		binding: TMenuBinding | TMenuButtonBinding
		props: MenuProps | Omit<MenuProps, 'ctrl'>
		triggerButton?: IButton
	} = $props()

	const ARROW = roleIcon('arrowDown')

	function triggerAria() {
		const aria = binding.state.triggerAria ?? {}

		return !binding.rootElement && aria['aria-controls']
			? { ...aria, 'aria-controls': null }
			: aria
	}
</script>

{#snippet triggerArrow()}
	<Icon embedded="menu-button.arrow" tag={ARROW} />
{/snippet}

<!-- Keep the trigger inside the root so a second click counts as an inside press. -->
<Dynamic
	rendered={binding.state.rendered}
	tag={binding.state.tag}
	attributes={toRootProps(binding.state, [binding.state.attrs, binding.state.dataset], binding.forwardProps)}
	attach={binding.attachElement}
>
	{#if triggerButton}<Button
		embedded="menu-button.trigger"
		tag="button"
		type="button"
		ctrl={triggerButton}
		trailing={triggerArrow}
		{...triggerAria()}
		{...binding.state.triggerDataset}
	/>{:else}{@render props.trigger?.({
		triggerAria: triggerAria(),
		triggerDataset: binding.state.triggerDataset ?? {},
	})}{/if}<Frame
		embedded="menu.frame"
		class={binding.state.panelClasses}
		tabindex={-1}
		visible={binding.state.visible && binding.state.open}
		strategy="fixed"
		anchor_anchor={binding.rootElement}
		anchor_point={binding.state.point}
		anchor_placement={binding.state.placement}
		anchor_offset={4}
		{...binding.state.aria}
		{...binding.state.dismiss_ownerAttribute}
	>
		<div class="so-menu__list">
			{#if binding.state.contentRendered}
				{#if props.children}
					{@render props.children()}
				{:else}
					{@render drawItems(binding.state, props)}
				{/if}
			{/if}
		</div>
	</Frame>
</Dynamic>
