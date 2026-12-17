<script lang="ts">
	import { RUN_ACTIONS, type PRIMARY_RUN } from '@soxa-ui/playground-shared'
	import { ButtonGroup, MenuButton } from '@soxa-ui/svelte'
	import type { TPreviewProps } from './previews'

	const { run, ...bind }: TPreviewProps & { run?: typeof PRIMARY_RUN } = $props()
</script>

<ButtonGroup {...bind}>
	<ButtonGroup.Item type="button" text="Запустить" {...run} />
	<ButtonGroup.Item type="button" text="↻" aria_label="Перезапустить" />
	<MenuButton aria_label="Варианты запуска" items={RUN_ACTIONS} placement="bottom-end" />
</ButtonGroup>
