import { Show, For, type Accessor, type JSX } from 'solid-js'
import { requestPaginationPage, submitPaginationPage } from '@soxa-ui/plugins'
import type { DescriptorSlots, PopoverDescriptor } from '@soxa-ui/setup'
import type { IPaginationItem, TPaginationCell, TPaginationPickerView } from '@soxa-ui/core'
import {
	Elevate,
	Root,
	clickAction,
	createRootProps,
	relaySlot,
	resolveSlot,
	roleIcon,
} from '../../adapter'
import { Button } from '../button'
import { Icon } from '../icon'
import { Input } from '../input'
import { Popover } from '../popover'
import { PaginationItem } from './item'
import { setupPagination } from './setup.component'
import type { PaginationProps } from './base.component'

/** Одна иконка на обе стрелки: роли «влево» нет, стрелку «назад» зеркалит тема. */
const ARROW = roleIcon('arrowRight')

/** Страница места окна; у пропуска страницы нет. */
function pageOf(cell: TPaginationCell): IPaginationItem | undefined {
	return cell.kind === 'item' ? cell.item : undefined
}

/** Пагинация: стрелка «назад», список страниц и пропусков, стрелка «вперёд». */
export function Pagination(props: PaginationProps): JSX.Element {
	return renderPagination(setupPagination(props), props)
}

export type TPaginationBinding = Pick<
	ReturnType<typeof setupPagination>,
	'ref' | 'forwardProps' | 'state' | 'layer' | 'ctrl'
>

export function renderPagination(binding: TPaginationBinding, props: PaginationProps): JSX.Element {
	const state = binding.state
	const cells = () => state.cells ?? []
	const ctrl = binding.ctrl
	const prev = clickAction(() => ctrl.prev())
	const next = clickAction(() => ctrl.next())
	const root = createRootProps(() => ({
		state,
		sets: [state.attrs, state.aria, state.dataset],
		forward: binding.forwardProps(),
	}))

	function pickerOf(entry: TPaginationCell): TPaginationPickerView | undefined {
		return entry.kind === 'ellipsis' ? entry.picker : undefined
	}

	function ellipsis(entry: Accessor<TPaginationCell>): JSX.Element {
		return (
			<li class="so-pagination__ellipsis">
				<Show when={pickerOf(entry())} fallback="…">
					{(picker) => (
						<Picker
							picker={picker()}
							size={state.size}
							variant={state.variant}
							disabled={state.disabled}
						/>
					)}
				</Show>
			</li>
		)
	}

	function cell(entry: Accessor<TPaginationCell>): JSX.Element {
		return (
			<Show when={pageOf(entry())} fallback={ellipsis(entry)}>
				{(page) => (
					<PaginationItem ctrl={page()}>
						{relaySlot(props.item, { item: page() })}
					</PaginationItem>
				)}
			</Show>
		)
	}

	/** Содержимое корня — под слоем лифта пагинации: зовёт его `Elevate`, внутри себя. */
	function content(): JSX.Element {
		const prevIcon = resolveSlot(
			() => props['prev-icon'],
			() => ({}),
		)
		const nextIcon = resolveSlot(
			() => props['next-icon'],
			() => ({}),
		)

		return (
			<>
				<Button
					embedded="pagination.prev"
					type="button"
					class="so-pagination__prev"
					size={state.size}
					variant={state.variant}
					disabled={state.prevDisabled}
					{...state.prevAria}
					ref={prev}
				>
					{prevIcon() ?? (
						<Icon embedded="pagination.prev-icon" tag={ARROW} size={state.size} />
					)}
				</Button>
				<ol class="so-pagination__list">
					<For each={cells().map((entry) => entry.key)}>
						{(_, index) => cell(() => cells()[index()])}
					</For>
				</ol>
				<Button
					embedded="pagination.next"
					type="button"
					class="so-pagination__next"
					size={state.size}
					variant={state.variant}
					disabled={state.nextDisabled}
					{...state.nextAria}
					ref={next}
				>
					{nextIcon() ?? (
						<Icon embedded="pagination.next-icon" tag={ARROW} size={state.size} />
					)}
				</Button>
			</>
		)
	}

	return (
		<Show when={state.rendered}>
			<Root tag={state.tag} attributes={root} ref={binding.ref}>
				<Elevate layer={binding.layer}>{content()}</Elevate>
			</Root>
		</Show>
	)
}

type TTriggerScope = DescriptorSlots<typeof PopoverDescriptor>['trigger']

function Picker(
	props: Pick<PaginationProps, 'size' | 'variant' | 'disabled'> & {
		picker: TPaginationPickerView
	},
): JSX.Element {
	const picker = () => props.picker
	const prev = clickAction(() => picker().prev())
	const next = clickAction(() => picker().next())
	const jump = clickAction(requestPaginationPage)

	return (
		<Popover
			embedded="pagination.picker"
			ctrl={picker().popover}
			aria_label={picker().name}
			trigger={({ triggerAria, triggerDataset }: TTriggerScope) => (
				<Button
					embedded="pagination.ellipsis"
					type="button"
					class="so-pagination__ellipsis-trigger"
					size={props.size}
					variant={props.variant}
					disabled={props.disabled}
					aria_label={picker().name}
					{...triggerAria}
					{...triggerDataset}
				>
					…
				</Button>
			)}
		>
			<div class="so-pagination__picker">
				<div class="so-pagination__picker-heading">
					<span>{picker().labels.hiddenPages}</span>
					<span aria-live="polite" aria-atomic="true">
						{picker().range}
					</span>
				</div>
				<div class="so-pagination__picker-pages">
					<For each={picker().pages.map((page) => page.position)}>
						{(_, index) => {
							const page = () => picker().pages[index()]
							return (
								<Button
									embedded="pagination.picker-page"
									type="button"
									class="so-pagination__picker-page"
									{...page().aria}
									{...page().dataset}
									ref={clickAction(() => picker().choose(page().position))}
								>
									{page().text}
								</Button>
							)
						}}
					</For>
				</div>
				<Show when={picker().paged}>
					<div class="so-pagination__picker-arrows">
						<Button
							embedded="pagination.picker-prev"
							type="button"
							class="so-pagination__picker-prev"
							{...picker().prevButton.aria}
							{...picker().prevButton.dataset}
							ref={prev}
						>
							<Icon embedded="pagination.picker-prev-icon" tag={ARROW} />
						</Button>
						<Button
							embedded="pagination.picker-next"
							type="button"
							class="so-pagination__picker-next"
							{...picker().nextButton.aria}
							{...picker().nextButton.dataset}
							ref={next}
						>
							<Icon embedded="pagination.picker-next-icon" tag={ARROW} />
						</Button>
					</div>
				</Show>
				<form
					class="so-pagination__picker-jump"
					on:submit={(event) => submitPaginationPage(event, picker())}
				>
					<span class="so-pagination__picker-jump-label" aria-hidden="true">
						{picker().labels.jumpLabel}
					</span>
					<Input
						embedded="pagination.picker-input"
						class="so-pagination__picker-field"
						name="page"
						size="sm"
						inputmode="numeric"
						type="number"
						aria_label={picker().labels.jump}
					/>
					<Button
						embedded="pagination.picker-go"
						type="button"
						class="so-pagination__picker-go"
						ref={jump}
						aria_label={picker().labels.jump}
					>
						<Icon embedded="pagination.picker-go-icon" tag={ARROW} />
					</Button>
				</form>
			</div>
		</Popover>
	)
}
