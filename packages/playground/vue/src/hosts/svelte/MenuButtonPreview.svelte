<script lang="ts">
	import { RUN_ACTIONS } from '@soxa-ui/playground-shared'
	import { MenuButton } from '@soxa-ui/svelte'
	import type { TPreviewProps } from './previews'

	const bind: TPreviewProps = $props()
</script>

<MenuButton items={RUN_ACTIONS} {...bind} />
