# Upgrading Tabs and ListBox themes

## Who is affected

Applications using horizontal Tabs in Oren or Burg, and applications using ListBox in Burg.

## Before

When stretched tabs split an odd number of pixels, the active indicator could extend past the last tab and trigger a horizontal scrollbar. At fractional zoom, Burg button backgrounds could also trigger scrollbars in Tabs and ListBox even when the content fit.

## After

Update Oren to 0.8.4 or Burg to 0.5.3. Both depend on theme-base 0.8.3. If you load Burg CSS with `@soxa-ui/theme-oren/setup`, update both packages so you get the new styles and indicator measurements. If you import the shared layout plugins directly, update `@soxa-ui/theme-base` to 0.8.3.

Keep your current markup and theme registration. Tabs and ListBox still scroll when their content exceeds the available space.

## Verification

1. In a 257 px container, render two short tabs with `view="line"`, `size="sm"` and `alignment="stretch"`. Select the second tab and check that the underline stays inside the bar without a scrollbar.
2. Repeat at 420 px with 150% zoom. Narrow the container until the tabs overflow and check that you can scroll to the last tab.
3. In Burg at 150% zoom, check that a ListBox with short labels fits without scrollbars. Limit its height below the content height and scroll to the last item.
