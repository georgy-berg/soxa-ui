# Upgrade Soxa UI CLI to 0.0.3

## Who is affected

Projects that generate editable Soxa UI templates with the CLI.

## Before

CLI 0.0.2 supports the templates present in that release and accepts adapters
in the ^1.3.0 range.

## After

Upgrade the CLI to 0.0.3. Install your adapter at 1.4.1 or later within major
version 1 to generate the new templates. Then use the component IDs shown below.

```sh
npx @soxa-ui/cli@0.0.3 add button-group
npx @soxa-ui/cli@0.0.3 add button-group-item
npx @soxa-ui/cli@0.0.3 add menu-button
```

Existing commands and generated files continue to work. Earlier adapters in the
^1.3.0 range remain supported for templates available in CLI 0.0.2.

## Verification

Run the CLI in an application with a matching adapter. Type-check and build the
generated modules. If you also maintain a project on an older adapter, verify
that the CLI still generates existing templates such as button there.
