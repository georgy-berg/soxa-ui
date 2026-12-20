# Upgrading Soxa UI

Start with the guide for the version you are installing, then read each package's
changelog for the complete fixes and additions. Core, setup, plugins and adapters
must share a version. Themes and icon packs have independent versions; use the
compatibility ranges in their manifests.

| Upgrade                                    | Status                                                                 | Guide                                      |
| ------------------------------------------ | ---------------------------------------------------------------------- | ------------------------------------------ |
| Base 0.8.6, Oren 0.8.7 and Burg 0.5.6      | CodeBlock line number spacing and file tab navigation                  | [Upgrade guide](./theme-base-0.8.6.md)     |
| Burg 0.5.5, Base 0.8.5 and Oren 0.8.6      | CodeBlock line numbers and file tabs                                   | [Upgrade guide](./theme-burg-0.5.5.md)     |
| Base 0.8.4, Burg 0.5.4 and Oren 0.8.5      | Dialog maximize and restore transitions                                | [Upgrade guide](./theme-base-0.8.4.md)     |
| Base 0.8.3, Burg 0.5.3 and Oren 0.8.4      | Scrollbars in Tabs and ListBox                                         | [Upgrade guide](./theme-base-0.8.3.md)     |
| Components 1.4.1 and themes                | ButtonGroup, MenuButton and theme styles                               | [Upgrade guide](./1.4.1.md)                |
| CLI 0.0.3                                  | Templates for grouped actions and menu buttons                         | [Upgrade guide](./cli-0.0.3.md)            |
| Components 1.4.0                           | Adapter lifecycle, collection bindings and Solid hydration             | [Upgrade guide](./1.4.0.md)                |
| Adapter lifecycle and collection bindings  | Shared Angular outputs, collection order and binding cleanup           | [Upgrade guide](./adapter-lifecycle.md)    |
| Components 1.3.2                           | Native click handling and keyed plugin registration                    | [Upgrade guide](./1.3.2.md)                |
| Components 1.3.1                           | Public collection adapter helpers                                      | [Upgrade guide](./1.3.1.md)                |
| Burg 0.5.1                                 | Smooth Drawer exit and synchronized backdrop                           | [Upgrade guide](./theme-burg-0.5.1.md)     |
| Components 1.3.0, themes and icons         | Stable authoring API, PinInput and shared Burg color tokens            | [Upgrade guide](./1.3.0.md)                |
| Components 1.3.0-beta.1, themes and icons  | Prerelease with authoring support for 79 components and parts          | [Upgrade guide](./1.3.0-beta.1.md)         |
| Components 1.3.0-alpha.0 and themes        | Prerelease: reusable authoring layers and Accordion adapter extensions | [Upgrade guide](./1.3.0-alpha.0.md)        |
| Components 1.2.1 and themes                | Pagination page picker and shared press effect                         | [Upgrade guide](./1.2.1.md)                |
| Pagination page picker                     | Optional configuration for hidden page groups                          | [Page picker](./pagination-page-picker.md) |
| Authoring layers                           | Optional reusable setup and presentation; existing consumers unchanged | [Authoring](./authoring-layers.md)         |
| CLI 0.0.2                                  | PinInput templates and the Soxa UI 1.3 adapter requirement             | [CLI upgrade](./cli-0.0.2.md)              |
| CLI 0.0.1                                  | Editable templates with configurable paths and names                   | [CLI adoption](./cli-0.0.1.md)             |
| Theme press effect                         | CSS variable renamed                                                   | [Guide](./theme-press-effect.md)           |
| 1.2.0                                      | Component-specific theme variants                                      | [Variant registries](./1.2.0.md)           |
| Components 1.1.0 to 1.1.1                  | Angular authoring runtime and Splitter pointer feedback                | [Upgrade guide](./1.1.1.md)                |
| Oren 0.7.5 and Burg 0.2.7                  | Splitter hover delay                                                   | [Upgrade guide](./theme-oren-0.7.5.md)     |
| Burg 0.2.6                                 | Accordion views, focus and motion                                      | [Upgrade guide](./theme-burg-0.2.6.md)     |
| Oren 0.7.4 and Burg 0.2.5                  | ListBox focus and Burg Accordion styling                               | [Upgrade guide](./theme-oren-0.7.4.md)     |
| Components 1.0.1 to 1.1.0                  | Splitter grip views and updated themes                                 | [Upgrade guide](./1.1.0.md)                |
| Base 0.7.1, Oren 0.7.2, and Burg 0.2.3     | Tree disclosure and guide alignment                                    | [Upgrade guide](./theme-base-0.7.1.md)     |
| Burg 0.2.2                                 | Sidebar collapse animation                                             | [Upgrade guide](./theme-burg-0.2.2.md)     |
| Burg 0.2.1 and Oren 0.7.1                  | Tabs animation and indicator fixes                                     | [Upgrade guide](./theme-burg-0.2.1.md)     |
| Themes and icon packs                      | Stepper layout and two new icons                                       | [Upgrade guide](./icons-material-0.3.5.md) |
| Components 1.0.0 to 1.0.1                  | Slider reaches its maximum with a shorter final step                   | [Upgrade guide](./1.0.1.md)                |
| Components 0.6.0 to 1.0.0                  | Stable 1.0 release                                                     | [Upgrade instructions](./1.0.0.md)         |
| Components and themes 0.5.0 to 0.6.0       | Release line                                                           | [Upgrade instructions](./0.6.0.md)         |
| Components 0.4.2 and themes 0.4.1 to 0.5.0 | Release line; install after npm publication                            | [Upgrade instructions](./0.5.0.md)         |
| MCP 0.0.2 to 0.0.3                         | Adds Soxa UI 1.0.0 documentation                                       | [MCP upgrade instructions](./mcp-0.0.3.md) |
| MCP 0.0.1 to 0.0.2                         | Adds Soxa UI 0.6.0 documentation                                       | [MCP upgrade instructions](./mcp-0.0.2.md) |
| PinInput                                   | Optional after publication                                             | [PinInput adoption](./pin-input.md)        |
| FileUpload                                 | Optional after publication                                             | [FileUpload adoption](./file-upload.md)    |
| Splitter grip appearance                   | Required when migrating from the `thumb` prop                          | [Splitter view](./splitter-view.md)        |
| Splitter and shared orientation            | Optional after publication                                             | [Splitter adoption](./splitter.md)         |
| Stepper                                    | Optional after publication                                             | [Stepper adoption](./stepper.md)           |
| Tree                                       | Optional after publication                                             | [Tree adoption](./tree.md)                 |
| Guide                                      | Optional after publication                                             | [Guide adoption](./guide.md)               |
| Toasts soft view                           | Optional since 0.6.0                                                   | [Toast appearance](./toasts-soft-view.md)  |
| Previous npm scope to Soxa UI              | Historical package rename                                              | [Scope migration](../migration-to-soxa.md) |

A guide describes consumer action, not permission to publish. An approved release
still goes through the normal release PR, CI and owner merge.
