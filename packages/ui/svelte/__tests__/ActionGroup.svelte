<script lang="ts">
	import { ButtonGroup, MenuButton } from '../src'
</script>

<ButtonGroup size="lg">
	<ButtonGroup.Item text="Run" type="button" />
	<MenuButton aria_label="More" items={[{ text: 'Log', value: 'log' }]} />
</ButtonGroup>
