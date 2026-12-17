import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { catalog, frameworks, renderComponent } from '../templates.mjs'

const cli = fileURLToPath(new URL('../cli.mjs', import.meta.url))
const config = { componentsDir: 'src\\shared/ui', componentPrefix: 'App', importPrefix: 'Base' }

async function fixture(t, ...frameworks) {
	const cwd = await mkdtemp(join(tmpdir(), 'soxa-cli-test-'))
	t.after(() => rm(cwd, { force: true, recursive: true }))
	const manifest = {
		dependencies: Object.fromEntries(frameworks.map((name) => [`@soxa-ui/${name}`, '*'])),
	}
	await writeFile(join(cwd, 'package.json'), JSON.stringify(manifest))
	return {
		cwd,
		run: (...args) => spawnSync(process.execPath, [cli, ...args], { cwd, encoding: 'utf8' }),
		configure: (value) => writeFile(join(cwd, 'soxa.json'), JSON.stringify(value)),
	}
}

for (const [framework, filename, identifier] of [
	['vue', 'AppButton.vue', '<component :is="BaseButton"'],
	['react', 'AppButton.tsx', 'function AppButtonTemplate'],
	['solid', 'AppButton.tsx', 'function AppButtonTemplate'],
	['svelte', 'AppButton.svelte', '<BaseButton'],
	['angular', 'app-button.component.ts', '<button so-button type="button">'],
	['webc', 'app-button.ts', 'function createAppButton'],
]) {
	test(`generates a configured ${framework} button`, async (t) => {
		const { cwd, run, configure } = await fixture(t, framework)
		await configure(config)

		const result = run('add', 'button')
		assert.equal(result.status, 0, result.stderr)
		const source = await readFile(join(cwd, 'src/shared/ui', filename), 'utf8')
		assert.ok(source.includes(identifier))
		assert.match(source, / as BaseButton/)
		assert.ok(source.includes(`@soxa-ui/${framework}`))
		assert.doesNotMatch(source, /\{(?:name|file|selector|import)\}/)
		assert.doesNotMatch(source, /\b(?:variant|view)\s*[:=]\s*['"]/)
		if (framework === 'angular') assert.match(source, /BaseButton as AppButtonComponent/)
	})
}

test('installs a configured Vue checkbox with a label and v-model', async (t) => {
	const { cwd, run, configure } = await fixture(t, 'vue')
	await configure(config)
	const result = run('add', 'checkbox')
	assert.equal(result.status, 0, result.stderr)
	const source = await readFile(join(cwd, 'src/shared/ui/AppCheckbox.vue'), 'utf8')
	assert.match(source, /CheckBox as BaseCheckbox, Label as BaseLabel/)
	assert.match(source, /defineModel<boolean>/)
	assert.match(source, /<BaseLabel :text="label">/)
	assert.match(run('add', 'check-box').stderr, /AppCheckbox\.vue already exists/)
})

for (const framework of frameworks) {
	test(`renders every ${framework} template under a unique filename`, async () => {
		const targets = new Set()
		for (const [id, { frameworks: adapters }] of Object.entries(catalog)) {
			if (!Object.hasOwn(adapters, framework)) continue
			const { filename, contents } = await renderComponent(id, framework, config)
			assert.ok(contents.includes(`@soxa-ui/${framework}`), id)
			assert.ok(contents.includes(adapters[framework].exportName), id)
			assert.doesNotMatch(contents, /\{(?:name|file|selector|import|label)\}/, id)
			assert.equal(targets.has(filename.toLowerCase()), false, filename)
			targets.add(filename.toLowerCase())
		}
		assert.ok(
			[...targets].some(
				(target) => target.startsWith('app-tabs.') || target.startsWith('apptabs.'),
			),
		)
	})
}

test('lists all catalog IDs or those of one adapter without requiring a project', async (t) => {
	const { cwd, run } = await fixture(t)
	await rm(join(cwd, 'package.json'))
	assert.deepEqual(run('list').stdout.trim().split(/\r?\n/), Object.keys(catalog))
	const vue = run('list', '--framework', 'vue')
	assert.equal(vue.status, 0)
	assert.ok(vue.stdout.split(/\r?\n/).includes('tabs-item'))
	assert.equal(vue.stdout.split(/\r?\n/).includes('item-row'), false)
	assert.match(run('list', '--framework', 'unknown').stderr, /Unsupported framework/)
})

test('creates a local export of a compound component', async (t) => {
	const { cwd, run, configure } = await fixture(t, 'vue')
	await configure(config)
	const result = run('add', 'tabs')
	assert.equal(result.status, 0, result.stderr)
	const source = await readFile(join(cwd, 'src/shared/ui/AppTabs.vue'), 'utf8')
	assert.match(source, /import \{ Tabs as BaseTabs \} from '@soxa-ui\/vue'/)
	assert.match(source, /export \{ BaseTabs as AppTabs \}/)
	assert.match(source, /<component :is="BaseTabs"/)
})

test('Angular keeps the native component available and names its separately installed parts', async (t) => {
	const { cwd, run } = await fixture(t, 'angular')
	const result = run('add', 'tabs')
	assert.equal(result.status, 0, result.stderr)
	assert.match(result.stdout, /Angular imports: tabs-content, tabs-item/)
	const source = await readFile(join(cwd, 'src/app/components/ui/tabs.component.ts'), 'utf8')
	assert.match(source, /SoxaTabs as TabsComponent/)
	assert.match(source, /<div so-tabs><ng-content \/><\/div>/)
})

test('accepts a trailing directory separator and checks the installed adapter before writing', async (t) => {
	const { cwd, run, configure } = await fixture(t, 'vue')
	await configure({ componentsDir: 'src/ui/' })
	const installed = join(cwd, 'node_modules/@soxa-ui/vue')
	await mkdir(installed, { recursive: true })
	const manifest = join(installed, 'package.json')
	const install = (version) =>
		writeFile(
			manifest,
			JSON.stringify({
				name: '@soxa-ui/vue',
				version,
				exports: './index.js',
			}),
		)
	await writeFile(join(installed, 'index.js'), '')
	await install('1.2.0')
	const rejected = run('add', 'pin-input')
	assert.equal(rejected.status, 1)
	assert.match(rejected.stderr, /requires \^1\.3\.0/)
	assert.equal(existsSync(join(cwd, 'src')), false)
	await install('1.3.0')
	const added = run('add', 'pin-input')
	assert.equal(added.status, 0, added.stderr)
	assert.ok(existsSync(join(cwd, 'src/ui/PinInput.vue')))

	for (const [component, filename] of [
		['button-group', 'ButtonGroup.vue'],
		['button-group-item', 'ButtonGroupItem.vue'],
		['menu-button', 'MenuButton.vue'],
	]) {
		await install('1.4.0')
		const older = run('add', component)
		assert.equal(older.status, 1)
		assert.match(older.stderr, /requires \^1\.4\.1/)
		assert.equal(existsSync(join(cwd, 'src/ui', filename)), false)

		await install('1.4.1')
		const supported = run('add', component)
		assert.equal(supported.status, 0, supported.stderr)
		assert.ok(existsSync(join(cwd, 'src/ui', filename)))
	}
})

test('uses the Web Components entry that exports the requested part', async (t) => {
	const { cwd, run, configure } = await fixture(t, 'webc')
	await configure(config)
	const result = run('add', 'tabs-item')
	assert.equal(result.status, 0, result.stderr)
	const source = await readFile(join(cwd, 'src/shared/ui/app-tabs-item.ts'), 'utf8')
	assert.match(
		source,
		/import \{ TTabsItemElement as BaseTabsItem, type TTabsItemElementProps \} from '@soxa-ui\/webc\/tabs'/,
	)
	assert.match(source, /configure\?: \(element: TTabsItemElementProps\) => void/)
	assert.match(source, /export \{ BaseTabsItem as AppTabsItemElement \}/)
})

test('preserves the default Angular path and uses the configured default Vue alias', async (t) => {
	const angular = await fixture(t, 'angular')
	const result = angular.run('add', 'button')
	assert.equal(result.status, 0, result.stderr)
	assert.ok(existsSync(join(angular.cwd, 'src/app/components/ui/button.component.ts')))
	const vue = await fixture(t, 'vue')
	assert.equal(vue.run('add', 'button').status, 0)
	assert.match(
		await readFile(join(vue.cwd, 'src/components/ui/Button.vue'), 'utf8'),
		/SoxaButton/,
	)
})

test('keeps edits on repeated add', async (t) => {
	const { cwd, run } = await fixture(t, 'vue')
	assert.equal(run('add', 'button').status, 0)
	const file = join(cwd, 'src/components/ui/Button.vue')
	await writeFile(file, '<template>My edit</template>')
	const repeated = run('add', 'button')
	assert.equal(repeated.status, 1)
	assert.match(repeated.stderr, /Your file was kept/)
	assert.equal(await readFile(file, 'utf8'), '<template>My edit</template>')
})

test('requires a choice for multiple adapters and checks template availability', async (t) => {
	const { cwd, run } = await fixture(t, 'vue', 'react')
	assert.match(run('add', 'button').stderr, /multiple Soxa adapters/)
	assert.match(run('add', 'button', '--framework', 'solid').stderr, /Declare @soxa-ui\/solid/)
	assert.match(run('add', 'item-row', '--framework', 'react').stderr, /available for angular/)
	assert.equal(existsSync(join(cwd, 'src')), false)
	assert.equal(run('add', 'checkbox', '--framework', 'vue').status, 0)
})

test('reports malformed configs and refuses an unsafe or misspelled setting', async (t) => {
	const { cwd, run, configure } = await fixture(t, 'vue')
	for (const [value, message] of [
		[{ componentsDir: '../outside' }, /componentsDir/],
		[{ componentsDir: 'C:\\outside' }, /componentsDir/],
		[{ componentsDir: '/outside' }, /componentsDir/],
		[{ componentPrefix: '<App>' }, /componentPrefix/],
		[{ importPrefix: '' }, /importPrefix/],
		[{ componentPrefix: 'Soxa' }, /must be different/],
		[{ componentPrefx: 'App' }, /Unknown option/],
	]) {
		await configure(value)
		const result = run('add', 'button')
		assert.equal(result.status, 1)
		assert.match(result.stderr, message)
	}
	await writeFile(join(cwd, 'soxa.json'), '{')
	assert.match(run('add', 'button').stderr, /invalid JSON/)
	assert.equal(existsSync(join(cwd, 'src')), false)
})

test('does not follow a linked component directory', async (t) => {
	const { cwd, run, configure } = await fixture(t, 'vue')
	const outside = await fixture(t)
	await symlink(outside.cwd, join(cwd, 'components'), 'junction')
	await configure({ componentsDir: 'components/nested' })
	const result = run('add', 'button')
	assert.equal(result.status, 1)
	assert.match(result.stderr, /must be a real directory/)
	assert.equal(existsSync(join(outside.cwd, 'nested')), false)
})

test('standalone action components are not Angular parts of Button or Menu', async (t) => {
	const { run } = await fixture(t, 'angular')
	const button = run('add', 'button')
	const menu = run('add', 'menu')
	assert.equal(button.status, 0, button.stderr)
	assert.equal(menu.status, 0, menu.stderr)
	assert.doesNotMatch(button.stdout, /button-group/)
	const group = run('add', 'button-group')
	assert.equal(group.status, 0, group.stderr)
	assert.match(group.stdout, /button-group-item/)
	assert.doesNotMatch(menu.stdout, /menu-button/)
	assert.match(menu.stdout, /menu-item/)
})
