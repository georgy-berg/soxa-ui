import { Component, ChangeDetectionStrategy } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import type { IMenuButton } from '@soxa-ui/core'
import {
	AttributesDirective,
	RoleIconDirective,
	SlotDirective,
	provideElevator,
} from '../../adapter'
import { TButtonComponent } from '../button'
import { TFrameComponent } from '../frame'
import { TIconComponent } from '../icon'
import { TMenuItemComponent } from '../menu/item'
import { TMenuSubmenuComponent } from '../menu/submenu'
import { TMenuGroupComponent } from '../menu/group'
import { TMenuSeparatorComponent } from '../menu/separator'
import { menuTemplate } from '../../generated/authoring-templates'
import { TMenuButtonSurface } from '../../generated/menu-button.metadata'
import { setupMenuButton } from './setup.component'

@Component({
	selector: 'span[so-menu-button], [so-menu-button]',
	imports: [
		TButtonComponent,
		TIconComponent,
		RoleIconDirective,
		NgTemplateOutlet,
		AttributesDirective,
		SlotDirective,
		TFrameComponent,
		TMenuItemComponent,
		TMenuSubmenuComponent,
		TMenuGroupComponent,
		TMenuSeparatorComponent,
	],
	providers: [provideElevator()],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template:
		`<button so-button embedded="menu-button.trigger" type="button" [ctrl]="instance()?.triggerButton"
[so-attributes]="{ ...state()['triggerAria'], ...state()['triggerDataset'] }">
			<svg slot="trailing" so-icon embedded="menu-button.arrow" so-role-icon="arrowDown"
				[size]="state()['size']"></svg>
</button>` + menuTemplate,
})
export class TMenuButtonComponent extends TMenuButtonSurface<IMenuButton> {
	constructor() {
		super((ctrl, inputs) => setupMenuButton(ctrl, inputs, this.engine), {
			strategy: 'host',
			sets: ['attrs', 'dataset'],
		})
	}

	/** MenuButton owns its trigger, so an inherited trigger slot is never rendered. */
	protected override slot(name: string) {
		return name === 'trigger' ? null : super.slot(name)
	}
}
