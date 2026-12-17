<script lang="ts">
	import { RUN_ACTIONS } from '@soxa-ui/playground-shared'
	import { Button, ButtonGroup, MenuButton } from '@soxa-ui/svelte'
	import type { TPreviewProps } from './previews'

	const bind: TPreviewProps = $props()
</script>

<ButtonGroup {...bind}>
	<Button type="button" text="Запустить" />
	<Button type="button" text="↻" aria_label="Перезапустить" view="outlined" />
	<MenuButton
		aria_label="Варианты запуска"
		items={RUN_ACTIONS}
		placement="bottom-end"
		view="outlined"
	/>
</ButtonGroup>
