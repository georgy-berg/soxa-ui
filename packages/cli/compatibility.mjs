import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { readJson } from './config.mjs'

const adapterVersion = '1.3.0'
export const catalogAdapterVersion = '1.4.1'
const groupedActionTemplates = new Set(['button-group', 'button-group-item', 'menu-button'])

export async function checkAdapterVersion(framework, component) {
	const minimum = groupedActionTemplates.has(component) ? catalogAdapterVersion : adapterVersion
	const [major, minor, patch] = minimum.split('.').map(Number)
	const name = `@soxa-ui/${framework}`
	const require = createRequire(resolve('package.json'))
	let entry
	try {
		entry = require.resolve(name)
	} catch (error) {
		if (!['MODULE_NOT_FOUND', 'ERR_PACKAGE_PATH_NOT_EXPORTED'].includes(error.code)) throw error
		console.warn(
			`Could not verify ${name}. Install it and check that it satisfies ^${minimum}.`,
		)
		return
	}

	let directory = dirname(entry)
	for (;;) {
		const manifest = await readJson(resolve(directory, 'package.json'), null)
		if (manifest?.name === name) {
			const match = /^(\d+)\.(\d+)\.(\d+)(?:\+[\w.-]+)?$/.exec(manifest.version)
			if (match) {
				const [installedMajor, installedMinor, installedPatch] = match.slice(1).map(Number)
				if (
					installedMajor === major &&
					(installedMinor > minor ||
						(installedMinor === minor && installedPatch >= patch))
				)
					return
			}
			throw new Error(
				`${name}@${manifest.version} is installed. This CLI requires ^${minimum}.`,
			)
		}

		const parent = dirname(directory)
		if (directory === parent)
			throw new Error(`Could not read the installed version of ${name}.`)
		directory = parent
	}
}
