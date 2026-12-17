<script lang="ts">
	import { RUN_ACTIONS, RUN_TARGETS } from '@soxa-ui/playground-shared'
	import { ButtonGroup, MenuButton, ToggleButton, ToggleGroup } from '@soxa-ui/svelte'
	import type { TPreviewProps } from './previews'

	const bind: TPreviewProps = $props()
</script>

<ButtonGroup {...bind}>
	<ButtonGroup.Item type="button" text="Запустить" />
	<ToggleButton text="Авто" view="outlined" />
	<ToggleGroup aria_label="Среда запуска" view="filled" items={RUN_TARGETS} />
	<MenuButton aria_label="Варианты запуска" items={RUN_ACTIONS} placement="bottom-end" />
</ButtonGroup>
