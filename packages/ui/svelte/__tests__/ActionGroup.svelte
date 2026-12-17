<script lang="ts">
	import { Button, ButtonGroup, MenuButton } from '../src'
</script>

<ButtonGroup size="lg">
	<Button text="Run" type="button" />
	<MenuButton aria_label="More" items={[{ text: 'Log', value: 'log' }]} />
</ButtonGroup>
