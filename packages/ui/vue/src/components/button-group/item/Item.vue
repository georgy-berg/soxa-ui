<script lang="ts">
import ButtonTemplate from '../../button/Button.vue'
import SetupButtonGroupItem from './setup.component'

export default {
	...SetupButtonGroupItem,
	render: ButtonTemplate.render,
	...('ssrRender' in ButtonTemplate ? { ssrRender: ButtonTemplate.ssrRender } : {}),
}
</script>
