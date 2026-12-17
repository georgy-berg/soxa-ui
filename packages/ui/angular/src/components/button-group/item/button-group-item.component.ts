import { Component, ChangeDetectionStrategy } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import type { IButtonGroupItem } from '@soxa-ui/core'
import { TButtonGroupItemSurface } from '../../../generated/button-group-item.metadata'
import { setupButtonGroupItem } from './setup.component'

@Component({
	selector: 'button[so-button-group-item], [so-button-group-item]',
	imports: [NgTemplateOutlet],
	changeDetection: ChangeDetectionStrategy.OnPush,
	templateUrl: '../../button/button.component.html',
})
export class TButtonGroupItemComponent extends TButtonGroupItemSurface<IButtonGroupItem> {
	constructor() {
		super(setupButtonGroupItem, { strategy: 'host' })
	}
}
