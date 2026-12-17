<script lang="ts">
	import { Dynamic, toRootProps } from '../../adapter'
	import type { IButton } from '@soxa-ui/core'
	import { Button } from '../button'
	import { Frame } from '../frame'
	import { drawItems } from './submenu/MenuSubmenuTemplate.svelte'

	import type { MenuProps } from './base.component'
	import type { TMenuBinding } from './setup.component'

	import type { TMenuButtonBinding } from '../menu-button/setup.component'

	let { binding, props, triggerButton }: {
		binding: TMenuBinding | TMenuButtonBinding
		props: MenuProps | Omit<MenuProps, 'ctrl'>
		triggerButton?: IButton
	} = $props()

	function triggerAria() {
		const aria = binding.state.triggerAria ?? {}

		return !binding.rootElement && aria['aria-controls']
			? { ...aria, 'aria-controls': null }
			: aria
	}
</script>

<!--
	The trigger stays inside the root: clicking it while open is a click inside the owner, so the
	panel does not flicker. Openness uses the panel's `visible`, not `rendered`: closing must not
	clear the collection. The `menu` role belongs to the panel, not the list, because the role and
	focus must share one node. Parts are adjacent: Svelte whitespace would become text in the
	root and list.
-->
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
		<!-- Items from the panel's first opening on (`contentRendered`) -->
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
