import { Component, ChangeDetectionStrategy } from '@angular/core'
import { provideElevator } from '../../adapter'
import type { IButtonGroup } from '@soxa-ui/core'
import { TButtonGroupSurface } from '../../generated/button-group.metadata'
import { setupButtonGroup } from './setup.component'

@Component({
	selector: 'span[so-button-group], [so-button-group]',
	providers: [provideElevator()],
	changeDetection: ChangeDetectionStrategy.OnPush,
	templateUrl: './button-group.component.html',
})
export class TButtonGroupComponent extends TButtonGroupSurface<IButtonGroup> {
	constructor() {
		super(setupButtonGroup, { strategy: 'host' })
	}
}
