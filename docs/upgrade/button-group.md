# Button groups and action menus

## Who is affected

Applications using `Menu`, authors of custom menu triggers and themes, and
consumers adding grouped actions. Existing menus require no migration. Install
matching versions of core, setup, plugins and the adapter. Use a theme release
that includes the new button group and menu button styles.

## Before

A menu can use a custom trigger or open at a context menu position. The
controller accepts the existing options without type arguments.

```ts
import { TMenu, type IMenu } from '@soxa-ui/core'

const menu: IMenu = new TMenu({ placement: 'bottom-end' })
```

## After

The example above still works. The default type arguments of `TMenu` and
`IMenu` preserve the original props and events. Keep the existing trigger slot
for a custom button or a context menu. Use `MenuButton` for the built-in
trigger. Its accessible name belongs to the button. Supply `aria_label` when
the trigger only shows an arrow.

A group shares size and disabled state. A group item can set its own view and
variant. In Vue the same group accepts both a declarative item and a regular
button backed by a group item controller.

```vue
<script setup>
import { TButtonGroupItem } from '@soxa-ui/core'
import { Button, ButtonGroup, MenuButton } from '@soxa-ui/vue'

const run = new TButtonGroupItem({ text: 'Run' })
const emit = defineEmits(['run', 'retry', 'choose'])
</script>

<template>
  <ButtonGroup aria_label="Build">
    <Button type="button" :ctrl="run" @click="emit('run')" />
    <ButtonGroup.Item type="button" text="Retry" @click="emit('retry')" />
    <MenuButton
      aria_label="More actions"
      :items="[{ text: 'Logs', value: 'logs' }]"
      @choose="emit('choose', $event)"
    />
  </ButtonGroup>
</template>
```

For adapter authors, the shared menu renderer still accepts the original
binding and props. The built-in trigger is optional. The ARIA plugin still
targets the component's own attributes unless a target is supplied.
Oren and Burg add group and menu button entries to their view and variant maps.

## Verification

Type-check existing `Menu` controllers and custom triggers. In a group, Tab
through the actions, open the menu with ArrowDown and press Escape to return
focus to the trigger. Disable the group and verify that the menu closes and
its trigger and group items become disabled. Check both orientations if your
theme draws separators.
