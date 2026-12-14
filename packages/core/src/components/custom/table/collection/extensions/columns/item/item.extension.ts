import { TBaseItemExtension } from '../../../../../../base/collection'
import { toText } from '../../../../../../../common/utility/to-text'
import type { ITableRow } from '../../../../row/types'
import type {
	ITableColumnsExtension,
	ITableColumnsItemExtension,
	TTableCell,
	TTableColumnsItemEvents,
} from '../types'

/**
 * Each read projects the visible columns in order. Only the first visible
 * row header carries the row's ARIA id. Reuse unchanged, immutable cells so
 * the exchange can compare a row by identity, including on subscription.
 */
export class TTableColumnsItemExtension<TRow extends ITableRow = ITableRow>
	extends TBaseItemExtension<TRow, ITableColumnsExtension<TRow>, TTableColumnsItemEvents>
	implements ITableColumnsItemExtension<TRow>
{
	private _cells?: { field: string; cell: TTableCell }[]

	constructor(row: TRow, parent: ITableColumnsExtension<TRow>) {
		super(row, parent)

		this.events.relay(parent.events, ['change:cells'])
		this.events.relay(row.events, [
			// A slot may read any field through row.data, including hidden columns.
			{
				from: 'change:data',
				as: 'change:cells',
				then: () => {
					this._cells = undefined
				},
			},
			{ from: 'change:headerAria', as: 'change:cells' },
		])
	}

	get cells(): TTableCell[] {
		const data = this._item.data
		const columns = this._parent.shownColumns
		const header = columns.find((column) => column.rowHeader)
		const previous = this._cells

		const cells = columns.map((column, index) => {
			const value: unknown = data === undefined ? undefined : Reflect.get(data, column.field)
			const text = toText(value)
			const aria = column === header ? this._item.headerAria.toObject() : {}
			const entry = previous?.[index]
			const cell = entry?.cell

			if (
				// A slot can read the field even when both lookups return the same value.
				entry?.field === column.field &&
				cell?.column === column &&
				Object.is(cell.value, value) &&
				cell.text === text &&
				cell.rowHeader === column.rowHeader &&
				cell.dataset['data-align'] === column.align &&
				Object.keys(cell.aria).length === Object.keys(aria).length &&
				Object.entries(aria).every(([key, value]) => cell.aria[key] === value)
			)
				return entry

			return {
				field: column.field,
				cell: Object.freeze({
					column,
					value,
					text,
					rowHeader: column.rowHeader,
					aria: Object.freeze(aria),
					dataset: Object.freeze({ 'data-align': column.align }),
				}),
			}
		})

		this._cells = cells

		return cells.map(({ cell }) => cell)
	}

	get rowHeaderId(): string | undefined {
		return this._parent.shownColumns.some((column) => column.rowHeader)
			? this._item.headerAria.get('id')
			: undefined
	}
}
