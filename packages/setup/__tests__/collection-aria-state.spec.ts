import { describe, expect, it, vi } from 'vitest'
import { TComponentView } from '@soxa-ui/core'
import { TPluginMount } from '@soxa-ui/plugins'
import { collectionState, ComponentViewDescriptor, createAdapterContext } from '@soxa-ui/setup'
import { CallbackProfile } from './helpers'
import { TCollectionAriaState } from '../content/extensions/collection/aria-state.class'

describe('collection state', () => {
	it('keeps getter values in descriptors and ignores inherited values', () => {
		const view = collectionState(
			{
				get name() {
					return 'owner'
				},
			},
			{ name: 'facade' },
		)

		expect(Object.getOwnPropertyDescriptor(view, 'name')?.value).toBe('owner')
		expect(Object.hasOwn(view, 'toString')).toBe(false)
	})

	it('reads owner, facade and outer facade in order, even after reset or deletion', () => {
		const owner: { value?: string } = { value: undefined }
		const facade: { value?: string } = { value: 'facade' }
		const outer = Object.freeze({ value: 'outer', label: 'title' })
		const state = collectionState(owner, facade, outer)

		expect('value' in state).toBe(true)
		expect(state.value).toBeUndefined()
		owner.value = 'owner'
		expect(state.value).toBe('owner')
		delete owner.value
		expect(state.value).toBe('facade')
		delete facade.value
		expect({ ...state }).toEqual(outer)
		expect(Reflect.set(state, 'value', 'attempt')).toBe(false)
		expect(Reflect.deleteProperty(state, 'label')).toBe(false)
		expect('toString' in state).toBe(false)
	})
})

describe('prepared mount state', () => {
	function prepared() {
		const ctrl = new TComponentView()
		ctrl.aria.add('aria-label', 'External label')
		const aria = ctrl.aria.toObject()
		const context = createAdapterContext(ComponentViewDescriptor(), { ctrl })
		const state = context.connect(CallbackProfile).state
		const mount = new TPluginMount()
		mount.patch('aria', { id: 'declared-tab', 'aria-controls': 'declared-panel' })
		const port = new TCollectionAriaState(state, mount)

		return { ctrl, aria, context, state, mount, port }
	}

	it('keeps one immutable snapshot per model and patch revision', () => {
		const { context, port, mount, state } = prepared()
		const first = port.getSnapshot()

		expect(port.getSnapshot()).toBe(first)
		mount.patch('aria', { id: 'new-id' })
		const changed = port.getSnapshot()

		expect(changed).not.toBe(first)
		expect(port.getSnapshot()).toBe(changed)
		expect(first.aria).toHaveProperty('id', 'declared-tab')
		expect(changed.aria).toHaveProperty('id', 'new-id')

		mount.accept()
		expect(port.getSnapshot()).toBe(state.getSnapshot())
		context.destroy()
	})

	it('preserves the prepared reference only for matching accepted attributes', () => {
		const { ctrl, context, mount, port, state } = prepared()
		const first = port.getSnapshot()

		ctrl.aria.add('id', 'declared-tab')
		ctrl.aria.add('aria-controls', 'declared-panel')
		mount.accept()
		const release = port.subscribe(vi.fn(), vi.fn())

		expect(port.getSnapshot()).toBe(first)
		expect(port.getSnapshot()).toBe(first)
		ctrl.aria.add('aria-label', 'Changed')
		expect(port.getSnapshot()).toBe(state.getSnapshot())
		expect(port.getSnapshot()).not.toBe(first)

		release()
		context.destroy()
	})

	it('renders the patches over the model without writing or subscribing to it', () => {
		const { ctrl, aria, context, port } = prepared()
		const listen = vi.spyOn(ctrl.events, 'listen')

		expect(port.getSnapshot().aria).toEqual({
			...aria,
			id: 'declared-tab',
			'aria-controls': 'declared-panel',
		})
		expect(ctrl.aria.toObject()).toEqual(aria)
		expect(listen).not.toHaveBeenCalled()

		context.destroy()

		expect(ctrl.aria.toObject()).toEqual(aria)
	})

	it('patches only fields the state has: a facade shares the mount with its component', () => {
		const { context, mount, port } = prepared()

		mount.patch('closeAria', { 'aria-label': 'Close' })

		expect(port.getSnapshot()).not.toHaveProperty('closeAria')

		context.destroy()
	})

	it('passes model changes through the patches and reads the model itself once accepted', () => {
		const { ctrl, context, state, mount, port } = prepared()
		const listener = vi.fn()
		const accepted = vi.fn()
		const release = port.subscribe(listener, accepted)

		expect(accepted).not.toHaveBeenCalled()

		ctrl.aria.add('aria-label', 'Updated external label')
		expect(listener).toHaveBeenLastCalledWith('aria', {
			'aria-label': 'Updated external label',
			id: 'declared-tab',
			'aria-controls': 'declared-panel',
		})

		listener.mockClear()
		mount.accept()

		// The patched field is announced again: the model may already hold what the mount wrote
		expect(accepted).toHaveBeenCalledExactlyOnceWith(state)
		expect(listener).toHaveBeenCalledExactlyOnceWith('aria', state.getSnapshot().aria)
		expect(port.getSnapshot()).toBe(state.getSnapshot())

		ctrl.aria.add('aria-label', 'Accepted label')
		expect(listener).toHaveBeenLastCalledWith('aria', state.getSnapshot().aria)

		release()
		listener.mockClear()
		ctrl.aria.add('aria-label', 'After release')

		expect(listener).not.toHaveBeenCalled()

		context.destroy()
	})

	it('announces nothing at acceptance to a released subscriber', () => {
		const { context, mount, port } = prepared()
		const listener = vi.fn()

		// Subscribing hands over every value at once
		port.subscribe(listener)()
		listener.mockClear()
		mount.accept()

		expect(listener).not.toHaveBeenCalled()

		context.destroy()
	})

	it('subscribes the listener directly when the mount is already accepted', () => {
		const { context, state, mount, port } = prepared()
		const subscribe = vi.spyOn(state, 'subscribe')
		const listener = vi.fn()
		const accepted = vi.fn()

		mount.accept()
		const release = port.subscribe(listener, accepted)

		expect(accepted).toHaveBeenCalledExactlyOnceWith(state)
		expect(subscribe).toHaveBeenCalledExactlyOnceWith(listener)

		release()
		context.destroy()
	})
})
