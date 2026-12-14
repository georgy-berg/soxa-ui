/** Long-lived subscriptions must release old render props. A marker captured by the first
 * render must be gone once both the current and alternate trees have been replaced.
 * Keep JSX outside the marker factory so React debug stacks cannot retain it.
 */

import { describe, it, expect } from 'vitest'
import { StrictMode } from 'react'
import type { ReactElement } from 'react'
import { queryObjects } from 'node:v8'
import { ButtonDescriptor } from '@soxa-ui/setup'
import { useAdapter, useAdapterContext } from '../src/adapter'
import { mount } from './mount'

/** Маркер пропсов первого рендера. */
class FirstRenderMarker {}

/** Маркер пропсов следующих рендеров — не наследник первого. */
class LaterRenderMarker {}

type TMarkerClass = new () => object

type THarnessProps = {
	/** Пропа нет в дескрипторе Button: маркер держат только пропсы рендера. */
	marker: object
}

/**
 * Компонент на хуках адаптера, как компоненты пакета: фабрика замкнута на
 * пропсы рендера, связка получает их целиком. `forwardProps` (в них маркер) в
 * разметку не уходят: атрибута с объектом у узла быть не должно.
 */
function Harness(props: THarnessProps): ReactElement {
	const { contexts: adapter } = useAdapterContext((create) =>
		create(ButtonDescriptor(), { props }),
	)
	const { ref } = useAdapter(adapter, props)

	return <button ref={ref} />
}

/** Элемент харнесса с новым маркером: маркер есть только в его пропсах. */
function harness(Marker: TMarkerClass): ReactElement {
	return <Harness marker={new Marker()} />
}

/** То же под StrictMode: эффекты ставятся дважды, и сборку хук пересобирает. */
function strict(Marker: TMarkerClass): ReactElement {
	return <StrictMode>{harness(Marker)}</StrictMode>
}

/**
 * Монтирование и две перерисовки с новыми пропсами. Отдельной функцией: её
 * кадр к подсчёту уже снят, и временных значений с первым маркером на стеке
 * нет.
 */
function renderThrice(view: (Marker: TMarkerClass) => ReactElement): void {
	const { render } = mount(view(FirstRenderMarker))

	render(view(LaterRenderMarker))
	render(view(LaterRenderMarker))
}

describe('пропсы первого рендера после двух перерисовок недостижимы', () => {
	it('без пересборки', () => {
		renderThrice(harness)

		// Подсчёт видит маркеры теста: пропсы текущего рендера живы
		expect(queryObjects(LaterRenderMarker, { format: 'count' })).toBeGreaterThan(0)
		expect(queryObjects(FirstRenderMarker, { format: 'count' })).toBe(0)
	})

	it('StrictMode: пересобранная сборка', () => {
		renderThrice(strict)

		expect(queryObjects(LaterRenderMarker, { format: 'count' })).toBeGreaterThan(0)
		expect(queryObjects(FirstRenderMarker, { format: 'count' })).toBe(0)
	})
})
