import { memo } from 'react'
import type { ElementType, ReactElement } from 'react'
import { renderSlot, toRootProps } from '../../../adapter'
import { useSetupCalendarItem } from './setup.component'
import type { CalendarItemProps } from './base.component'

/** CalendarItem — день календаря, корень — ячейка сетки: docs/agents/dates.md, «Даты». */
export const CalendarItem = memo(function CalendarItem(
	props: CalendarItemProps,
): ReactElement | null {
	return renderCalendarItem(useSetupCalendarItem(props), props)
})

export type TCalendarItemBinding = Pick<
	ReturnType<typeof useSetupCalendarItem>,
	'ref' | 'forwardProps' | 'state'
>

export function renderCalendarItem(
	{ ref, forwardProps, state }: TCalendarItemBinding,
	props: CalendarItemProps,
): ReactElement | null {
	const { rendered, tag, text, attrs, aria, dataset } = state

	if (!rendered) return null

	const Tag = tag as ElementType

	return (
		<Tag {...toRootProps(ref, state, [attrs, aria, dataset], forwardProps)}>
			<div className="so-calendar-item__day">
				{renderSlot(props.children, { text: text ?? '' }) ?? text}
			</div>
		</Tag>
	)
}
