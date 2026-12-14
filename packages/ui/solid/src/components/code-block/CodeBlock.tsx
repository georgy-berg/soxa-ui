import { Show, For, type JSX } from 'solid-js'
import type { ICodeBlockLine, TDatasetAttributes } from '@soxa-ui/core'
import {
	Root,
	createRootProps,
	createPartProps,
	renderSlot,
	clickAction,
	roleIcon,
	resolveSlot,
} from '../../adapter'
import { Tabs, TabsContent } from '../tabs'
import { Button } from '../button'
import { Icon } from '../icon'
import { setupCodeBlock } from './setup.component'
import type { CodeBlockProps } from './base.component'

const COPY_ICON = roleIcon('copy')

export function CodeBlock(props: CodeBlockProps): JSX.Element {
	return renderCodeBlock(setupCodeBlock(props), props)
}

export type TCodeBlockBinding = Pick<
	ReturnType<typeof setupCodeBlock>,
	'state' | 'forwardProps' | 'ctrl' | 'ref'
>

export function renderCodeBlock(binding: TCodeBlockBinding, props: CodeBlockProps): JSX.Element {
	const state = binding.state
	const root = createRootProps(() => ({
		state,
		sets: [state.attrs, state.aria, state.dataset],
		forward: binding.forwardProps(),
	}))
	const copy = clickAction(() => binding.ctrl.copy())
	const copyContent = resolveSlot(
		() => props.copy,
		() => ({}),
	)
	const copyButton = () => (
		<Show when={state.copyable}>
			<Button
				tag="button"
				type="button"
				embedded="code-block.copy"
				class="so-code-block__copy"
				size={state.size}
				aria-label={state.names_copy}
				ctrl={binding.ctrl.copyButton}
				ref={copy}
			>
				{copyContent() ?? (
					<Icon embedded="code-block.copy-icon" tag={COPY_ICON} size={state.size} />
				)}
			</Button>
		</Show>
	)

	const pre = (
		lines: () => readonly ICodeBlockLine[],
		dataset: () => TDatasetAttributes | undefined,
	) => {
		const codeAttrs = createPartProps(dataset)
		const preAttrs = createPartProps(() => ({ ...state.contentAttrs, ...state.contentAria }))
		return (
			<pre
				class="so-code-block__pre"

				role="region"
				{...preAttrs()}

				style={state.contentStyle}
			>
				<code class="so-code-block__code" {...codeAttrs()}>
					<For each={lines()}>
						{(line) => {
							const lineAttrs = createPartProps(() => line.dataset)
							return (
								<span class="so-code-block__line" {...lineAttrs()}>
									<Show when={state.lineNumbers}>
										<span class="so-code-block__gutter" aria-hidden="true">
											{line.number}
										</span>
									</Show>
									<span class="so-code-block__text">
										<For each={line.tokens} fallback={line.text}>
											{(token) => {
												const tokenAttrs = createPartProps(
													() => token.dataset,
												)
												return <span {...tokenAttrs()}>{token.text}</span>
											}}
										</For>
									</span>
								</span>
							)
						}}
					</For>
				</code>
			</pre>
		)
	}

	return (
		<Show when={state.rendered}>
			<Root tag={state.tag} attributes={root} ref={binding.ref}>
				<Show when={state.displayTitle && !state.tabbed}>
					<div class="so-code-block__header">
						{renderSlot(props['title-icon'])}
						<span class="so-code-block__title">{state.displayTitle}</span>
						{copyButton()}
					</div>
				</Show>
				<Show
					when={state.tabbed}
					fallback={
						<div class="so-code-block__content">
							{pre(
								() => state.lines ?? [],
								() => state.codeDataset,
							)}
							<Show when={!state.displayTitle}>{copyButton()}</Show>
						</div>
					}
				>
					<Tabs
						ctrl={binding.ctrl.tabs}
						engine={binding.ctrl.engine}
						trailing={
							<>
								<Show when={state.displayTitle}>
									{renderSlot(props['title-icon'])}
									<span class="so-code-block__title">{state.displayTitle}</span>
								</Show>
								{copyButton()}
							</>
						}
						embedded="code-block.tabs"
						class="so-code-block__tabs"
						content={
							<For each={state.panels}>
								{(panel) => (
									<TabsContent
										value={panel.value}
										embedded="code-block.panel"
										class="so-code-block__content"
									>
										{pre(
											() => panel.lines,
											() => panel.dataset,
										)}
									</TabsContent>
								)}
							</For>
						}
					/>
				</Show>

				<span
					class="so-code-block__status"
					role="status"
					aria-live="polite"
					aria-atomic="true"
				>
					{state.names_message}
				</span>
			</Root>
		</Show>
	)
}
