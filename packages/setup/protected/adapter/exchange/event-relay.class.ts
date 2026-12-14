/**
 * TEventRelay delivers explicit public events and model updates after state refresh.
 * Models are delivered even when their source trigger is internal.
 */

import type { TTap } from './tap.class'
import type { IRoute, TEventSink, TRequestArgs } from './types'

type TRequestSink = (name: string, args: TRequestArgs) => void
type TRecipient = { notify: TEventSink; request: TRequestSink }

export class TEventRelay {
	/** Приёмники — пока есть хоть один. Список не правится на месте: событие обходит тот, что застало. */
	private _sinks?: readonly TRecipient[]

	/**
	 * @param _owners владельцы участников монтирования — у них модели читают новое значение
	 * @param _tap слушатель участников, общий с состоянием обмена
	 */
	constructor(
		private readonly _owners: readonly object[],
		private readonly _tap: TTap,
	) {}

	/** Requests need an immediate answer, even when the recipient defers notifications. */
	listen(notify: TEventSink, request: TRequestSink = notify): () => void {
		const sink = { notify, request }

		if (this._sinks === undefined) this._tap.hold()

		// Литерал, а не спред в пустой список: у массива, собранного по элементу,
		// запас под рост, а приёмник у обмена обычно один
		this._sinks = this._sinks ? [...this._sinks, sink] : [sink]

		return () => {
			const sinks = this._sinks
			const index = sinks?.indexOf(sink) ?? -1

			if (sinks === undefined || index === -1) return

			this._sinks =
				sinks.length === 1
					? undefined
					: [...sinks.slice(0, index), ...sinks.slice(index + 1)]

			if (this._sinks === undefined) this._tap.release()
		}
	}

	/** Deliver an explicit public event and model updates independently, after refreshing state. */
	publish(route: IRoute, args: readonly unknown[]): void {
		this._notify(this._sinks, route, args)
	}

	/** Deliver a cancelable action immediately. Its model updates remain notifications. */
	request(route: IRoute, args: TRequestArgs): void {
		if (!this._sinks) return

		for (const { notify, request } of this._sinks) {
			if (route.event !== undefined) request(route.event, args)
			this._models(route, notify)
		}
	}

	/**
	 * Событие случилось, а отдать его обмен должен позже (`TExchange`, чужая
	 * сборка): доставка — тем приёмникам, что слушали в момент события. Приёмник,
	 * снятый до доставки, событие получает — оно случилось при нём; пришедший
	 * после — нет: для него это начальное состояние. Список не правится на
	 * месте, поэтому запомнить его — запомнить ссылку.
	 */
	later(route: IRoute, args: readonly unknown[]): () => void {
		const sinks = this._sinks

		return () => this._notify(sinks, route, args)
	}

	private _notify(
		sinks: readonly TRecipient[] | undefined,
		route: IRoute,
		args: readonly unknown[],
	): void {
		if (!sinks) return

		for (const { notify } of sinks) {
			if (route.event !== undefined) notify(route.event, args)
			this._models(route, notify)
		}
	}

	private _models(route: IRoute, notify: TEventSink): void {
		for (const model of route.models) notify(model.name, [model.line.read(this._owners)])
	}
}
