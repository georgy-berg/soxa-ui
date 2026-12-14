/**
 * Типы обмена: описание участника, маршрут события, слушатели ячейки, состояния и событий.
 */

import type { TActionEvent } from '@soxa-ui/core'
import type { TName, TPropSpec } from '../../define'
import type { TLine } from './line.class'

export type TSame<T> = (a: T, b: T) => boolean

export type TCellListener<T> = (value: T) => void

/** Слушатель состояния: имя свойства во фреймворке и его новое значение. */
export type TStateListener = (name: string, value: unknown) => void

/** Снимок всего состояния: неизменяемый, тот же объект, пока ни одно значение не сменилось. */
export type TStateSnapshot = Readonly<Record<string, unknown>>

/** Приёмник событий: имя во фреймворке и аргументы события ядра. */
export type TEventSink = (name: string, args: readonly unknown[]) => void

export type TRequestArgs = readonly [TActionEvent, ...unknown[]]

/** Listener of the exchange's updates: where an update begins and where it ends (`TUpdatePort`). */
export interface IUpdateListener {
	begin(): void
	end(): void
}

/**
 * Описание участника: что владелец объявляет наружу. Свойство типа, а не
 * монтирования — одно на дескриптор, определение плагина или контракт, и по
 * нему таблица маршрутов строится один раз на все монтирования.
 */
export interface IMemberSpec {
	readonly props: readonly TPropSpec[]
	/** Explicit public events of this participant; property triggers stay internal. */
	readonly events: readonly TName[]
}

/** Модель, которая уходит следом за событием: линия свойства и имя события привязки. */
export interface IModelRoute {
	/** Линия свойства, чьё новое значение уходит с моделью. */
	readonly line: TLine
	/** Имя события привязки во фреймворке: `update:text`. */
	readonly name: string
}

/** Что обмен делает с событием участника. */
export interface IRoute {
	/** Значения состояния, для чьих свойств событие — триггер: индексы в состоянии обмена. */
	readonly cells: readonly number[]
	/** Имя события во фреймворке — если участник его публикует. */
	readonly event?: string
	/** Model updates driven by property triggers, even when the source event is internal. */
	readonly models: readonly IModelRoute[]
}

/** Слушатель всех событий шины: сырое имя и аргументы. */
export type TBusListener = (event: string, args: readonly unknown[]) => void

/**
 * Нетипизированный вид шины владельца: имена событий слой знает строками из
 * дескриптора. Обмену хватает слушателя всех событий — подписок на имена у
 * него нет. Снимается слушатель по ссылке, как `off` снимает `on`.
 */
export interface IBus {
	listen(listener: TBusListener): void
	unlisten(listener: TBusListener): void
}
