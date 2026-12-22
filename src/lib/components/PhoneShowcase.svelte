<script lang="ts">
	import { onMount } from 'svelte';
	import {
		DEMO_CHAPTERS,
		MORU_GREETINGS,
		POYO_GREETINGS,
		type BuddyGreeting,
		type DemoTabId
	} from '$lib/content/siteContent';

	let activeIndex = $state(0);
	let videoEl: HTMLVideoElement | undefined = $state();
	let lastSrc = '';

	let moruGreetingIdx = $state(-1);
	let poyoGreetingIdx = $state(-1);
	let moruTimer: ReturnType<typeof setTimeout> | undefined;
	let poyoTimer: ReturnType<typeof setTimeout> | undefined;

	const current = $derived(DEMO_CHAPTERS[activeIndex]);
	const moruBubble: BuddyGreeting | null = $derived(
		moruGreetingIdx >= 0 ? MORU_GREETINGS[moruGreetingIdx % MORU_GREETINGS.length] : null
	);
	const poyoBubble: BuddyGreeting | null = $derived(
		poyoGreetingIdx >= 0 ? POYO_GREETINGS[poyoGreetingIdx % POYO_GREETINGS.length] : null
	);

	function ensurePlaying(el: HTMLVideoElement) {
		el.muted = true;
		if (el.paused) {
			void el.play().catch(() => {});
		}
	}

	function selectChapter(id: DemoTabId) {
		const idx = DEMO_CHAPTERS.findIndex((c) => c.id === id);
		if (idx === -1) return;
		activeIndex = idx;
	}

	function nextChapter() {
		activeIndex = (activeIndex + 1) % DEMO_CHAPTERS.length;
	}

	function greetMoru() {
		moruGreetingIdx = moruGreetingIdx < 0 ? 0 : moruGreetingIdx + 1;
		clearTimeout(moruTimer);
		moruTimer = setTimeout(() => {
			moruGreetingIdx = -1;
		}, 4200);
	}

	function greetPoyo() {
		poyoGreetingIdx = poyoGreetingIdx < 0 ? 0 : poyoGreetingIdx + 1;
		clearTimeout(poyoTimer);
		poyoTimer = setTimeout(() => {
			poyoGreetingIdx = -1;
		}, 4200);
	}

	onMount(() => {
		return () => {
			clearTimeout(moruTimer);
			clearTimeout(poyoTimer);
		};
	});

	$effect(() => {
		const src = current.videoSrc;
		const el = videoEl;
		if (!el || !src) return;
		if (lastSrc && lastSrc !== src) {
			el.load();
		}
		lastSrc = src;
		ensurePlaying(el);
	});
</script>

<div class="stage">
	<div class="stage-visual">
		<div class="companion companion-left">
			{#if moruBubble}
				<div class="buddy-bubble" role="status" aria-live="polite">
					<span class="bubble-en">{moruBubble.en}</span>
					<span class="bubble-ko">{moruBubble.ko}</span>
				</div>
			{/if}
			<button
				type="button"
				class="buddy-btn"
				onclick={greetMoru}
				aria-label="모루 인사 듣기"
				title="모루를 눌러 인사해 보세요"
			>
				<img
					src="/images/companions/moru_s2.webp"
					alt="구름수달 모루"
					width="260"
					height="260"
					loading="eager"
				/>
			</button>
		</div>

		<div class="phone-shell">
			<div class="phone-bezel">
				<div class="phone-camera" aria-hidden="true"></div>
				<div class="phone-screen">
					<video
						bind:this={videoEl}
						src={current.videoSrc}
						poster={current.posterSrc}
						autoplay
						muted
						playsinline
						preload="auto"
						oncanplay={(e) => ensurePlaying(e.currentTarget)}
						onended={nextChapter}
						aria-label={`워디 앱 ${current.label} 실제 실행 화면`}
					></video>
				</div>
			</div>
		</div>

		<div class="companion companion-right">
			{#if poyoBubble}
				<div class="buddy-bubble" role="status" aria-live="polite">
					<span class="bubble-en">{poyoBubble.en}</span>
					<span class="bubble-ko">{poyoBubble.ko}</span>
				</div>
			{/if}
			<button
				type="button"
				class="buddy-btn"
				onclick={greetPoyo}
				aria-label="포요 인사 듣기"
				title="포요를 눌러 인사해 보세요"
			>
				<img
					src="/images/companions/poyo_s2.webp"
					alt="새싹요정 포요"
					width="250"
					height="250"
					loading="eager"
				/>
			</button>
		</div>
	</div>

	<div class="stage-controls">
		<div class="chapter-bar" role="tablist" aria-label="워디 앱 화면 미리보기 선택">
			{#each DEMO_CHAPTERS as chapter, i (chapter.id)}
				<button
					type="button"
					role="tab"
					aria-selected={i === activeIndex}
					class={['chapter-tab', i === activeIndex && 'active']}
					onclick={() => selectChapter(chapter.id)}
				>
					<img src={chapter.icon} alt="" width="20" height="20" aria-hidden="true" />
					<span>{chapter.label}</span>
				</button>
			{/each}
		</div>
		<p class="chapter-caption">{current.summary}</p>
	</div>
</div>

<style>
	.stage {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.95rem;
		width: 100%;
	}

	.stage-visual {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
		align-items: end;
		justify-items: center;
		width: 100%;
		max-width: 820px;
		gap: clamp(0.75rem, 2.8vw, 2rem);
	}

	.companion {
		position: relative;
		align-self: end;
		padding-bottom: 1rem;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.companion-left {
		justify-self: end;
	}

	.companion-right {
		justify-self: start;
	}

	.buddy-btn {
		padding: 0;
		border: 0;
		background: transparent;
		border-radius: 24px;
		transition: transform 160ms var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.buddy-btn:hover {
			transform: translateY(-4px) scale(1.03);
		}
	}

	.buddy-btn:active {
		transform: scale(0.95);
	}

	.buddy-btn img {
		width: clamp(136px, 15.5vw, 196px);
		height: auto;
		filter: drop-shadow(0 16px 22px rgba(60, 42, 30, 0.14));
	}

	.buddy-bubble {
		position: absolute;
		bottom: calc(100% - 0.25rem);
		left: 50%;
		transform: translateX(-50%) scale(1);
		transform-origin: bottom center;
		width: max-content;
		max-width: 210px;
		padding: 0.65rem 0.9rem;
		border-radius: 18px;
		background-color: var(--surface);
		border: 1px solid var(--line);
		box-shadow: var(--shadow-soft);
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		text-align: center;
		opacity: 1;
		z-index: 6;
		transition:
			opacity 200ms var(--ease-out),
			transform 200ms var(--ease-out);
	}

	@starting-style {
		.buddy-bubble {
			opacity: 0;
			transform: translateX(-50%) translateY(6px) scale(0.94);
		}
	}

	.bubble-en {
		font-weight: 700;
		font-size: var(--text-sm);
		color: var(--aqua-ink);
		line-height: 1.3;
	}

	.bubble-ko {
		font-size: var(--text-sm);
		color: var(--ink-muted);
		line-height: 1.35;
	}

	.phone-shell {
		position: relative;
		z-index: 2;
		width: clamp(204px, min(22vw, 25vh), 232px);
	}

	.phone-bezel {
		position: relative;
		padding: 8px;
		border-radius: 34px;
		background: linear-gradient(155deg, #4b3a2e 0%, #2d2119 100%);
		box-shadow: var(--shadow-phone);
	}

	.phone-camera {
		position: absolute;
		top: 14px;
		left: 50%;
		transform: translateX(-50%);
		width: 48px;
		height: 12px;
		border-radius: 999px;
		background-color: #1c1510;
		z-index: 4;
	}

	.phone-screen {
		position: relative;
		aspect-ratio: 9 / 20;
		border-radius: 26px;
		overflow: hidden;
		background-color: #fff8e8;
	}

	.phone-screen video {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	.stage-controls {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.55rem;
		width: 100%;
		max-width: 440px;
	}

	.chapter-bar {
		width: 100%;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 5px;
		padding: 5px;
		border-radius: var(--radius-pill);
		background-color: rgba(255, 255, 255, 0.94);
		border: 1px solid var(--line);
		box-shadow: var(--shadow-soft);
	}

	.chapter-tab {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		min-height: 44px;
		padding: 0 0.6rem;
		border: 0;
		border-radius: var(--radius-pill);
		background-color: transparent;
		color: var(--ink-muted);
		font-weight: 700;
		font-size: var(--text-sm);
		transition:
			background-color 160ms var(--ease-out),
			color 160ms var(--ease-out),
			transform 140ms var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.chapter-tab:hover {
			color: var(--ink);
			background-color: rgba(213, 242, 247, 0.45);
		}
	}

	.chapter-tab:active {
		transform: scale(0.97);
	}

	.chapter-tab.active {
		background-color: var(--aqua-soft);
		color: var(--aqua-ink);
	}

	.chapter-tab img {
		width: 20px;
		height: 20px;
		object-fit: contain;
		flex-shrink: 0;
	}

	.chapter-caption {
		text-align: center;
		color: var(--ink-muted);
		font-size: var(--text-sm);
		max-width: 48ch;
	}

	@media (max-width: 820px) {
		.stage-visual {
			grid-template-columns: 1fr;
		}

		.companion {
			display: none;
		}

		.phone-shell {
			width: min(52vw, 198px);
		}
	}
</style>
