import { batchOf, plainOf, type TCollectionEngine } from '@soxa-ui/core'
import type { TElementPlugin } from '../element'

/** Keyed moves keep the item and its binding alive. Only markup owns its DOM order. */
export class TMarkupOrder {
	private readonly _roots = new Map<object, TElementPlugin>()
	private _observer?: MutationObserver
	private _scheduled = false

	constructor(
		private readonly _engine: TCollectionEngine<any, any>,
		private readonly _owner: TElementPlugin,
	) {
		_owner.events.on('bind', this._schedule)
	}

	add(item: object, root: TElementPlugin): () => void {
		this._roots.get(item)?.events.off('bind', this._schedule)
		this._roots.set(item, root)
		root.events.on('bind', this._schedule)
		if (root.element) this._schedule()

		return () => {
			if (this._roots.get(item) !== root) return

			root.events.off('bind', this._schedule)
			this._roots.delete(item)
			this._schedule()
		}
	}

	destroy(): void {
		this._owner.events.off('bind', this._schedule)
		this._observer?.disconnect()
		for (const root of this._roots.values()) root.events.off('bind', this._schedule)
		this._roots.clear()
	}

	// Bind can precede insertion. Inspect the final tree once for the whole mount.
	private readonly _schedule = (): void => {
		if (this._scheduled) return

		this._scheduled = true
		queueMicrotask(() => {
			this._scheduled = false
			this._sync()
		})
	}

	private readonly _onMutation = (records: MutationRecord[]): void => {
		for (const record of records) {
			for (const node of record.addedNodes) {
				if (node.nodeType !== Node.ELEMENT_NODE) continue

				for (const root of this._roots.values()) {
					if (root.element && node.contains(root.element)) return this._sync()
				}
			}
		}
	}

	private _sync(): void {
		this._observer?.disconnect()

		const owner = this._owner.element
		if (!owner || this._roots.size < 2) return

		const batch = batchOf<object>(this._engine)
		const plain = plainOf<object>(this._engine)
		if (!batch || !plain) return

		let items = batch.items
		const entries: { item: object; node: Element; index: number }[] = []
		items.forEach((item, index) => {
			const node = this._roots.get(item)?.element
			// A teleported member keeps its logical position at the anchor.
			if (node && owner.contains(node)) entries.push({ item, node, index })
		})
		if (entries.length < 2) return

		// Include moves of wrappers, ignoring label changes inside an item.
		this._observer ??= new MutationObserver(this._onMutation)
		this._observer.observe(owner, { childList: true, subtree: true })

		const ordered = entries.slice().sort((a, b) => {
			if (a.node === b.node) return 0

			return a.node.compareDocumentPosition(b.node) & Node.DOCUMENT_POSITION_FOLLOWING
				? -1
				: 1
		})
		if (ordered.every((entry, index) => entry === entries[index])) return

		this._engine.batch(() => {
			for (const [position, { item }] of ordered.entries()) {
				const index = entries[position].index
				if (items[index] === item) continue

				// Exchange only markup positions. Data and unmounted items keep their slots.
				const from = items.indexOf(item)
				const displaced = items[index]
				plain.move(item, index)
				items = batch.items
				if (items[index] !== item) break
				if (from > index + 1) {
					plain.move(displaced, from)
					items = batch.items
					if (items[from] !== displaced) break
				}
			}
		})
	}
}
