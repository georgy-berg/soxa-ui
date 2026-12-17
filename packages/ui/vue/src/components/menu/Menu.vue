<script lang="ts">
import { Button } from '../button'
import { Frame } from '../frame'
import { Icon } from '../icon'
import { MenuGroup } from './group'
import { MenuItem } from './item'
import { MenuSeparator } from './separator'
import { MenuSubmenu } from './submenu'
import SetupMenu from './setup.component'

export default {
	...SetupMenu,
	components: { Button, Frame, Icon, MenuGroup, MenuItem, MenuSeparator, MenuSubmenu },
}
</script>

<template>
	<component
		ref="rootElement"
		:is="tag"
		v-if="rendered"
		v-show="visible"
		:class="classes"
		v-bind="{ ...attrs, ...dataset }"
	>
		<Button
			embedded="menu-button.trigger"
			tag="button"
			v-if="triggerButton"
			type="button"
			:ctrl="triggerButton"
			v-bind="{ ...triggerAria, ...triggerDataset }"
		>
			<template #trailing>
				<Icon embedded="menu-button.arrow" :tag="arrowIconTag" />
			</template>
		</Button>
		<slot v-else name="trigger" :triggerAria="triggerAria" :triggerDataset="triggerDataset" />

		<!-- The panel owns focus and the menu role. The list inside it scrolls. -->
		<Frame
			embedded="menu.frame"
			:class="panelClasses"
			tabindex="-1"
			:visible="visible && open"
			strategy="fixed"
			:anchor_anchor="rootElement"
			:anchor_point="point"
			:anchor_placement="placement"
			:anchor_offset="4"
			v-bind="{ ...aria, ...dismiss_ownerAttribute }"
		>
			<!-- Mount items once, on first open, to preserve their state across closes. -->
			<div class="so-menu__list">
				<slot v-if="contentRendered">
					<template v-for="(section, index) in sections" :key="section.key">
						<MenuSeparator v-if="groupSeparators && index > 0" />
						<MenuGroup v-if="section.group" :label="section.group.label">
							<template v-for="item in section.items" :key="item.uid">
								<template
									v-if="
										!(
											$slots.item ||
											$slots['item-leading'] ||
											$slots['item-trailing'] ||
											$slots['item-header'] ||
											$slots['item-arrow-icon'] ||
											$slots['item-content']
										)
									"
								>
									<MenuSubmenu
										v-if="submenus.has(item)"
										v-bind="submenus.get(item)"
									/>
									<MenuItem v-else :ctrl="item" />
								</template>
								<MenuSubmenu
									v-else-if="submenus.has(item)"
									v-bind="submenus.get(item)"
								>
									<template #leading>
										<slot name="item-leading" :item="item" />
									</template>
									<template #header="{ text, open }">
										<slot
											name="item-header"
											:item="item"
											:text="text"
											:open="open"
										/>
									</template>
									<template #arrow-icon>
										<slot name="item-arrow-icon" :item="item" />
									</template>
									<template #default>
										<slot name="item-content" :item="item" />
									</template>
									<template #item="{ item: child, text }">
										<slot name="item" :item="child" :text="text" />
									</template>
									<template #item-leading="{ item: child }">
										<slot name="item-leading" :item="child" />
									</template>
									<template #item-trailing="{ item: child }">
										<slot name="item-trailing" :item="child" />
									</template>
									<template #item-header="{ item: child, text, open }">
										<slot
											name="item-header"
											:item="child"
											:text="text"
											:open="open"
										/>
									</template>
									<template #item-arrow-icon="{ item: child }">
										<slot name="item-arrow-icon" :item="child" />
									</template>
									<template #item-content="{ item: child }">
										<slot name="item-content" :item="child" />
									</template>
								</MenuSubmenu>
								<MenuItem v-else :ctrl="item">
									<template #leading>
										<slot name="item-leading" :item="item" />
									</template>
									<template #default="{ text }">
										<slot name="item" :item="item" :text="text" />
									</template>
									<template #trailing>
										<slot name="item-trailing" :item="item" />
									</template>
								</MenuItem>
							</template>
						</MenuGroup>
						<template v-else>
							<template v-for="item in section.items" :key="item.uid">
								<template
									v-if="
										!(
											$slots.item ||
											$slots['item-leading'] ||
											$slots['item-trailing'] ||
											$slots['item-header'] ||
											$slots['item-arrow-icon'] ||
											$slots['item-content']
										)
									"
								>
									<MenuSubmenu
										v-if="submenus.has(item)"
										v-bind="submenus.get(item)"
									/>
									<MenuItem v-else :ctrl="item" />
								</template>
								<MenuSubmenu
									v-else-if="submenus.has(item)"
									v-bind="submenus.get(item)"
								>
									<template #leading>
										<slot name="item-leading" :item="item" />
									</template>
									<template #header="{ text, open }">
										<slot
											name="item-header"
											:item="item"
											:text="text"
											:open="open"
										/>
									</template>
									<template #arrow-icon>
										<slot name="item-arrow-icon" :item="item" />
									</template>
									<template #default>
										<slot name="item-content" :item="item" />
									</template>
									<template #item="{ item: child, text }">
										<slot name="item" :item="child" :text="text" />
									</template>
									<template #item-leading="{ item: child }">
										<slot name="item-leading" :item="child" />
									</template>
									<template #item-trailing="{ item: child }">
										<slot name="item-trailing" :item="child" />
									</template>
									<template #item-header="{ item: child, text, open }">
										<slot
											name="item-header"
											:item="child"
											:text="text"
											:open="open"
										/>
									</template>
									<template #item-arrow-icon="{ item: child }">
										<slot name="item-arrow-icon" :item="child" />
									</template>
									<template #item-content="{ item: child }">
										<slot name="item-content" :item="child" />
									</template>
								</MenuSubmenu>
								<MenuItem v-else :ctrl="item">
									<template #leading>
										<slot name="item-leading" :item="item" />
									</template>
									<template #default="{ text }">
										<slot name="item" :item="item" :text="text" />
									</template>
									<template #trailing>
										<slot name="item-trailing" :item="item" />
									</template>
								</MenuItem>
							</template>
						</template>
					</template>
				</slot>
			</div>
		</Frame>
	</component>
</template>
