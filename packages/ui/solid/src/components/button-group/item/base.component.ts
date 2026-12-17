import type { JSX } from 'solid-js'
import type { IButtonGroupItem } from '@soxa-ui/core'
import type { ButtonGroupItemDescriptor } from '@soxa-ui/setup'
import type { EventProps, UseDomProps } from '../../../types'

export type ButtonGroupItemEventProps = EventProps<typeof ButtonGroupItemDescriptor>

export type ButtonGroupItemProps = UseDomProps<
	typeof ButtonGroupItemDescriptor,
	IButtonGroupItem,
	ButtonGroupItemEventProps,
	JSX.ButtonHTMLAttributes<HTMLElement>
>
