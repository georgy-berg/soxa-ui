<script lang="ts">
	import { PRIMARY_RUN } from '@soxa-ui/playground-shared'
	import ButtonGroupPreview from './ButtonGroupPreview.svelte'
	import type { TPreviewProps } from './previews'

	const bind: TPreviewProps = $props()
</script>

<ButtonGroupPreview {...bind} run={PRIMARY_RUN} />
