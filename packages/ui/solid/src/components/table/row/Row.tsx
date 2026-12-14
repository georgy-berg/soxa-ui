import { Show, type JSX } from 'solid-js'
import { Root, createPartNode, createRootProps } from '../../../adapter'
import { CheckBox } from '../../check-box'
import { TableRowCells } from './Cells'
import { setupTableRow } from './setup.component'
import type { TableRowProps } from './base.component'

/**
 * Строка таблицы — `tr`, её рисует таблица по записи `drawn`. Чекбокс строки держит
 * таблица; берётся он только в ячейке выбора: геттер item-адаптера его создаёт.
 */
export function TableRow(props: TableRowProps): JSX.Element {
	return renderTableRow(setupTableRow(props), props)
}

/** What the table row markup needs from its binding. */
export type TTableRowBinding = Pick<
	ReturnType<typeof setupTableRow>,
	'ref' | 'forwardProps' | 'state' | 'context' | 'ctrl'
>

/** Table row markup over its binding. */
export function renderTableRow(binding: TTableRowBinding, props: TableRowProps): JSX.Element {
	const state = binding.state
	const context = binding.context
	const root = createRootProps(() => ({
		state,
		sets: [state.attrs, state.aria, state.dataset],
		forward: binding.forwardProps(),
	}))

	return (
		<Show when={state.rendered}>
			<Root tag={state.tag} attributes={root} ref={binding.ref}>
				<Show when={state.selecting}>
					{createPartNode(
						'td',
						() => ({ class: 'so-table-row__select', ...state.cellAria }),
						() => (
							<CheckBox
								embedded="table.select"
								ctrl={context?.adapters.table.checkBox}
								aria_labelledBy={state.rowHeaderId}
							/>
						),
					)}
				</Show>
				<TableRowCells
					row={binding.ctrl}
					cells={state.cells}
					cellAria={state.cellAria}
					cell={props.cell}
				/>
			</Root>
		</Show>
	)
}
