<script lang="ts">
import MenuTemplate from '../menu/Menu.vue'
import SetupMenuButton from './setup.component'

export default {
	...SetupMenuButton,
	components: MenuTemplate.components,
	render: MenuTemplate.render,
	...('ssrRender' in MenuTemplate ? { ssrRender: MenuTemplate.ssrRender } : {}),
}
</script>
