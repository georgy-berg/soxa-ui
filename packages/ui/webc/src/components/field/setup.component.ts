import { FieldDescriptor, TFieldExtension } from '@soxa-ui/setup'
import type { IField } from '@soxa-ui/core'
import { createWebcAdapterContext, useAdapter } from '../../adapter'
import type { TBinding, TUpdateListener } from '../../adapter'
import { createWebcElevator } from '../../adapter/elevator/factory'

/** Связку поле опускает лифтом хоста; контрол в свете находит её вверх по документу. */
export function setupField(
	host: HTMLElement,
	ctrl: IField | undefined,
	props: Record<string, unknown>,
	onUpdate: TUpdateListener,
): TBinding<IField> {
	const adapter = createWebcAdapterContext(host, FieldDescriptor(), { ctrl, props }).use(
		TFieldExtension,
		{ elevator: createWebcElevator(host) },
	)

	return useAdapter(adapter, host, onUpdate)
}
