import { describe, it, expect } from 'vitest'
import { ESLint } from 'eslint'
import { resolve } from 'node:path'

const eslint = new ESLint({ cwd: resolve(__dirname, '../../..') })

const RULE = 'no-restricted-imports'
const COMPONENT_TSX = 'packages/ui/solid/src/components/__fixture__/Fixture.tsx'
const COMPONENT_TS = 'packages/ui/solid/src/components/__fixture__/setup.component.ts'
const ADAPTER = 'packages/ui/solid/src/adapter/runtime/__fixture__.tsx'

async function ruleIds(code: string, filePath = COMPONENT_TSX): Promise<string[]> {
	const [result] = await eslint.lintText(code, { filePath })
	const ids = result.messages.map((message) => message.ruleId ?? 'fatal')

	expect(ids).not.toContain('fatal')

	return ids
}

describe('Solid component imports', () => {
	it.each(['createSignal', 'createMemo', 'createEffect', 'onMount', 'onCleanup', 'createRoot'])(
		'keeps %s in the adapter',
		async (name) => {
			const code = 'import { ' + name + " } from 'solid-js'\nexport const x = " + name
			expect(await ruleIds(code)).toContain(RULE)
			expect(await ruleIds(code, COMPONENT_TS)).toContain(RULE)
			expect(await ruleIds(code, ADAPTER)).not.toContain(RULE)
		},
	)

	it('allows native control flow and type imports', async () => {
		const code =
			"import { Show, For, Index, type JSX } from 'solid-js'\nexport const x = [Show, For, Index]"
		expect(await ruleIds(code)).not.toContain(RULE)
	})

	it('rejects namespace imports', async () => {
		expect(
			await ruleIds("import * as Solid from 'solid-js'\nexport const x = Solid.createSignal"),
		).toContain(RULE)
	})
})
