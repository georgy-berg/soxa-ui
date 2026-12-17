/** Theme-owned view values. Import this optional catalogue only when enumerating views. */
const button = ['filled', 'plain', 'outlined', 'none'] as const
const toasts = ['outlined', 'filled', 'soft'] as const

export const views = {
	accordion: ['filled', 'plain', 'outlined', 'none'],
	alert: ['outlined', 'soft', 'filled'],
	backdrop: ['none', 'dim', 'blur'],
	badge: ['filled', 'outlined'],
	button,
	'check-box': ['outlined', 'filled', 'plain'],
	'list-box': ['filled', 'plain', 'outlined', 'none'],
	'radio-group': ['dot', 'ring'],
	splitter: ['line', 'ribs', 'rails', 'none'],
	tabs: ['line', 'contained', 'outline'],
	tags: ['filled', 'plain', 'outlined', 'none'],
	toasts,
	'toggle-button': button,
	'button-group': button,
	'menu-button': button,
	'toggle-group': button,
	'item-row': button,
	'toasts-item': toasts,
} as const
