<script lang="ts">
	import { DATA_NOTICE_COPY, getInstallSteps } from '$lib/content/siteContent';
	import type { AppReleaseConfig } from '$lib/config';

	interface Props {
		mode: 'install' | 'privacy' | 'data' | null;
		release: AppReleaseConfig;
		onClose: () => void;
		onDownload: () => void;
	}

	let { mode, release, onClose, onDownload }: Props = $props();

	const installSteps = $derived(getInstallSteps(release));

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && mode) {
			onClose();
		}
	}

	function handleBackdropClick(event: MouseEvent) {
		if (event.target === event.currentTarget) {
			onClose();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if mode}
	<div class="backdrop" role="presentation" onclick={handleBackdropClick}>
		<div class="dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
			<div class="dialog-head">
				<h2 id="modal-title">
					{#if mode === 'install'}
						안드로이드 설치 방법
					{:else if mode === 'privacy'}
						개인정보 및 오프라인 안내
					{:else}
						{DATA_NOTICE_COPY.title}
					{/if}
				</h2>
				<button type="button" class="close-btn" onclick={onClose} aria-label="창 닫기">
					<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
						<path
							fill="none"
							stroke="currentColor"
							stroke-width="2.4"
							stroke-linecap="round"
							d="M6 6l12 12M18 6L6 18"
						/>
					</svg>
				</button>
			</div>

			{#if mode === 'install'}
				<p class="dialog-intro">
					워디는 아직 플레이스토어에 등록 전이라 아래 순서대로 직접 설치해요. 한 번만 허용해 주면 다음부터 일반 앱처럼 바로 열리거든요.
				</p>

				<ol class="step-list">
					{#each installSteps as item (item.step)}
						<li>
							<span class="step-num">{item.step}</span>
							<div>
								<h3>{item.title}</h3>
								<p>{item.detail}</p>
							</div>
						</li>
					{/each}
				</ol>

				<div class="dialog-foot">
					<a
						href={release.apkUrl}
						download={release.apkFileName}
						rel="external"
						class="cta-primary"
						onclick={onDownload}
					>
						<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
							<path
								fill="none"
								stroke="currentColor"
								stroke-width="2.4"
								stroke-linecap="round"
								stroke-linejoin="round"
								d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"
							/>
						</svg>
						<span>다운로드 받기</span>
					</a>
					<p class="file-meta">v{release.version} · {release.minAndroid} · {release.apkSizeLabel}</p>
				</div>
			{:else if mode === 'privacy'}
				<div class="privacy-body">
					<p>
						워디는 회원가입이나 로그인 없이 바로 시작하는 초등·중등 영어 사전 학습 앱이에요.
					</p>
					<ul>
						<li>검색 기록, 단어장, 퀴즈 점수, 펫 성장 기록은 사용자 기기 안에만 저장되며 외부 서버로 보내지 않아요.</li>
						<li>광고 SDK, 위치 정보, 연락처, 카메라처럼 공부와 상관없는 기기 권한을 요구하지 않아요.</li>
						<li>사전 DB와 발음 오디오 팩이 앱 안에 들어 있어 비행기 모드에서도 안전하게 쓸 수 있어요.</li>
						<li>웹사이트 다운로드 버튼을 누르면 버전 개선을 위해 익명 다운로드 횟수만 집계될 수 있어요.</li>
					</ul>
				</div>
			{:else}
				<div class="notice-body">
					<p>{DATA_NOTICE_COPY.intro}</p>
					{#each DATA_NOTICE_COPY.sections as section (section.heading)}
						<div class="notice-section">
							<h3>{section.heading}</h3>
							<ul>
								{#each section.items as item (item)}
									<li>{item}</li>
								{/each}
							</ul>
						</div>
					{/each}
				</div>
			{/if}
		</div>
	</div>
{/if}

<style>
	.backdrop {
		position: fixed;
		inset: 0;
		z-index: 60;
		display: grid;
		place-items: center;
		padding: 1.25rem;
		background-color: rgba(34, 24, 16, 0.52);
		backdrop-filter: blur(4px);
		opacity: 1;
		transition: opacity 200ms var(--ease-out);
	}

	@starting-style {
		.backdrop {
			opacity: 0;
		}
	}

	.dialog {
		width: min(100%, 560px);
		max-height: min(90dvh, 760px);
		overflow-y: auto;
		padding: clamp(1.35rem, 4vw, 2rem);
		border-radius: var(--radius-xl);
		background-color: var(--bg);
		border: 1px solid var(--line);
		box-shadow: 0 28px 64px rgba(34, 24, 16, 0.28);
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		transform: scale(1) translateY(0);
		opacity: 1;
		transition:
			transform 260ms var(--ease-drawer),
			opacity 200ms var(--ease-out);
	}

	@starting-style {
		.dialog {
			opacity: 0;
			transform: scale(0.96) translateY(10px);
		}
	}

	.dialog-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.dialog-head h2 {
		font-family: var(--font-display);
		font-size: var(--text-h2);
		line-height: 1.2;
		color: var(--ink);
	}

	.close-btn {
		width: 44px;
		height: 44px;
		border: 1px solid var(--line);
		border-radius: 50%;
		background-color: var(--surface);
		color: var(--ink);
		display: grid;
		place-items: center;
		flex-shrink: 0;
		transition:
			background-color 150ms var(--ease-out),
			transform 140ms var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.close-btn:hover {
			background-color: var(--bg-warm);
		}
	}

	.close-btn:active {
		transform: scale(0.95);
	}

	.dialog-intro {
		color: var(--ink-muted);
		font-size: var(--text-body);
	}

	.step-list {
		list-style: none;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.step-list li {
		display: grid;
		grid-template-columns: 34px 1fr;
		gap: 0.85rem;
		align-items: start;
		padding-top: 0.9rem;
		border-top: 1px solid var(--line);
	}

	.step-list li:first-child {
		padding-top: 0;
		border-top: 0;
	}

	.step-num {
		width: 34px;
		height: 34px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background-color: var(--aqua-soft);
		color: var(--aqua-ink);
		font-family: var(--font-display);
		font-size: var(--text-body);
	}

	.step-list h3 {
		font-size: var(--text-body);
		font-weight: 700;
		color: var(--ink);
		margin-bottom: 0.2rem;
	}

	.step-list p {
		color: var(--ink-muted);
		font-size: var(--text-body);
	}

	.dialog-foot {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.6rem;
		padding-top: 0.75rem;
		border-top: 1px solid var(--line);
	}

	.dialog-foot .cta-primary {
		width: 100%;
	}

	.file-meta {
		color: var(--ink-muted);
		font-size: var(--text-sm);
		text-align: center;
	}

	.privacy-body,
	.notice-body {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		color: var(--ink-muted);
		font-size: var(--text-body);
	}

	.privacy-body ul,
	.notice-section ul {
		padding-left: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.notice-section {
		padding-top: 0.9rem;
		border-top: 1px solid var(--line);
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.notice-section h3 {
		font-size: var(--text-body);
		font-weight: 700;
		color: var(--ink);
	}
</style>
