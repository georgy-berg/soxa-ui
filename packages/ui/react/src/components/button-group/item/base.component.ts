import type { ButtonHTMLAttributes } from 'react'
import type { IButtonGroupItem } from '@soxa-ui/core'
import type { ButtonGroupItemDescriptor } from '@soxa-ui/setup'
import type { EventProps, UseDomProps } from '../../../types'

export type ButtonGroupItemEventProps = EventProps<typeof ButtonGroupItemDescriptor>

export type ButtonGroupItemProps = UseDomProps<
	typeof ButtonGroupItemDescriptor,
	IButtonGroupItem,
	ButtonGroupItemEventProps,
	ButtonHTMLAttributes<HTMLElement>
>
