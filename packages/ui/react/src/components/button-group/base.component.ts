import type { IButtonGroup } from '@soxa-ui/core'
import type { ButtonGroupDescriptor } from '@soxa-ui/setup'
import type { EventProps, UseDomProps } from '../../types'

export type ButtonGroupEventProps = EventProps<typeof ButtonGroupDescriptor>

export type ButtonGroupProps = UseDomProps<
	typeof ButtonGroupDescriptor,
	IButtonGroup,
	ButtonGroupEventProps
>
