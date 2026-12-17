---
'@soxa-ui/core': patch
'@soxa-ui/setup': patch
'@soxa-ui/plugins': patch
'@soxa-ui/vue': patch
'@soxa-ui/react': patch
'@soxa-ui/angular': patch
'@soxa-ui/solid': patch
'@soxa-ui/svelte': patch
'@soxa-ui/webc': patch
---

Add ButtonGroup and ButtonGroup.Item for independent actions and MenuButton for action menus with a built-in accessible trigger. Group items and menu triggers inherit the group's view unless they specify their own. The trigger uses the registered `arrowDown` icon in the button's trailing slot.
