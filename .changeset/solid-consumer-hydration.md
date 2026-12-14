---
'@soxa-ui/core': patch
'@soxa-ui/setup': patch
'@soxa-ui/plugins': patch
'@soxa-ui/vue': patch
'@soxa-ui/react': patch
'@soxa-ui/solid': patch
'@soxa-ui/svelte': patch
'@soxa-ui/angular': minor
'@soxa-ui/webc': patch
---

Use native rendering and state tracking across adapters. The exchange now routes cancelable actions synchronously to the optional second handler of `events.listen`. A single listener still receives both kinds of events. Canceling a Web Component's DOM request cancels the underlying action.

Keyed markup moves now update collection order and keyboard navigation without replacing item models. Data order remains under engine control. A tab appended directly to an existing Web Component host joins its tab list.

Table refreshes custom cells when a column changes field even if both values are equal or missing. Adapter contexts accept a mount only once and ignore attempts to attach it after teardown begins. All adapters release failed registrations when attachment throws. Collection facades leave before the shared plugins are destroyed.

Solid and Svelte check state keys without tracking their values. React keeps binding and root references stable across renders. Angular handles cleared attribute layers, and Web Components apply changed root attributes in one pass.

React releases abandoned drafts with external controllers or engines after one second without a commit. Prepared tabs reuse the first render when their accepted ARIA attributes match.

React keeps collection membership stable when StrictMode replays the effects of a late Suspense child. A restored tab no longer emits extra activations.

Tabs panels follow their value when positional lists reuse existing tab nodes. When markup removes the active tab, an explicit activation in the same render wins. Otherwise the collection activates a neighbour in a microtask. Explicit close and removal commands still choose a neighbour synchronously.

In custom Angular bindings, replace the `TOutputOf` (or `ɵTOutputOf`) emitter lookup passed to `syncEvents` with a callback that emits the value directly, for example `(name, value) => outputOf(name)?.emit(value)`.

Treat Table cells and their attribute records as read-only. Update the row or column through the model instead of mutating a returned cell.

Solid now uses native `Show`, `For` and `Index`, including for streamed Suspense content. Ordinary binding notifications run on the client after hydration and are skipped during server rendering. Derive initial server markup from props or binding state instead of notification side effects. Cancelable actions and subsequent client interactions remain synchronous.
