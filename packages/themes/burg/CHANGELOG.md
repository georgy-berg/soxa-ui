# @soxa-ui/theme-burg

## 0.5.6

### Patch Changes

- 75a934c: Balance the space on both sides of the CodeBlock line number column and keep the code aligned as numbers grow.
- e4ddf85: Keep the focused CodeBlock file tab visible when keyboard navigation changes the width of the filename area.
- Updated dependencies [75a934c]
- Updated dependencies [e4ddf85]
  - @soxa-ui/theme-base@0.8.6

## 0.5.5

### Patch Changes

- 3cf95d9: Align the CodeBlock tab indicator with the toolbar divider and animate it between files when motion is enabled. Keep the indicator aligned while scrolling narrow tab rows.
- a9ba093: Size the CodeBlock line number column to the widest number in each snippet. Keep digits right-aligned with a consistent gap before the code on both LTR and RTL pages.
- Updated dependencies [a9ba093]
  - @soxa-ui/theme-base@0.8.5

## 0.5.4

### Patch Changes

- 0351550: Animate Dialog maximization and restoration in Oren and Burg while respecting reduced motion.
- Updated dependencies [0351550]
  - @soxa-ui/theme-base@0.8.4

## 0.5.3

### Patch Changes

- 9e3cee9: Prevent the active tab indicator and Burg button backgrounds from causing horizontal scrollbars when the tabs fit.
- 942b355: Prevent unnecessary ListBox scrollbars at fractional zoom in Chromium.
- Updated dependencies [9e3cee9]
  - @soxa-ui/theme-base@0.8.3

## 0.5.2

### Patch Changes

- 6160290: Style horizontal and vertical button groups with a single divider between adjacent buttons, including menu triggers. Keep the menu arrow visible when the caption is truncated and centered when the caption is empty.
- 67711bb: Use Button backgrounds for ToggleButton and ToggleGroup across all views and interaction states. Keep group containers transparent so adjacent buttons share the same surface.

  Join nested ToggleGroup items to adjacent ButtonGroup actions without an extra frame, padding, or gaps. Keep keyboard focus visible inside the group.
- Updated dependencies [6160290]
- Updated dependencies [6160290]
- Updated dependencies [67711bb]
  - @soxa-ui/core@1.4.1
  - @soxa-ui/setup@1.4.1
  - @soxa-ui/theme-base@0.8.2

## 0.5.1

### Patch Changes

- da1d598: Smooth out the Drawer exit and keep its backdrop in sync.

## 0.5.0

### Minor Changes

- 9374dc5: Replace Burg-specific palette variables with the shared Oren color-token names. Burg now supplies accent, positive, negative, caution, and neutral scales in both schemes, and its components use those scales and the shared semantic tokens.

  Upgrade custom styles: replace --so-burg-surface with --so-component-surface, --so-burg-text with --so-component-text, --so-burg-muted with --so-neutral-500, and --so-burg-border / --so-burg-neutral-300 / --so-burg-neutral-400 with the corresponding --so-neutral-300 / --so-neutral-400 steps. Replace --so-burg-progress-accent / --so-burg-positive / --so-burg-danger / --so-burg-caution with --so-accent-700 / --so-positive-700 / --so-negative-700 / --so-caution-700. Use --so-component-focus-ring as a color in an outline declaration, --so-component-knob for control thumbs, and --so-component-veil for backdrop color. Replace row-highlight and subtle-surface aliases with palette-based color mixes; define overlay shadows in the consuming style. Remove Playground-style compatibility aliases that override the shared palette. The old color variables are removed, and theme-specific component variables remain available.

  See the [1.3.0 upgrade guide](https://github.com/youra-h/soxa-ui/blob/v1.3.0/docs/upgrade/1.3.0.md#after) for the Burg 0.5.0 migration.

### Patch Changes

- d37e063: Add PinInput for positional PIN and OTP entry across all six adapters. Configure length, accepted characters, format masks, password presentation, and OTP autocomplete. Preserve empty positions during editing and submit one form value. Add Oren and Burg styling, gap and cell width variables, and CLI catalog discovery.

  Expose PinInput setup and presentation through all six adapter authoring entries, document its positional API, and register component-specific theme variants.
- 0e49bbe: Point package homepages to the Soxa UI website.
- Graduate the approved prerelease packages to stable versions.
- Updated dependencies [d37e063]
- Updated dependencies [fcc34bf]
- Updated dependencies [0e49bbe]
- Updated dependencies
  - @soxa-ui/core@1.3.0
  - @soxa-ui/setup@1.3.0
  - @soxa-ui/theme-base@0.8.1

## 0.4.1-beta.1

### Patch Changes

- e5ecb7c: Point package homepages to the Soxa UI website.
- Updated dependencies [e5ecb7c]
  - @soxa-ui/core@1.3.0-beta.1
  - @soxa-ui/setup@1.3.0-beta.1
  - @soxa-ui/theme-base@0.8.1-beta.1

## 0.4.1-alpha.0

### Patch Changes

- Updated dependencies [5a57f02]
  - @soxa-ui/setup@1.3.0-alpha.0
  - @soxa-ui/core@1.3.0-alpha.0
  - @soxa-ui/theme-base@0.8.1-alpha.0

## 0.4.0

### Minor Changes

- ff476ff: Share the opt-in press effect across themes and interactive surfaces, including Button, ListBox item rows, and Accordion headers. Replace `--so-button-press-effect` with `--so-press-effect` in custom styles.

  See the [press effect migration guide](https://github.com/youra-h/soxa-ui/blob/main/docs/upgrade/theme-press-effect.md).

### Patch Changes

- fcb7f67: Open a keyboard-accessible page picker from Pagination ellipses. Use `pickerPageSize` to limit each group of hidden pages, or enter a page number to jump directly to it.
- Updated dependencies [ff476ff]
- Updated dependencies [fcb7f67]
- Updated dependencies [f94ddbb]
  - @soxa-ui/theme-base@0.8.0
  - @soxa-ui/core@1.2.1
  - @soxa-ui/setup@1.2.1

## 0.3.0

### Minor Changes

- c88a586: Move theme view choices into optional per-component /views catalogues without
  loading them from /setup. Burg adds transparent none views for button-style
  controls and Tags, preserving keyboard focus styling.

  Breaking for custom themes: Accordion, ListBox and Tags now use IAccordionViews,
  IListBoxViews and ITagsViews instead of inheriting IButtonViews. Declare their
  values explicitly, or leave a registry empty and omit view to use the CSS default.
  See [the 1.2.0 upgrade guide](https://github.com/youra-h/soxa-ui/blob/main/docs/upgrade/1.2.0.md).
- 2d09005: Declare supported color variants per component and expose the catalogue through a separate /variants tooling entry. Burg components with one color treatment support normal; unsupported component variants are rejected by TypeScript. Upgrade instructions: https://github.com/youra-h/soxa-ui/blob/main/docs/upgrade/1.2.0.md

### Patch Changes

- Updated dependencies [c88a586]
- Updated dependencies [2d09005]
  - @soxa-ui/core@1.2.0
  - @soxa-ui/theme-base@0.7.3
  - @soxa-ui/setup@1.2.0

## 0.2.7

### Patch Changes

- 40b3c70: Splitter: wait 200 ms before highlighting the handle on hover.

## 0.2.6

### Patch Changes

- 5435499: Restore Burg Accordion view styling. Keep dividers and remove header highlighting in the default `none` view, and remove dividers in `filled`, `outlined`, and `plain`. Animate opening and closing and remove the extra border on keyboard focus.

## 0.2.5

### Patch Changes

- f3c0023: Remove Accordion header highlighting on hover and press, keep square headers and dividers without gaps between sections, and draw a single rounded ListBox focus ring.

## 0.2.4

### Patch Changes

- 559d4a6: Draw the default Splitter grip as a 24 px mark one neutral palette step above the divider, add five crossbars (`ribs`) and two parallel rails (`rails`) that follow the divider width, and highlight the divider only after the pointer rests on its handle.
- Updated dependencies [22ec275]
- Updated dependencies [22ec275]
  - @soxa-ui/core@1.1.0
  - @soxa-ui/setup@1.1.0
  - @soxa-ui/theme-base@0.7.2

## 0.2.3

### Patch Changes

- Updated dependencies [4b687b5]
  - @soxa-ui/theme-base@0.7.1

## 0.2.2

### Patch Changes

- b5d321b: Animate Sidebar collapse and expansion when Burg is applied to the document root.

## 0.2.1

### Patch Changes

- ea5ee70: Animate Tabs when Burg is applied to the document root.
- 4e828ee: Keep selected Tabs from gaining a background tint while pressed in any view.
- 9420a55: Animate the active line and contained Tabs indicators in Burg when motion is allowed.

## 0.2.0

### Minor Changes

- e4b83d8: Align horizontal Stepper indicators and connectors with the first label line. Wrap
  step labels at word boundaries and use an ellipsis for words that exceed the
  available width.

### Patch Changes

- Updated dependencies [e4b83d8]
  - @soxa-ui/theme-base@0.7.0

## 0.1.0

### Minor Changes

- 354fb2c: Use neutral, negative, and positive variants for buttons, form controls, Avatar, Badge, ProgressLinear, ProgressSpinner, Skeleton, Stepper, and Tags in Burg. Alert retains all five variants, and Toasts retain their message types. Remove other Burg variant overrides. When upgrading, omit unsupported variants for Burg's default appearance, or style the component in your own stylesheet to retain a custom color.

### Patch Changes

- a2887df: Style ListBox, Select, Menu, Input, Textarea, ProgressLinear, and ProgressSpinner in both Burg schemes. Use a neutral focus ring for fields.
- f91be61: Set up the Burg theme with its stylesheet, shared layout plugins, and initial button styles for light and dark schemes.

  Add an optional Button press effect for moving the face down, narrowing it, or keeping it in place. Burg supports this setting under the library's motion policy.
- f71b53e: Style Calendar, DateInput, and DatePicker in Burg.
- a9c18ad: Add Guide for product tours and feature walkthroughs. Guide supports DOM and viewport anchors, keyboard-accessible navigation, a configurable backdrop, and automatic progression through DOM or application events.
- b548723: Style Label, Field, and RadioGroup in the Burg theme.
- 6911a6e: Tabs: refine the line and contained views in Burg
- 54dfae2: Style Alert, Badge, Toasts, and Skeleton in Burg.
- b0c57f4: Add Burg styles for Tree rows, selection, branch guides, loading, and keyboard focus.
- beb7afa: Style Tabs, Accordion, Breadcrumbs, and Pagination in Burg.
- 9c070f3: Add Sidebar with compact icon and off-canvas collapse modes, custom content, and native links or buttons for its items. Mark content as expanded-only to hide it while collapsed and preserve its state.
- 710e354: Style Table, Scroller, Splitter, and DragAndDrop in the light and dark Burg schemes.
- f7e962e: Style Tooltip, Popover, Dialog, AlertDialog, and Drawer in the Burg theme.
  Match the Button and field focus rings.
- 1150f36: Refine Stepper sizing, focus, and step states in the light and dark Burg schemes.
- 3d87e6c: Style ToggleButton, ToggleGroup, NumberInput, Slider, and Rating in Burg.
- 8c64ba9: Add a composable Stepper with linear and free navigation, independent completion and error states, and replaceable indicators, connectors, and step metadata. Include a step icon in both icon packs for the active step, with a right-arrow fallback for older and custom icon packs.
- ce2509b: Refine the Guide panel, navigation buttons, and spotlight in both Burg schemes.
- 3dbf00d: Style CheckBox and Switch in the Burg palette, compact the form controls, and complete Input field states.
- 6681bd6: Style CodeBlock, FileUpload, Tags, Avatar, AvatarGroup, and Separator in Burg.
- Updated dependencies [30075a3]
- Updated dependencies [f91be61]
- Updated dependencies [537fc10]
- Updated dependencies [3423f04]
- Updated dependencies [a9c18ad]
- Updated dependencies [9c070f3]
- Updated dependencies [d160512]
- Updated dependencies [67ef77c]
- Updated dependencies [235d3eb]
- Updated dependencies [89943b7]
- Updated dependencies [56edfce]
- Updated dependencies [8c64ba9]
- Updated dependencies [a967901]
  - @soxa-ui/core@1.0.0
  - @soxa-ui/theme-base@0.6.1
  - @soxa-ui/setup@1.0.0
