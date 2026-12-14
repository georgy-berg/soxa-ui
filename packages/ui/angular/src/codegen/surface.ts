import { TSurface, type IComponentDescriptor } from '@soxa-ui/setup'
import { AngularProfile } from '../adapter/common/profile'

/** One descriptor projection for generated Angular metadata and the API catalogue. */
export function surfaceOf(descriptor: IComponentDescriptor) {
	const { exportProps, events, props } = TSurface.of(descriptor, AngularProfile)

	return {
		// The base owns ctrl. The actual host element determines its tag.
		inputs: Object.entries(exportProps)
			.filter(([name]) => name !== 'ctrl' && name !== 'tag')
			.map(([name, prop]) => [name, prop.type === Boolean] as const),
		outputs: events.map((event) => [event.exportName, event.name.getName()] as const),
		models: props.flatMap((prop) =>
			prop.model === undefined ? [] : [[prop.model, prop.exportName] as const],
		),
	}
}
