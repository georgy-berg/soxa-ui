# @soxa-ui/theme-burg

Burg is a theme for Soxa UI. The initial Button styles include `filled`,
`outlined`, `plain`, and `none` views in light and dark schemes. Theme Base handles size,
spacing, and disabled state.

| Button size | Height | Font size |
| ----------- | ------ | --------- |
| `sm`        | 28px   | 12px      |
| `normal`    | 30px   | 13px      |
| `lg`        | 32px   | 14px      |
| `xl`        | 34px   | 15px      |
| `2xl`       | 36px   | 16px      |

These values use `rem` and assume a 16px root font size. To give a button fully
rounded ends, set `--so-button-radius: 9999px` on the button or its container.
This setting overrides the shared `--so-radius`.

### Color variants

Alert supports `normal`, `accent`, `positive`, `caution`, and `negative`.
Toasts use the message type to choose the matching color and icon. Omit
`type` for the neutral toast, or pass `info`, `success`, `warning`, or `error`.

Button, ToggleButton, ToggleGroup, Input, NumberInput, Textarea, Select,
DateInput, DatePicker, Calendar, CheckBox, Switch, RadioGroup, Slider, Rating,
FileUpload, Avatar, Badge, ProgressLinear, ProgressSpinner, Skeleton, Stepper,
and Tags support `normal`, `negative`, and `positive`. Other Burg components
support `normal` only. Each component has its own theme variant registry, so
its props, model property, and change events accept only its supported values.

The optional `@soxa-ui/theme-burg/variants` entry exports the same catalogue used
by the TypeScript declarations and the Playground.
For example, `variants.tabs` is `['normal']` after
`import { variants } from '@soxa-ui/theme-burg/variants'`. This optional tooling entry
is separate from `./setup` and does not increase ordinary application bundles.

### Color tokens

Burg and Oren expose the same five color families: `accent`, `positive`,
`negative`, `caution`, and `neutral`. Each has steps `50`, `100`, `200`,
`300`, `400`, `500`, `600`, `700`, `800`, `900`, and `950` in both schemes.
Use `--so-<family>-<step>` inside the theme boundary. Burg retains its own
palette and component treatments; the shared names do not make its colors
identical to Oren. Its existing chromatic tones correspond to step 700.

Shared semantic roles are `--so-component-text`, `--so-component-surface`,
`--so-component-knob`, `--so-component-focus-ring`, and `--so-component-veil`.
The focus token is a color, not an entire outline. `--so-place-surface`
continues to describe the local backing surface, including teleported panels.
State overlays use the shared percentage tokens `--so-component-state-hover`,
`--so-component-state-active`, `--so-component-state-active-hover`, and
`--so-component-fill`.

The former Burg palette aliases have been removed:

| Previous token                                                | Replacement                                                                                                |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `--so-burg-surface`                                           | `--so-component-surface` for surfaces; `--so-component-knob` for thumbs; `--so-neutral-50` for inverse ink |
| `--so-burg-text`                                              | `--so-component-text`                                                                                      |
| `--so-burg-muted`                                             | `--so-neutral-500`                                                                                         |
| `--so-burg-border`, `--so-burg-neutral-300`                   | `--so-neutral-300`                                                                                         |
| `--so-burg-neutral-400`, `--so-burg-focus-edge`               | `--so-neutral-400` for edges; `--so-component-focus-ring` for focus outlines                               |
| `--so-burg-focus`, `--so-burg-focus-ring`                     | `--so-component-focus-ring`; write the outline width and style at its use site                             |
| `--so-burg-progress-accent`                                   | `--so-accent-700`                                                                                          |
| `--so-burg-positive`, `--so-burg-danger`, `--so-burg-caution` | `--so-positive-700`, `--so-negative-700`, `--so-caution-700`                                               |
| `--so-burg-row-highlight`                                     | A transparent mix of `--so-neutral-500` at `--so-component-state-hover`                                    |
| `--so-burg-subtle-surface`                                    | Mix `--so-component-surface` with `--so-neutral-500` at `--so-component-fill`                              |
| `--so-burg-backdrop-fill`                                     | Mix `--so-component-veil` with transparency                                                                |
| `--so-burg-overlay-shadow`                                    | Set `box-shadow` in the consuming style                                                                    |

Remove any compatibility layer that redefines the shared tokens through the
old Burg names. Component-specific variables such as `--so-burg-button-ink`
remain distinct from the palette and continue to control their component.

### Press effect

Set `--so-press-effect` on a control, container, or theme boundary.
It applies to buttons, ListBox item rows, and Accordion headers through Theme Base.

| Value             | While pressed                 |
| ----------------- | ----------------------------- |
| `translateY(1px)` | Moves the face down by 1px    |
| `scaleX(0.97)`    | Narrows the face to 97% width |
| `none`            | Keeps the face in place       |

The face returns to rest on release. The effect follows the Soxa motion policy.

### Lists, fields, and progress

ListBox, Select, and Menu share row colors for highlighting and selection.
The shared Input height scale runs from 26px to 34px in 2px steps. Input is
28px tall with 13px text at normal size. Input, Select, and Textarea share a
neutral focus ring flush with the field border. ProgressLinear and
ProgressSpinner share an indicator color and follow the Soxa motion policy
while progress is unknown.

CheckBox has a 16px square box at normal size and fills checked and mixed
states by default. Use `outlined` for a visible border and unfilled box, or
`plain` for the mark alone. Switch uses a 29px × 18px track at normal size and
follows the Soxa motion policy.

Label and Field follow the shared caption scale. Field uses muted helper text
and the error color for validation messages. RadioGroup takes its ring size
from the CheckBox scale. Its `dot` view marks selection with a center dot and
`ring` uses a thicker border.

### Overlays

Tooltip uses a compact inverse surface. Popover follows the radius of the
collection panels. Dialog and AlertDialog use a 14px radius by default at a
16px root font size. Drawer rounds the corners facing the page. All three
modal components share the `dim`, `blur`, and `none` backdrop views. The
`--so-backdrop-blur` variable defaults to 3px.

Guide uses a panel up to 320px wide, a muted step count, and compact Button
actions. The same panel is used for centered and anchored steps. The spotlight
outlines the target and remains visible in forced colors.

### Chat content and attachments

CodeBlock uses a muted code surface and a 34px toolbar at normal size.
FileUpload pairs a dashed drop target with compact file rows. Use its
`item-progress` slot with ProgressLinear for per-file progress.
Tags use a 24px pill and 12px text at normal size. Avatar and AvatarGroup
keep the shared size scale. Separator uses the shared line thickness.

### Messages and loading states

Alert defaults to a soft tint with a thin semantic edge. Toasts default to
an outlined surface. Both offer `soft`, `outlined`, and `filled`; a toast
can override the manager view. Badge keeps the shared size scale and offers
filled and outlined treatments. Skeleton uses a subtle pulse by default.
The `wave` animation falls back to a pulse when motion is reduced.

### Parameter controls

ToggleButton and the items in ToggleGroup and ButtonGroup use the Button
scale and backgrounds. The default view is `filled`. A selected toggle uses
the pressed Button background for its view. ToggleGroup keeps the shared
scroll and keyboard behavior. NumberInput uses the Input height, font size, and focus ring.
At normal size, Slider uses a 3px rail and a 17px thumb. Rating uses a 20px
star box and preserves fractional values.

### Navigation

Tabs defaults to a thin selection marker and also supports `contained`
and `outline`. Accordion uses simple dividers between sections. Breadcrumbs
keeps its overflow menu and wraps long trails. Pagination keeps its arrows
visible beside a scrollable page list when space is tight. Stepper uses
22px circular markers and 13px labels at normal size, with distinct current,
completed, error, and unavailable states. Tree follows the ListBox row scale
and selection color, with an inset keyboard focus ring and optional branch guides.

### Date controls

DateInput and DatePicker use the Input scale and focus ring. A date range
uses one frame for both fields. The calendar uses 30px day tiles with 13px
text and a 3px focus allowance at normal size. A dashed border distinguishes
a range preview from a committed range.

### Data and workspace

Table uses thin horizontal rules, tabular figures, and a compact 36px body
row with 13px text at normal size. Scroller adds a 12px fade at edges with
more content. Splitter draws a 1px divider and preserves a wider handle for
resizing. The grip defaults to a 24 px mark one neutral step above the divider (`view="line"`).
Set `view="ribs"` for five strokes across the divider, `view="rails"` for two
strokes alongside it, or `view="none"` to hide the grip. DragAndDrop marks the
item being moved with an outline and shadow.

Set `data-so-theme="burg"` or `data-so-theme="burg-dark"` on the document root
or the container of the themed components. Load the stylesheet and register
the layout plugins at the application entry point.

```ts
import '@soxa-ui/theme-burg'
import burg from '@soxa-ui/theme-burg/setup'
import { useTheme } from '@soxa-ui/setup'

useTheme(burg)
```

Run these commands from the repository root. The full package build uses the
built declarations of Core, Setup, and Theme Base. The CSS build and the theme
checks also work directly from a checkout with dependencies installed.

```sh
npm run build:css --workspace=@soxa-ui/theme-burg
npm run watch --workspace=@soxa-ui/theme-burg
npm run build --workspace=@soxa-ui/theme-burg
npm run test:theme
```

View choices are available through the optional named views export from
@soxa-ui/theme-burg/views. Each component has its own catalogue entry. Button,
ToggleButton, ToggleGroup items and ItemRow support none: a transparent surface and border in
rest, hover and selected states, with the keyboard focus indicator preserved.
The ordinary setup import does not load this catalogue into the application.

ToggleGroup passes its view to each item, which renders the shared
`so-button--view-*` modifier. A standalone group keeps its outer frame and a
transparent background in every view. As a direct child of ButtonGroup, it
shares the surrounding frame and dividers without extra padding or gaps.
With `none`, even selected segments stay transparent and retain their keyboard
focus indicator.
