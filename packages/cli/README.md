# Soxa UI CLI

Copy component templates into an existing project with a Soxa UI adapter
in the `^1.3.0` range. CLI 0.0.3 adds ButtonGroup, ButtonGroupItem and MenuButton.
These templates require a Soxa UI adapter in the `^1.4.1` range.
The copied files import the adapter and can be edited in your project.
Configure a Soxa theme in the application to style the components. Each theme
defines the allowed `variant` and `view` values for each component. Generated
templates leave both properties unset so the app can use its theme's defaults.

```sh
npx @soxa-ui/cli add button
npx @soxa-ui/cli add checkbox
npx @soxa-ui/cli add tabs
npx @soxa-ui/cli add pin-input
```

The catalog covers public components, including separately exported parts, for
Vue, React, Solid, Svelte, Angular and Web Components. Run
`npx @soxa-ui/cli list` for component IDs or add `--framework vue` to see what
that adapter provides. The CLI reads the adapter name from the current project's
`package.json` when adding a component. If multiple adapters are declared, select one with
`--framework vue`, `react`, `solid`, `svelte`, `angular` or `webc`.

Place an optional `soxa.json` next to `package.json`:

```json
{
  "componentsDir": "src/shared/ui",
  "componentPrefix": "App",
  "importPrefix": "Base"
}
```

With Vue this creates `src/shared/ui/AppButton.vue`, which imports the Soxa
button as `BaseButton`. Import the default component to use and edit the local
template. The named `AppButton` export is the original adapter component and
keeps its full public contract. Vue Checkbox uses `v-model` and a `label` prop
in its local template. Both `check-box` and `checkbox` select the same entry.

React and Solid expose the editable composition as `AppButtonTemplate` and
the original as `AppButton`. Svelte exposes the composition as the default
export. Angular exposes both `AppButtonTemplateComponent` and the original
`AppButtonComponent`. Use the latter on `<button so-button>` for all native
inputs, outputs and projected slots. Angular lists available parts to add
when you generate a compound owner such as `tabs`. Web Components exposes a
`createAppButton` factory where you can configure the element and append
content, plus the original `AppButtonElement`.

The default directory is `src/components/ui` or `src/app/components/ui` for
Angular. Choose a directory relative to the project. The default component
prefix is empty and the default import prefix is `Soxa`. Use distinct prefixes
starting with an uppercase ASCII letter and containing only ASCII letters and
digits. Angular and Web Components use kebab-case filenames. The original
exports keep their registered selectors and tags. For example, an Angular
component prefix of `App` creates the selector `app-button-template` for the
local composition while the original still uses `so-button`.

Running `add` for an existing file leaves it intact. Use `soxa --help` for the
command syntax and `soxa --version` for the installed CLI version.

## Developing the catalog

After building the monorepo, run `npm run check:cli-consumers -- --local`.
This installs tarballs of the current library into clean projects and checks all
catalog templates with each adapter, with and without themes. PR CI uses this mode
so new components can be checked before their first publication. The local mode
generates the CLI entry before installing prerelease adapters; it does not claim
that the released CLI version floor accepts those prereleases.

The default `npm run check:cli-consumers` still uses exact published versions
and remains required by the release workflow. Before publishing a catalog that
needs new API, publish the library and update the CLI adapter floor and fixtures.
