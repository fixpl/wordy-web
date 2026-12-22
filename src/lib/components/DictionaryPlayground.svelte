<script lang="ts">
	import { SAMPLE_DICTIONARY_ENTRIES } from '$lib/content/siteContent';

	let selectedId = $state(SAMPLE_DICTIONARY_ENTRIES[0].id);
	let slowMode = $state(false);
	let speakingTarget = $state<'word' | 'example' | null>(null);

	const entry = $derived(
		SAMPLE_DICTIONARY_ENTRIES.find((item) => item.id === selectedId) ?? SAMPLE_DICTIONARY_ENTRIES[0]
	);

	function speak(text: string, target: 'word' | 'example') {
		if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
		window.speechSynthesis.cancel();
		const utterance = new SpeechSynthesisUtterance(text);
		utterance.lang = 'en-US';
		utterance.rate = slowMode ? 0.72 : 0.96;
		speakingTarget = target;
		utterance.onend = () => {
			speakingTarget = null;
		};
		utterance.onerror = () => {
			speakingTarget = null;
		};
		window.speechSynthesis.speak(utterance);
	}
</script>

<div class="playground">
	<div class="query-tabs" role="tablist" aria-label="사전 미리보기 단어 선택">
		{#each SAMPLE_DICTIONARY_ENTRIES as item (item.id)}
			<button
				type="button"
				role="tab"
				aria-selected={item.id === selectedId}
				class={['query-tab', item.id === selectedId && 'active']}
				onclick={() => (selectedId = item.id)}
			>
				{item.queryLabel}
			</button>
		{/each}
	</div>

	<div class="entry-sheet" role="tabpanel">
		<div class="entry-head">
			<div>
				<div class="entry-word-row">
					<h3 class="entry-word">{entry.word}</h3>
					<span class="entry-phonetic">{entry.phonetic}</span>
				</div>
				<p class="entry-meta">{entry.level} · {entry.pos}</p>
			</div>

			<div class="voice-controls">
				<label class="speed-toggle">
					<input type="checkbox" bind:checked={slowMode} />
					<span>또박 읽기</span>
				</label>
				<button
					type="button"
					class={['speak-btn', speakingTarget === 'word' && 'speaking']}
					onclick={() => speak(entry.word, 'word')}
					aria-label={`${entry.word} 발음 듣기`}
				>
					<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
						<path
							fill="currentColor"
							d="M3 10v4h4l5 4V6L7 10H3Zm13.5 2a4.5 4.5 0 0 0-2.5-4.03v8.05A4.49 4.49 0 0 0 16.5 12Zm-2.5-8.77v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"
						/>
					</svg>
				</button>
			</div>
		</div>

		<ol class="meaning-list">
			{#each entry.meanings as meaning, idx (meaning)}
				<li>
					<span class="meaning-num">{idx + 1}</span>
					<span>{meaning}</span>
				</li>
			{/each}
		</ol>

		<p class="pattern-line">
			<strong>함께 쓰는 표현</strong>
			<span>{entry.pattern}</span>
		</p>

		<div class="example-row">
			<div class="example-copy">
				<p class="example-en">{entry.exampleEn}</p>
				<p class="example-ko">{entry.exampleKo}</p>
			</div>
			<button
				type="button"
				class={['example-speak', speakingTarget === 'example' && 'speaking']}
				onclick={() => speak(entry.exampleEn, 'example')}
				aria-label="예문 발음 듣기"
			>
				<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
					<path
						fill="currentColor"
						d="M3 10v4h4l5 4V6L7 10H3Zm13.5 2a4.5 4.5 0 0 0-2.5-4.03v8.05A4.49 4.49 0 0 0 16.5 12Z"
					/>
				</svg>
				<span>예문 듣기</span>
			</button>
		</div>

		<p class="study-tip">
			<strong>공부 팁</strong>
			<span>{entry.studyTip}</span>
		</p>
	</div>
</div>

<style>
	.playground {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.query-tabs {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 4px;
		padding: 5px;
		border-radius: var(--radius-pill);
		background-color: var(--bg-warm);
		border: 1px solid var(--line);
	}

	.query-tab {
		min-height: 44px;
		padding: 0 0.6rem;
		border: 0;
		border-radius: var(--radius-pill);
		background-color: transparent;
		color: var(--ink-muted);
		font-weight: 700;
		font-size: var(--text-sm);
		transition:
			background-color 150ms var(--ease-out),
			color 150ms var(--ease-out),
			transform 140ms var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.query-tab:hover {
			color: var(--ink);
		}
	}

	.query-tab:active {
		transform: scale(0.97);
	}

	.query-tab.active {
		background-color: var(--surface);
		color: var(--aqua-ink);
		box-shadow: 0 4px 12px rgba(60, 42, 30, 0.08);
	}

	.entry-sheet {
		padding: clamp(1.25rem, 3vw, 1.75rem);
		border-radius: var(--radius-xl);
		background-color: var(--surface);
		border: 1px solid var(--line);
		box-shadow: var(--shadow-soft);
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.entry-head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid var(--line);
	}

	.entry-word-row {
		display: flex;
		align-items: baseline;
		flex-wrap: wrap;
		gap: 0.65rem;
	}

	.entry-word {
		font-family: var(--font-display);
		font-size: var(--text-h2);
		line-height: 1.15;
		color: var(--ink);
	}

	.entry-phonetic {
		color: var(--ink-muted);
		font-size: var(--text-body);
	}

	.entry-meta {
		margin-top: 0.25rem;
		color: var(--aqua);
		font-weight: 700;
		font-size: var(--text-sm);
	}

	.voice-controls {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex-shrink: 0;
	}

	.speed-toggle {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-size: var(--text-sm);
		font-weight: 700;
		color: var(--ink-muted);
		cursor: pointer;
		user-select: none;
	}

	.speed-toggle input {
		width: 18px;
		height: 18px;
		accent-color: var(--aqua);
		cursor: pointer;
	}

	.speak-btn {
		width: 46px;
		height: 46px;
		border: 0;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background-color: var(--aqua);
		color: #ffffff;
		transition:
			background-color 150ms var(--ease-out),
			transform 140ms var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.speak-btn:hover {
			background-color: var(--aqua-hover);
			transform: scale(1.05);
		}
	}

	.speak-btn:active {
		transform: scale(0.95);
	}

	.speak-btn.speaking {
		background-color: var(--coral);
	}

	.meaning-list {
		list-style: none;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.meaning-list li {
		display: flex;
		align-items: baseline;
		gap: 0.6rem;
		font-size: var(--text-body);
		font-weight: 700;
		color: var(--ink);
	}

	.meaning-num {
		color: var(--aqua);
		font-family: var(--font-display);
	}

	.pattern-line {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		font-size: var(--text-body);
		color: var(--ink-muted);
	}

	.pattern-line strong {
		color: var(--ink);
	}

	.example-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.9rem 1rem;
		border-radius: var(--radius-md);
		background-color: var(--bg);
	}

	.example-en {
		font-weight: 700;
		color: var(--ink);
		font-size: var(--text-body);
	}

	.example-ko {
		color: var(--ink-muted);
		font-size: var(--text-body);
	}

	.example-speak {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		min-height: 44px;
		padding: 0 0.85rem;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-pill);
		background-color: var(--surface);
		color: var(--aqua-ink);
		font-size: var(--text-sm);
		font-weight: 700;
		flex-shrink: 0;
		transition:
			background-color 150ms var(--ease-out),
			border-color 150ms var(--ease-out),
			transform 140ms var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.example-speak:hover {
			background-color: var(--aqua-soft);
			border-color: var(--aqua);
		}
	}

	.example-speak:active {
		transform: scale(0.97);
	}

	.example-speak.speaking {
		background-color: var(--aqua-soft);
		border-color: var(--aqua);
	}

	.study-tip {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		padding-top: 0.85rem;
		border-top: 1px solid var(--line);
		font-size: var(--text-body);
		color: var(--ink-muted);
	}

	.study-tip strong {
		color: var(--aqua-ink);
	}

	@media (max-width: 560px) {
		.query-tabs {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			border-radius: var(--radius-lg);
		}

		.entry-head,
		.example-row {
			flex-direction: column;
			align-items: flex-start;
		}
	}
</style>
