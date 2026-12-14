/**
 * Contracts of the collection extensions: the instance each is installed on, and its options.
 */

import type { TCollectionEngine, TItemContext } from '@soxa-ui/core'
import type { TInstanceContext } from '../../../protected/adapter/context'
import type { TElevatorFactory } from '../../../protected/adapter/elevator'

/**
 * The instance `TCollectionExtension` is installed on: the facade that owns
 * the collection. Acceptance binds the owner to the engine, destruction
 * releases it.
 */
export type TCollectionOwner = {
	readonly engine: TCollectionEngine<any, any>
	bindOwner(): void
	releaseOwner(): void
	/** Owners with a replacement policy may wait for the other members' inputs. */
	removeMarkup?(item: object, defer: (effect: () => void) => void): void
}

export interface ICollectionExtensionOptions {
	elevator: TElevatorFactory
}

export type TCollectionAdapterExtension<TInstance extends TCollectionOwner = TCollectionOwner> = (
	context: TInstanceContext<TInstance>,
	elevator: TElevatorFactory,
) => void

export interface ICollectionAdapterSetupOptions<
	TInstance extends TCollectionOwner = TCollectionOwner,
> {
	readonly extensions?: readonly TCollectionAdapterExtension<TInstance>[]
}

/**
 * The instance `TCollectionItemExtension` is installed on: the item facade,
 * which takes the item context for the mount and lets it go at the end.
 */
export type TCollectionItemFacade = {
	setContext(context: TItemContext<any, any>): void
	clearContext(): void
}

/** A context the collection detaches with itself (`TCollectionMembers`). */
export interface IDetachable {
	detach(): void
}

/**
 * The own adapter context of a collection member, of its own descriptor, not
 * of the facade: its instance is the collection's item, and the collection
 * detaches it with itself.
 */
export type TMemberAdapter<TInstance extends object = object> = Pick<
	TInstanceContext<TInstance>,
	'instance' | 'detach'
>

export interface ICollectionItemExtensionOptions {
	adapter: TMemberAdapter
	elevator: TElevatorFactory
}

/** A declared key belongs to the first source, even while its value is undefined. */
export type TJoinedState<TOwner extends object, TFacade extends object> = TOwner &
	Omit<TFacade, keyof TOwner>
