<script lang="ts">
import SetupButtonGroup from './setup.component'
export default { ...SetupButtonGroup }
</script>

<template>
	<component
		ref="rootElement"
		:is="tag"
		v-if="rendered"
		v-show="visible"
		:class="classes"
		v-bind="{ ...attrs, ...aria, ...dataset }"
	>
		<slot />
	</component>
</template>
