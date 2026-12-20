# CodeBlock line number spacing and file tab navigation

## Who is affected

Applications that use CodeBlock with `lineNumbers` or file tabs in Oren or Burg.

## Before

The gap between line numbers and the code was smaller than the space between the edge of the code area and the numbers. On narrow toolbars, switching files with the keyboard could leave the focused tab partially hidden.

## After

Update `@soxa-ui/theme-oren` to 0.8.7 or `@soxa-ui/theme-burg` to 0.5.6. Both use `@soxa-ui/theme-base` 0.8.6. Keep your existing components and markup.

The gap before the code now matches the space to the left of the widest line number. It follows the sum of `--so-code-block-padding` and `--so-code-block-gap`. If you override these values, check the available width for long lines.

With the theme setup registered, the tab list scrolls to the keyboard-focused tab after the active filename changes the available width. The surrounding page keeps its scroll position.

## Verification

1. Show two unindented lines with line numbers. Check that the numbers have the same space on both sides.
2. Switch to a file with at least 100 lines. The numbers should align to the right, with a consistent gap before the code.
3. Repeat on an RTL page. The code region stays left-to-right.
4. In a narrow CodeBlock, use the arrow keys to switch between files with different name lengths. Check that the selected tab stays visible when it fits, then scroll the list manually.
