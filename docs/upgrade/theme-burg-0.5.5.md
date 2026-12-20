# CodeBlock line numbers and file tabs

## Who is affected

Applications that display line numbers in Oren or Burg, or use CodeBlock file tabs in Burg.

## Before

Two-digit line numbers could touch the code, and longer numbers could overlap it. In Burg, the active tab indicator sat above the divider on first render and jumped between files.

## After

Update `@soxa-ui/theme-burg` to 0.5.5 or `@soxa-ui/theme-oren` to 0.8.6. Both use `@soxa-ui/theme-base` 0.8.5. Keep your existing CodeBlock props and theme registration.

The number column expands to fit the widest number in each snippet. If you set `--so-code-block-gutter-width`, it now sets the minimum width. The code region stays left-to-right on RTL pages.

In Burg, the active indicator sits on the divider from the first render. It moves to the selected file over 200 ms when motion is enabled.

## Verification

1. Enable `lineNumbers` in a snippet with at least 100 lines. Check that the right edges of 9, 10, 99 and 100 align and that the gap before the code stays constant.
2. Switch to a shorter snippet and check that the column shrinks to fit. Repeat on an RTL page.
3. In Burg, switch files with the keyboard and check that the indicator follows the active tab. With reduced motion, it should move immediately.
