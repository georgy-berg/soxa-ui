#!/usr/bin/env node

import { lstat, mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { readConfig, readJson } from './config.mjs'
import { catalog, frameworks, renderComponent } from './templates.mjs'
import { checkAdapterVersion } from './compatibility.mjs'

const usage = [
	'Usage: soxa add <component> [--framework <framework>]',
	'       soxa list [--framework <framework>]',
	'       soxa --version',
	'',
	`Frameworks: ${frameworks.join(', ')}`,
].join('\n')

function assertFramework(option) {
	if (option !== undefined && !frameworks.includes(option)) {
		throw new Error(`Unsupported framework "${option}". Choose from ${frameworks.join(', ')}.`)
	}
}

async function frameworkFor(option) {
	const manifest = await readJson('package.json', null)
	if (!manifest) throw new Error('Run soxa from a project directory containing package.json.')
	const dependencies = {
		...manifest.peerDependencies,
		...manifest.devDependencies,
		...manifest.dependencies,
	}
	const adapters = frameworks.filter((name) => Object.hasOwn(dependencies, `@soxa-ui/${name}`))

	if (option !== undefined) {
		if (adapters.includes(option)) return option
		throw new Error(`Declare @soxa-ui/${option} in this project's package.json first.`)
	}
	if (adapters.length === 1) return adapters[0]
	if (!adapters.length) {
		throw new Error(
			'No Soxa adapter found in package.json. Install @soxa-ui/<framework> first.',
		)
	}
	throw new Error(
		`Found multiple Soxa adapters (${adapters.join(', ')}). Choose one with --framework.`,
	)
}

async function ensureDirectory(parts) {
	let directory = '.'
	for (const part of parts) {
		directory = join(directory, part)
		try {
			await mkdir(directory)
		} catch (error) {
			if (error.code !== 'EEXIST') throw error
		}
		if (!(await lstat(directory)).isDirectory()) {
			throw new Error(`${directory} must be a real directory inside the project.`)
		}
	}
	return directory
}

async function add(component, option) {
	const id = component === 'checkbox' ? 'check-box' : component
	if (!Object.hasOwn(catalog, id)) {
		throw new Error(`Unknown component "${component}". Run soxa list to see the catalog.`)
	}
	const framework = await frameworkFor(option)
	const adapters = catalog[id].frameworks
	if (!Object.hasOwn(adapters, framework)) {
		throw new Error(`"${component}" is available for ${Object.keys(adapters).join(', ')}.`)
	}

	await checkAdapterVersion(framework, id)
	const config = await readConfig(framework)
	const { filename, contents } = await renderComponent(id, framework, config)
	const directory = await ensureDirectory(config.directoryParts)
	const target = join(directory, filename)

	try {
		await writeFile(target, contents, { flag: 'wx' })
	} catch (error) {
		if (error.code !== 'EEXIST') throw error
		throw new Error(`${target} already exists. Your file was kept.`)
	}
	console.log(`Added ${target} (${framework}).`)
	if (framework === 'angular') {
		const parts = Object.entries(catalog)
			.filter(([, entry]) => entry.frameworks.angular?.owner === id)
			.map(([part]) => part)
		if (parts.length) {
			console.log(
				`For the parts you use, run soxa add with their IDs and include their components in Angular imports: ${parts.join(', ')}.`,
			)
		}
	}
}

try {
	const { positionals, values } = parseArgs({
		allowPositionals: true,
		options: {
			framework: { type: 'string' },
			help: { type: 'boolean', short: 'h' },
			version: { type: 'boolean', short: 'v' },
		},
	})
	if (values.version) {
		console.log(
			JSON.parse(await readFile(new URL('./package.json', import.meta.url), 'utf8')).version,
		)
	} else if (values.help || positionals.length === 0) {
		console.log(usage)
	} else {
		const [command, component] = positionals
		assertFramework(values.framework)
		if (command === 'list' && positionals.length === 1) {
			for (const [id, { frameworks: adapters }] of Object.entries(catalog)) {
				if (!values.framework || Object.hasOwn(adapters, values.framework)) console.log(id)
			}
		} else if (command === 'add' && positionals.length === 2) {
			await add(component, values.framework)
		} else {
			throw new Error(usage)
		}
	}
} catch (error) {
	console.error(error.message)
	process.exitCode = 1
}
