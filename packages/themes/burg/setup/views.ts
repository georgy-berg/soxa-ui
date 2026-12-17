/** Theme-owned view values. Import this optional catalogue only when enumerating views. */
const button = ['filled', 'outlined', 'plain', 'none'] as const
const toasts = ['soft', 'outlined', 'filled'] as const

export const views = {
	accordion: ['filled', 'outlined', 'plain', 'none'],
	alert: ['soft', 'outlined', 'filled'],
	backdrop: ['dim', 'blur', 'none'],
	badge: ['filled', 'outlined'],
	button,
	'check-box': ['filled', 'outlined', 'plain'],
	'list-box': ['filled', 'outlined', 'plain', 'none'],
	'radio-group': ['dot', 'ring'],
	splitter: ['line', 'ribs', 'rails', 'none'],
	tabs: ['line', 'contained', 'outline'],
	tags: ['filled', 'outlined', 'plain', 'none'],
	toasts,
	'toggle-button': button,
	'button-group': button,
	'menu-button': button,
	'toggle-group': button,
	'item-row': button,
	'toasts-item': toasts,
} as const
