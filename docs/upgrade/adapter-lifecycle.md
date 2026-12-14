# Adapter lifecycle and collection bindings

## Who is affected

This guide covers applications and component authors upgrading from the 1.3.2
component packages. Upgrade core, setup, plugins and the framework adapter together.

## Before

Angular custom bindings look up an output emitter by name. The binding returns
a function that stops that subscription.

```ts
import type { TOutputOf } from '@soxa-ui/angular/authoring'

const outputOf: TOutputOf = (name) => outputs.get(name)
const unsubscribe = binding.syncEvents(outputOf)
```

## After

Keep that code and existing package imports. Angular inherits common model
outputs from the shared view directive. Their template names and payloads stay
the same. Use the component's complete list of outputs when inspecting metadata.

Custom adapters can keep calling `events.publish(route, args)` for notifications.
Use `events.request(route, args)` for cancelable actions that require an immediate
answer. A single listener receives both. Pass a second callback to `events.listen`
when the adapter defers notifications and needs to handle requests synchronously.

React click refs still accept a node or null. In Solid and Svelte, give facade
properties distinct names. The shared state view looks up the owner first and
then the facades in registration order. Solid delivers ordinary notifications
after hydration on the client. Derive initial markup from props or binding state.

Tab panels follow changes to the matching tab's value. After removing the active
tab through markup, wait for the pending microtask before reading the fallback
selection. An explicit activation in the same update takes precedence.

## Verification

Run the application type check and production build. Exercise a two-way binding
and check that removing its component stops event delivery. For collections,
reorder keyed items, verify keyboard order, then remove the active item and
check the selected panel. For SSR, hydrate the page and check the first interaction.
