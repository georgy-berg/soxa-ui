# Dialog transitions in Oren and Burg

## Who is affected

Applications that maximize a Dialog in Oren or Burg, especially tests and integrations that measure the open panel after changing its size.

## Before

The panel switched between its original size and the full viewport in a single frame.

## After

Update `@soxa-ui/theme-oren` to 0.8.5 or `@soxa-ui/theme-burg` to 0.5.4. Both use `@soxa-ui/theme-base` 0.8.4. Keep your existing Dialog markup and theme registration.

Maximizing and restoring the panel now take 200 ms each, with no delay. Changes to the open panel's dimensions also transition. If you measure the final bounds, wait for the panel's transitions to finish. With reduced motion, the size changes immediately.

## Verification

1. Open a Dialog with `maximizable` enabled and note its size and position.
2. Maximize the panel and check that it fills the viewport. Restore it and check that it returns smoothly to its original bounds.
3. Enable reduced motion and repeat. Both size changes should be immediate.
