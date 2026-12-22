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
	let isPaused = $state(false);
	let progress = $state(0);
	let prefersReducedMotion = $state(false);
	let videoEl: HTMLVideoElement | undefined = $state();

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

	function selectChapter(id: DemoTabId) {
		const idx = DEMO_CHAPTERS.findIndex((c) => c.id === id);
		if (idx === -1) return;
		activeIndex = idx;
		progress = 0;
		isPaused = false;
	}

	function handleEnded() {
		if (isPaused) return;
		activeIndex = (activeIndex + 1) % DEMO_CHAPTERS.length;
		progress = 0;
	}

	function handleTimeUpdate() {
		if (!videoEl || !videoEl.duration) return;
		progress = Math.min(100, (videoEl.currentTime / videoEl.duration) * 100);
	}

	function togglePlay() {
		if (!videoEl) return;
		if (videoEl.paused) {
			isPaused = false;
			void videoEl.play().catch(() => {});
		} else {
			isPaused = true;
			videoEl.pause();
		}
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
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		prefersReducedMotion = mq.matches;
		if (mq.matches) {
			isPaused = true;
		}
		const onChange = (e: MediaQueryListEvent) => {
			prefersReducedMotion = e.matches;
			if (e.matches && videoEl) {
				isPaused = true;
				videoEl.pause();
			}
		};
		mq.addEventListener('change', onChange);
		return () => {
			mq.removeEventListener('change', onChange);
			clearTimeout(moruTimer);
			clearTimeout(poyoTimer);
		};
	});

	$effect(() => {
		const src = current.videoSrc;
		const el = videoEl;
		if (!el || !src) return;
		el.load();
		if (!isPaused && !prefersReducedMotion) {
			void el.play().catch(() => {
				isPaused = true;
			});
		}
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
						muted
						playsinline
						preload="metadata"
						onended={handleEnded}
						ontimeupdate={handleTimeUpdate}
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
		<div class="control-row">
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
						<span class="chapter-meter" aria-hidden="true">
							<span
								class="chapter-fill"
								style:width={i === activeIndex ? `${progress}%` : '0%'}
							></span>
						</span>
					</button>
				{/each}
			</div>

			<button
				type="button"
				class="playback-btn"
				onclick={togglePlay}
				aria-pressed={isPaused}
				aria-label={isPaused ? '앱 미리보기 재생' : '앱 미리보기 일시정지'}
				title={isPaused ? '재생' : '일시정지'}
			>
				{#if isPaused}
					<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
						<path fill="currentColor" d="M6 4.2 15.5 10 6 15.8V4.2Z" />
					</svg>
				{:else}
					<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
						<rect x="5" y="4" width="3.5" height="12" rx="1" fill="currentColor" />
						<rect x="11.5" y="4" width="3.5" height="12" rx="1" fill="currentColor" />
					</svg>
				{/if}
			</button>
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
		max-width: 500px;
	}

	.control-row {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		width: 100%;
	}

	.chapter-bar {
		flex: 1;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 5px;
		padding: 5px;
		border-radius: var(--radius-pill);
		background-color: rgba(255, 255, 255, 0.94);
		border: 1px solid var(--line);
		box-shadow: var(--shadow-soft);
	}

	.playback-btn {
		width: 46px;
		height: 46px;
		border: 1px solid var(--line);
		border-radius: 50%;
		display: grid;
		place-items: center;
		flex-shrink: 0;
		background-color: rgba(255, 255, 255, 0.94);
		color: var(--ink);
		box-shadow: var(--shadow-soft);
		transition:
			background-color 150ms var(--ease-out),
			color 150ms var(--ease-out),
			transform 140ms var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.playback-btn:hover {
			background-color: var(--aqua-soft);
			color: var(--aqua-ink);
			transform: scale(1.04);
		}
	}

	.playback-btn:active {
		transform: scale(0.95);
	}

	.chapter-tab {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		min-height: 44px;
		padding: 0 0.6rem 3px;
		border: 0;
		border-radius: var(--radius-pill);
		background-color: transparent;
		color: var(--ink-muted);
		font-weight: 700;
		font-size: var(--text-sm);
		overflow: hidden;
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

	.chapter-meter {
		position: absolute;
		left: 14px;
		right: 14px;
		bottom: 4px;
		height: 3px;
		border-radius: 999px;
		background-color: transparent;
		overflow: hidden;
	}

	.chapter-tab.active .chapter-meter {
		background-color: rgba(7, 76, 87, 0.14);
	}

	.chapter-fill {
		display: block;
		height: 100%;
		border-radius: 999px;
		background-color: var(--aqua);
		transition: width 160ms linear;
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
