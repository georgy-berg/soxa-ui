import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { copyFile, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { catalogAdapterVersion } from '../../packages/cli/compatibility.mjs'
import { catalog, renderComponent } from '../../packages/cli/templates.mjs'

const root = fileURLToPath(new URL('../..', import.meta.url))
const fixtures = join(root, 'tools/install-smoke/projects')
const entries = {
	vue: 'main.ts',
	react: 'main.tsx',
	solid: 'index.tsx',
	svelte: 'main.ts',
	angular: 'main.ts',
	webc: 'main.ts',
	next: 'page.tsx',
}
const themes = {
	oren: '0.8.3',
	burg: '0.5.2',
}
const apps = {
	vue: `
		import { createApp, h } from 'vue'
		import AppButton from './AppButton.vue'
		createApp({ render: () => h(AppButton, { text: 'Save' }, {
			leading: () => h('span', 'Leading'),
			trailing: () => h('span', 'Trailing'),
		}) }).mount('#app')
	`,
	react: `
		import { createRoot } from 'react-dom/client'
		import { AppButtonTemplate } from './AppButton'
		createRoot(document.getElementById('root')!).render(<AppButtonTemplate text="Save" />)
	`,
	solid: `
		import { render } from 'solid-js/web'
		import { AppButtonTemplate } from './AppButton'
		render(() => <AppButtonTemplate text="Save" />, document.getElementById('root')!)
	`,
	svelte: `
		import { mount } from 'svelte'
		import AppButton from './AppButton.svelte'
		mount(AppButton, { target: document.getElementById('app')!, props: { text: 'Save' } })
	`,
	angular: `
		import { Component } from '@angular/core'
		import { bootstrapApplication } from '@angular/platform-browser'
		import { AppButtonComponent, AppButtonTemplateComponent } from './app-button.component'
		@Component({
			selector: 'app-root',
			imports: [AppButtonComponent, AppButtonTemplateComponent],
			template: \`
				<button so-button text="Save" [disabled]="false">
					<span slot="leading">Leading</span>
					<span slot="trailing">Trailing</span>
				</button>
				<app-button-template>Continue</app-button-template>
			\`,
		})
		class App {}
		void bootstrapApplication(App)
	`,
	webc: `
		import { createAppButton } from './app-button'
		document.body.append(createAppButton((element) => { element.text = 'Save' }))
	`,
	next: `
		import { AppButtonTemplate } from './AppButton'
		export default function Page() {
			return <AppButtonTemplate text="Save" />
		}
	`,
}
const npmCli = process.env.npm_execpath
if (!npmCli) throw new Error('Run this check through npm run check:cli-consumers.')

const local = process.argv.includes('--local')
const frameworks = process.argv.slice(2).filter((arg) => arg !== '--local')
if (!frameworks.length) frameworks.push(...Object.keys(entries))
for (const framework of frameworks) {
	if (!Object.hasOwn(entries, framework)) throw new Error(`Unknown consumer: ${framework}`)
}

const workspace = await mkdtemp(join(tmpdir(), 'soxa-cli-consumers-'))
const cli = join(root, 'packages/cli/cli.mjs')
const readManifest = (directory) =>
	JSON.parse(readFileSync(join(root, directory, 'package.json'), 'utf8'))
let localPackages = {}
const dependency = (name, published) => (local ? localPackages[name] : published)

/** Pack the complete library closure so no dependency silently comes from npm. */
async function packLocal() {
	const packs = join(workspace, 'packs')
	await mkdir(packs)
	const directories = [
		'packages/core',
		'packages/plugins',
		'packages/setup',
		...[...new Set(frameworks.map((name) => (name === 'next' ? 'react' : name)))].map(
			(name) => 'packages/ui/' + name,
		),
		...['base', 'oren', 'burg'].map((name) => 'packages/themes/' + name),
		...['material', 'lucide'].map((name) => 'packages/icons/' + name),
	]
	const packed = JSON.parse(
		execFileSync(
			process.execPath,
			[
				npmCli,
				'pack',
				...directories.map((dir) => '--workspace=' + dir),
				'--pack-destination',
				packs,
				'--json',
			],
			{ cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 },
		),
	)
	const names = new Set(packed.map((item) => item.name))
	for (const item of packed) {
		const directory = directories.find((dir) => readManifest(dir).name === item.name)
		if (!directory) throw new Error('Unknown packed workspace: ' + item.name)
		const manifest = readManifest(directory)
		for (const name of Object.keys({
			...manifest.dependencies,
			...manifest.peerDependencies,
		})) {
			if (name.startsWith('@soxa-ui/') && !names.has(name))
				throw new Error(item.name + ': missing local dependency ' + name)
		}
		for (const entry of [manifest.main, manifest.types].filter(Boolean)) {
			if (!item.files.some((file) => file.path === entry.replace(/^\.\//, '')))
				throw new Error(
					item.name + ': missing build entry ' + entry + '; run npm run build first',
				)
		}
	}
	return Object.fromEntries(
		packed.map((item) => [
			item.name,
			'file:' + join(packs, item.filename).replaceAll('\\', '/'),
		]),
	)
}

const sourceFolder = (project) => (project === 'next' ? 'app' : 'src')
const npm = (cwd, ...args) =>
	execFileSync(process.execPath, [npmCli, ...args], {
		cwd,
		stdio: 'inherit',
		env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' },
	})

async function prepare(project) {
	const from = join(fixtures, project)
	const cwd = join(workspace, project)
	const src = join(cwd, sourceFolder(project))
	const framework = project === 'next' ? 'react' : project
	await mkdir(src, { recursive: true })
	for (const file of await readdir(from, { withFileTypes: true })) {
		if (file.isFile() && file.name !== 'package.json') {
			await copyFile(join(from, file.name), join(cwd, file.name))
		}
	}

	const packageFile = join(from, 'package.json')
	const manifest = JSON.parse(await readFile(packageFile, 'utf8'))
	for (const section of [manifest.dependencies, manifest.devDependencies]) {
		for (const name of Object.keys(section ?? {})) {
			if (name.startsWith('@soxa-ui/')) delete section[name]
		}
	}
	const dependencies = {
		...manifest.dependencies,
		[`@soxa-ui/${framework}`]: dependency(`@soxa-ui/${framework}`, catalogAdapterVersion),
		'@soxa-ui/core': dependency('@soxa-ui/core', catalogAdapterVersion),
		'@soxa-ui/setup': dependency('@soxa-ui/setup', catalogAdapterVersion),
	}
	manifest.dependencies = dependencies
	await writeFile(join(cwd, 'package.json'), JSON.stringify(manifest))

	const config = {
		componentsDir: sourceFolder(project),
		componentPrefix: 'App',
		importPrefix: 'Base',
	}
	await writeFile(join(cwd, 'soxa.json'), JSON.stringify(config))

	const statements = []
	for (const [id, { frameworks: adapters }] of Object.entries(catalog)) {
		if (!adapters[framework]) continue
		const { filename, contents } = await renderComponent(id, framework, config)
		if (id !== 'button') await writeFile(join(src, filename), contents)
		const extension = extname(filename)
		const specifier = ['.vue', '.svelte'].includes(extension)
			? filename
			: filename.slice(0, -extension.length)
		statements.push(`import './${specifier}'`)
	}
	await writeFile(join(src, 'generated.ts'), statements.join('\n') + '\n')
	if (project === 'angular') {
		await copyFile(join(from, 'src/index.html'), join(src, 'index.html'))
		await writeFile(join(src, 'styles.css'), '')
	}
	if (project === 'next') {
		await writeFile(
			join(src, 'layout.tsx'),
			`
			import type { ReactNode } from 'react'
			export default function Layout({ children }: { children: ReactNode }) {
				return <html lang="en"><body>{children}</body></html>
			}
		`,
		)
	}
}

try {
	if (local) localPackages = await packLocal()

	await writeFile(
		join(workspace, 'package.json'),
		JSON.stringify({
			private: true,
			workspaces: frameworks,
			devDependencies: {
				...localPackages,
				// Theme augmentations and adapters must resolve the same core identity.
				'@soxa-ui/core': dependency('@soxa-ui/core', catalogAdapterVersion),
				'@soxa-ui/setup': dependency('@soxa-ui/setup', catalogAdapterVersion),
				'@soxa-ui/plugins': dependency('@soxa-ui/plugins', catalogAdapterVersion),
				...Object.fromEntries(
					Object.entries(themes).map(([theme, version]) => [
						`@soxa-ui/theme-${theme}`,
						dependency(`@soxa-ui/theme-${theme}`, version),
					]),
				),
			},
		}),
	)
	await Promise.all(frameworks.map(prepare))
	// Generate before installing prereleases: the published version gate still runs in release mode.
	if (local)
		for (const project of frameworks)
			execFileSync(process.execPath, [cli, 'add', 'button'], {
				cwd: join(workspace, project),
				stdio: 'inherit',
			})
	npm(workspace, 'install', '--no-audit', '--no-fund', '--ignore-scripts')

	for (const project of frameworks) {
		const cwd = join(workspace, project)
		const src = join(cwd, sourceFolder(project))
		if (!local)
			execFileSync(process.execPath, [cli, 'add', 'button'], { cwd, stdio: 'inherit' })
		const cases = project === 'next' ? [''] : ['', ...Object.keys(themes)]
		for (const theme of cases) {
			console.log(`Soxa CLI consumer: ${project}, ${theme || 'without a theme'}`)
			const imports = theme
				? [
						"import { useTheme } from '@soxa-ui/setup'",
						`import themeSetup from '@soxa-ui/theme-${theme}/setup'`,
						...(project === 'angular' ? [] : [`import '@soxa-ui/theme-${theme}'`]),
					]
				: []
			const setup = theme
				? [
						'useTheme(themeSetup)',
						`document.documentElement.setAttribute('data-so-theme', '${theme}')`,
					]
				: []
			const variant =
				theme === 'oren' ? "'accent'" : theme === 'burg' ? "'positive'" : 'undefined'
			const view = theme === 'oren' ? "'filled'" : theme === 'burg' ? "'none'" : 'undefined'
			await writeFile(
				join(src, 'theme-contract.ts'),
				[
					"import type { TButtonVariant, TButtonView } from '@soxa-ui/core'",
					`export const variant: TButtonVariant | undefined = ${variant}`,
					`export const view: TButtonView | undefined = ${view}`,
					'',
				].join('\n'),
			)
			await writeFile(
				join(src, entries[project]),
				[...imports, "import './generated'", ...setup, apps[project]].join('\n'),
			)
			if (project === 'angular' && theme) {
				await writeFile(join(src, 'styles.css'), `@import '@soxa-ui/theme-${theme}';\n`)
			}
			npm(cwd, 'run', 'typecheck')
			npm(cwd, 'run', 'build')
		}
	}
} finally {
	await rm(workspace, { force: true, recursive: true })
}
