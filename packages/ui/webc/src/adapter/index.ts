export { createWebcAdapterContext } from './common/createWebcAdapterContext'
export { drawRoleIcon, roleIcon } from './common/icon'
export * from './template'
export {
	useAdapter,
	useCollectionAdapter,
	joinBindings,
	type TBinding,
	type TUpdateListener,
} from './runtime/useAdapter'
export {
	ElementBase,
	type IElementSpec,
	type TElementClassOf,
	type TElementOf,
	type TElementType,
} from './runtime/element.base'
export type { TRootSpec } from './runtime/root'
export { defineElement } from './runtime/defineElement'
// Контекст места и лифт — механика адаптера, наружу пакета не выходят
export * from './locale'
export { isToastRender } from './toasts/toastsOf'
