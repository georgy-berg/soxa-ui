import type { TClosedComponent } from '../../adapter'
import component from './MenuButton.vue'

export { default as BaseMenuButton, emitsMenuButton, propsMenuButton } from './base.component'
export type { MenuButtonProps } from './base.component'

export const MenuButton: TClosedComponent<typeof component> = component
