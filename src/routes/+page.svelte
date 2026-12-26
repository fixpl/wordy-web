<script lang="ts">
	import { onMount } from 'svelte';
	import PhoneShowcase from '$lib/components/PhoneShowcase.svelte';
	import DictionaryPlayground from '$lib/components/DictionaryPlayground.svelte';
	import CompanionShowcase from '$lib/components/CompanionShowcase.svelte';
	import RoomShopStrip from '$lib/components/RoomShopStrip.svelte';
	import InstallModal from '$lib/components/InstallModal.svelte';
	import {
		fetchLatestRelease,
		getReleaseConfig,
		recordDownloadClick,
		type AppReleaseConfig
	} from '$lib/config';
	import {
		ADVENTURE_COPY,
		CLOSING_COPY,
		DICTIONARY_COPY,
		getFaqItems,
		getInstallSteps,
		HERO_COPY,
		PARENT_PROMISES,
		PARENTS_COPY,
		PET_SECTION_COPY,
		SITE_META,
		STUDY_LEVELS,
		INSTALL_COPY
	} from '$lib/content/siteContent';

	let release = $state<AppReleaseConfig>(getReleaseConfig());
	let scrolled = $state(false);
	let modalMode = $state<'install' | 'privacy' | 'data' | null>(null);
	let downloadNoticeVisible = $state(false);
	let noticeTimer: ReturnType<typeof setTimeout> | undefined;

	const installSteps = $derived(getInstallSteps(release));
	const faqItems = $derived(getFaqItems(release));

	function handleDownload(source: 'hero' | 'nav' | 'bottom' | 'modal') {
		recordDownloadClick(source);
		downloadNoticeVisible = true;
		clearTimeout(noticeTimer);
		noticeTimer = setTimeout(() => {
			downloadNoticeVisible = false;
		}, 9000);
	}

	onMount(() => {
		const onScroll = () => {
			scrolled = window.scrollY > 24;
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });

		void fetchLatestRelease(release).then((next) => {
			release = next;
		});

		return () => {
			window.removeEventListener('scroll', onScroll);
			clearTimeout(noticeTimer);
		};
	});
</script>

<svelte:head>
	<title>{SITE_META.title}</title>
	<meta name="description" content={SITE_META.description} />
</svelte:head>

<a class="skip-link" href="#main">본문으로 바로가기</a>

<header class={['site-header', scrolled && 'scrolled']}>
	<div class="wrap header-inner">
		<a href="#top" class="brand" aria-label="워디 홈으로 이동">
			<img src="/images/app-icon.webp" alt="" width="40" height="40" />
			<span class="brand-name">워디</span>
		</a>

		<nav class="site-nav" aria-label="주요 메뉴">
			<a href="#preview" class="nav-desktop">앱 미리보기</a>
			<a href="#dictionary" class="nav-desktop">사전 체험</a>
			<a href="#petroom" class="nav-desktop">펫 방·모험</a>
			<a href="#install">설치 방법</a>
			<a
				href={release.apkUrl}
				download={release.apkFileName}
				rel="external"
				class="nav-download"
				onclick={() => handleDownload('nav')}
			>
				다운로드 받기
			</a>
		</nav>
	</div>
</header>

<main id="main">
	<section id="top" class="hero">
		<div class="hero-backdrop" aria-hidden="true">
			<img src="/images/sunny-hills-sky.webp" alt="" width="1280" height="960" />
		</div>

		<div class="wrap hero-inner">
			<div class="hero-copy">
				<h1>{HERO_COPY.headline}</h1>
				<p class="hero-sub">{HERO_COPY.subtitle}</p>
			</div>

			<div id="preview" class="hero-stage">
				<PhoneShowcase />
			</div>

			<div class="hero-actions">
				<a
					href={release.apkUrl}
					download={release.apkFileName}
					rel="external"
					class="cta-primary"
					onclick={() => handleDownload('hero')}
				>
					<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
						<path
							fill="none"
							stroke="currentColor"
							stroke-width="2.5"
							stroke-linecap="round"
							stroke-linejoin="round"
							d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"
						/>
					</svg>
					<span>{HERO_COPY.primaryCta}</span>
				</a>

				<button type="button" class="cta-link" onclick={() => (modalMode = 'install')}>
					{HERO_COPY.guideCta}
				</button>
			</div>

			<p class="hero-meta">
				v{release.version} · {release.minAndroid} · {release.apkSizeLabel} · 광고·회원가입 없음
			</p>
		</div>
	</section>

	<section id="dictionary" class="section section-dict">
		<div class="wrap dict-grid">
			<div class="dict-content">
				<h2>{DICTIONARY_COPY.heading}</h2>
				<p class="section-intro">{DICTIONARY_COPY.intro}</p>

				<ul class="feature-lines">
					{#each DICTIONARY_COPY.highlights as item (item.title)}
						<li>
							<strong>{item.title}</strong>
							<span>{item.body}</span>
						</li>
					{/each}
				</ul>

				<div class="playground-wrap">
					<DictionaryPlayground />
				</div>
			</div>

			<div class="dict-visual">
				<div class="screen-frame">
					<img
						src="/images/screens/screen-dictionary.webp"
						alt="워디 영어 사전 상세 화면: 발음 버튼, 예문까지 듣기, 뜻과 문형 안내"
						width="540"
						height="1200"
						loading="lazy"
					/>
				</div>
			</div>
		</div>
	</section>

	<section id="petroom" class="section section-sky">
		<div class="wrap stack-lg">
			<div class="section-head">
				<h2>{PET_SECTION_COPY.heading}</h2>
				<p class="section-intro">{PET_SECTION_COPY.intro}</p>
			</div>

			<CompanionShowcase />
			<RoomShopStrip />

			<div id="adventure" class="adventure-split">
				<div class="adventure-screens">
					<div class="screen-pair">
						<div class="screen-frame screen-map">
							<img
								src="/images/screens/screen-adventure-map.webp"
								alt="워디 햇살 초원 마을 모험 지도 화면"
								width="540"
								height="1200"
								loading="lazy"
							/>
						</div>
						<div class="screen-frame screen-battle">
							<img
								src="/images/screens/screen-battle.webp"
								alt="모루와 잎새 슬라임이 등장하는 영어 듣고 뜻 고르기 퀴즈 화면"
								width="540"
								height="1200"
								loading="lazy"
							/>
						</div>
					</div>
				</div>

				<div class="adventure-copy">
					<h3>{ADVENTURE_COPY.heading}</h3>
					<p>{ADVENTURE_COPY.intro}</p>
					<p class="modes-note">{ADVENTURE_COPY.modesNote}</p>

					<ul class="level-list">
						{#each STUDY_LEVELS as item (item.label)}
							<li>
								<strong>{item.label}</strong>
								<span>{item.desc}</span>
							</li>
						{/each}
					</ul>
				</div>
			</div>

			<div class="stats-split">
				<div class="stats-copy">
					<h3>{ADVENTURE_COPY.statsHeading}</h3>
					<p>{ADVENTURE_COPY.statsIntro}</p>
					<ul class="stats-points">
						<li>오늘 공부한 단어 수와 학습 시간, 연속 출석 기록</li>
						<li>월요일부터 일요일까지 한 주 공부 발자국 그래프</li>
						<li>자주 찾거나 틀린 약점 단어 TOP 3 바로 다시 풀기</li>
					</ul>
				</div>

				<div class="stats-visual">
					<div class="screen-frame screen-stats">
						<img
							src="/images/screens/screen-stats.webp"
							alt="워디 공부 통계 화면: 오늘 공부 단어 수, 주간 막대 그래프, 약점 단어 TOP 3"
							width="540"
							height="1200"
							loading="lazy"
						/>
					</div>
				</div>
			</div>
		</div>
	</section>

	<section id="parents" class="section section-warm">
		<div class="wrap parents-grid">
			<div class="parents-art">
				<img
					src="/images/wordy-meadow-study.webp"
					alt="초원 위에서 영어 그림사전을 함께 펼치고 있는 모루와 포요"
					width="920"
					height="1635"
					loading="lazy"
				/>
			</div>

			<div class="parents-copy">
				<h2>{PARENTS_COPY.heading}</h2>
				<p class="section-intro">{PARENTS_COPY.intro}</p>

				<ul class="promise-list">
					{#each PARENT_PROMISES as item (item.title)}
						<li>
							<h3>{item.title}</h3>
							<p>{item.body}</p>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</section>

	<section id="install" class="section section-install">
		<div class="wrap install-wrap">
			<div class="section-head">
				<h2>{INSTALL_COPY.heading}</h2>
				<p class="section-intro">{INSTALL_COPY.intro}</p>
			</div>

			<ol class="install-grid">
				{#each installSteps as item (item.step)}
					<li class="install-step">
						<span class="install-num">{item.step}</span>
						<h3>{item.title}</h3>
						<p>{item.detail}</p>
					</li>
				{/each}
			</ol>

			{#if release.releaseNotes.length > 0}
				<details class="release-notes">
					<summary>
						<span>최신 버전 v{release.version} 소식 ({release.updatedAt})</span>
					</summary>
					<div class="release-notes-body">
						{#each release.releaseNotes as note (note)}
							<p>{note}</p>
						{/each}
					</div>
				</details>
			{/if}

			<div class="faq-block">
				<h3>설치 전 자주 묻는 질문</h3>
				<div class="faq-list">
					{#each faqItems as item (item.q)}
						<details class="faq-item">
							<summary>{item.q}</summary>
							<p>{item.a}</p>
						</details>
					{/each}
				</div>
			</div>
		</div>
	</section>

	<section class="section closing-band">
		<div class="wrap">
			<div class="closing-panel">
				<div class="closing-bg" aria-hidden="true">
					<img src="/images/sunny-library.webp" alt="" width="1200" height="800" loading="lazy" />
				</div>
				<div class="closing-content">
					<h2>{CLOSING_COPY.heading}</h2>
					<p>{CLOSING_COPY.body}</p>
					<a
						href={release.apkUrl}
						download={release.apkFileName}
						rel="external"
						class="cta-primary"
						onclick={() => handleDownload('bottom')}
					>
						<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
							<path
								fill="none"
								stroke="currentColor"
								stroke-width="2.5"
								stroke-linecap="round"
								stroke-linejoin="round"
								d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"
							/>
						</svg>
						<span>{HERO_COPY.primaryCta}</span>
					</a>
					<p class="closing-meta">
						v{release.version} · {release.minAndroid} · {release.apkSizeLabel}
					</p>
				</div>
			</div>
		</div>
	</section>
</main>

<footer class="site-footer">
	<div class="wrap footer-inner">
		<div class="footer-brand">
			<div class="brand">
				<img src="/images/app-icon.webp" alt="" width="34" height="34" loading="lazy" />
				<span class="brand-name">워디 Wordy</span>
			</div>
			<p>회원가입과 광고 없이, 모든 학습 기록과 펫 데이터는 내 기기에만 안전하게 저장돼요.</p>
		</div>

		<div class="footer-links">
			<button type="button" onclick={() => (modalMode = 'install')}>설치 방법</button>
			<button type="button" onclick={() => (modalMode = 'privacy')}>개인정보 안내</button>
			<button type="button" onclick={() => (modalMode = 'data')}>데이터·저작권 안내</button>
			<span class="copyright">© 2026 fixpl · Wordy</span>
		</div>
	</div>
</footer>

{#if downloadNoticeVisible}
	<div class="toast" role="status" aria-live="polite">
		<p>
			<strong>다운로드가 시작되었어요.</strong> 상단 알림창의 파일을 눌러 설치해 주세요.
		</p>
		<div class="toast-actions">
			<button
				type="button"
				class="toast-guide"
				onclick={() => {
					downloadNoticeVisible = false;
					modalMode = 'install';
				}}
			>
				설치 안내
			</button>
			<button
				type="button"
				class="toast-close"
				onclick={() => (downloadNoticeVisible = false)}
				aria-label="알림 닫기"
			>
				닫기
			</button>
		</div>
	</div>
{/if}

<InstallModal
	mode={modalMode}
	{release}
	onClose={() => (modalMode = null)}
	onDownload={() => handleDownload('modal')}
/>

<style>
	.skip-link {
		position: fixed;
		top: -120px;
		left: 16px;
		z-index: 100;
		padding: 0.75rem 1.25rem;
		border-radius: var(--radius-pill);
		background-color: var(--ink);
		color: #ffffff;
		font-weight: 700;
		transition: top 160ms var(--ease-out);
	}

	.skip-link:focus {
		top: 16px;
	}

	/* Single-line borderless header bleeding onto sky hero */
	.site-header {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 40;
		padding: 0.85rem 0;
		background-color: transparent;
		border-bottom: 1px solid transparent;
		transition:
			background-color 220ms var(--ease-out),
			border-color 220ms var(--ease-out),
			box-shadow 220ms var(--ease-out);
	}

	.site-header.scrolled {
		background-color: rgba(255, 251, 240, 0.92);
		backdrop-filter: blur(12px);
		border-bottom-color: var(--line);
		box-shadow: 0 6px 20px rgba(60, 42, 30, 0.06);
	}

	.header-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		flex-shrink: 0;
	}

	.brand img {
		border-radius: 12px;
		box-shadow: 0 4px 12px rgba(60, 42, 30, 0.14);
	}

	.brand-name {
		font-family: var(--font-display);
		font-size: 1.45rem;
		line-height: 1;
		color: var(--ink);
		letter-spacing: -0.02em;
	}

	.site-nav {
		display: flex;
		align-items: center;
		gap: clamp(0.65rem, 2vw, 1.5rem);
	}

	.site-nav a {
		font-size: var(--text-sm);
		font-weight: 700;
		color: var(--ink);
		white-space: nowrap;
		padding: 0.45rem 0.25rem;
		transition:
			color 150ms var(--ease-out),
			transform 140ms var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.site-nav a:hover {
			color: var(--aqua);
		}
	}

	.site-nav .nav-download {
		display: inline-flex;
		align-items: center;
		min-height: 40px;
		padding: 0 1.05rem;
		border-radius: var(--radius-pill);
		background-color: var(--aqua);
		color: #ffffff;
		transition:
			background-color 150ms var(--ease-out),
			transform 140ms var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.site-nav .nav-download:hover {
			background-color: var(--aqua-hover);
			color: #ffffff;
			transform: translateY(-1px);
		}
	}

	.site-nav .nav-download:active {
		transform: scale(0.97);
	}

	/* Hero: Sunlit sky canvas bleeding cleanly to y = 0 */
	.hero {
		position: relative;
		padding-top: clamp(4.6rem, 6.8vh, 5.4rem);
		padding-bottom: clamp(2.25rem, 4.5vh, 3.5rem);
		background: linear-gradient(180deg, var(--sky-top) 0%, var(--sky-mid) 48%, var(--bg) 100%);
		overflow: hidden;
	}

	.hero-backdrop {
		position: absolute;
		inset: 0;
		pointer-events: none;
		overflow: hidden;
	}

	.hero-backdrop img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center 75%;
		opacity: 0.26;
		mask-image: linear-gradient(
			180deg,
			rgba(0, 0, 0, 0.15) 0%,
			rgba(0, 0, 0, 0.8) 55%,
			transparent 98%
		);
		-webkit-mask-image: linear-gradient(
			180deg,
			rgba(0, 0, 0, 0.15) 0%,
			rgba(0, 0, 0, 0.8) 55%,
			transparent 98%
		);
	}

	.hero-inner {
		position: relative;
		z-index: 2;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: clamp(0.9rem, 1.8vh, 1.35rem);
	}

	.hero-copy {
		text-align: center;
		max-width: 760px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.45rem;
	}

	.hero-copy h1 {
		font-family: var(--font-display);
		font-size: clamp(1.9rem, 4.4vw, 3.25rem);
		line-height: 1.15;
		letter-spacing: -0.025em;
		color: var(--ink);
	}

	.hero-sub {
		font-size: var(--text-body);
		color: var(--ink-muted);
		font-weight: 700;
		max-width: 52ch;
	}

	.hero-stage {
		width: 100%;
		display: flex;
		justify-content: center;
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.9rem 1.25rem;
		padding-top: 0.25rem;
	}

	.hero-meta {
		text-align: center;
		font-size: var(--text-sm);
		color: var(--ink-muted);
	}

	/* Sections */
	.section {
		padding-block: clamp(4.25rem, 8vw, 6.5rem);
	}

	.section-sky {
		background-color: var(--bg-sky);
	}

	.section-warm {
		background-color: var(--bg-warm);
	}

	h2 {
		font-family: var(--font-display);
		font-size: var(--text-h2);
		line-height: 1.24;
		letter-spacing: -0.02em;
		color: var(--ink);
	}

	.section-intro {
		margin-top: 0.85rem;
		font-size: var(--text-body);
		color: var(--ink-muted);
		max-width: 58ch;
	}

	.section-head {
		max-width: 680px;
	}

	.stack-lg {
		display: flex;
		flex-direction: column;
		gap: clamp(2.5rem, 5vw, 3.75rem);
	}

	/* Section 2: Dictionary */
	.dict-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(260px, 0.75fr);
		gap: clamp(2rem, 5vw, 4rem);
		align-items: center;
	}

	.dict-content {
		display: flex;
		flex-direction: column;
	}

	.feature-lines {
		list-style: none;
		padding: 0;
		margin-top: 1.75rem;
		display: flex;
		flex-direction: column;
	}

	.feature-lines li {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		padding-block: 0.9rem;
		border-top: 1px solid var(--line);
	}

	.feature-lines li:last-child {
		border-bottom: 1px solid var(--line);
	}

	.feature-lines strong {
		font-size: var(--text-body);
		color: var(--ink);
	}

	.feature-lines span {
		font-size: var(--text-body);
		color: var(--ink-muted);
	}

	.playground-wrap {
		margin-top: 1.75rem;
	}

	.dict-visual {
		display: flex;
		justify-content: center;
	}

	.screen-frame {
		width: min(100%, 296px);
		padding: 9px;
		border-radius: 36px;
		background: linear-gradient(155deg, #4b3a2e 0%, #2d2119 100%);
		box-shadow: var(--shadow-phone);
	}

	.screen-frame img {
		width: 100%;
		height: auto;
		border-radius: 28px;
		display: block;
	}

	/* Section 3: Adventure, Levels & Real Study Stats */
	.adventure-split {
		display: grid;
		grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
		gap: clamp(2rem, 5vw, 4rem);
		align-items: center;
		padding-top: clamp(1.75rem, 3.5vw, 2.5rem);
		border-top: 1px solid rgba(11, 122, 139, 0.16);
	}

	.screen-pair {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: clamp(0.85rem, 2.2vw, 1.5rem);
		align-items: start;
	}

	.screen-pair .screen-frame {
		width: 100%;
		padding: 7px;
		border-radius: 30px;
	}

	.screen-pair .screen-frame img {
		border-radius: 23px;
	}

	.screen-battle {
		margin-top: 2.25rem;
	}

	.adventure-copy h3,
	.stats-copy h3 {
		font-family: var(--font-display);
		font-size: var(--text-h2);
		line-height: 1.25;
		color: var(--ink);
		margin-bottom: 0.75rem;
	}

	.adventure-copy p,
	.stats-copy p {
		color: var(--ink-muted);
		font-size: var(--text-body);
		max-width: 54ch;
	}

	.modes-note {
		margin-top: 0.65rem;
	}

	.level-list {
		list-style: none;
		padding: 0;
		margin-top: 1.5rem;
		display: flex;
		flex-direction: column;
	}

	.level-list li {
		display: grid;
		grid-template-columns: 128px 1fr;
		gap: 0.75rem;
		padding-block: 0.75rem;
		border-top: 1px solid rgba(11, 122, 139, 0.16);
		font-size: var(--text-body);
	}

	.level-list li:last-child {
		border-bottom: 1px solid rgba(11, 122, 139, 0.16);
	}

	.level-list strong {
		color: var(--aqua-ink);
	}

	.level-list span {
		color: var(--ink-muted);
	}

	.stats-split {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(240px, 0.85fr);
		gap: clamp(2rem, 5vw, 4rem);
		align-items: center;
		padding-top: clamp(1.75rem, 3.5vw, 2.5rem);
		border-top: 1px solid rgba(11, 122, 139, 0.16);
	}

	.stats-points {
		list-style: none;
		padding: 0;
		margin-top: 1.35rem;
		display: flex;
		flex-direction: column;
	}

	.stats-points li {
		padding-block: 0.75rem;
		border-top: 1px solid rgba(11, 122, 139, 0.16);
		font-size: var(--text-body);
		font-weight: 700;
		color: var(--ink);
	}

	.stats-points li:last-child {
		border-bottom: 1px solid rgba(11, 122, 139, 0.16);
	}

	.stats-visual {
		display: flex;
		justify-content: center;
	}

	.screen-stats {
		width: min(100%, 272px);
	}

	/* Section 4: Parents Trust */
	.parents-grid {
		display: grid;
		grid-template-columns: minmax(260px, 0.85fr) minmax(0, 1.15fr);
		gap: clamp(2rem, 5vw, 4.25rem);
		align-items: center;
	}

	.parents-art {
		border-radius: var(--radius-xl);
		overflow: hidden;
		box-shadow: var(--shadow-soft);
		aspect-ratio: 4 / 5;
		background-color: var(--surface);
	}

	.parents-art img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center 74%;
	}

	.promise-list {
		list-style: none;
		padding: 0;
		margin-top: 1.75rem;
		display: flex;
		flex-direction: column;
	}

	.promise-list li {
		padding-block: 1.1rem;
		border-top: 1px solid var(--line-strong);
	}

	.promise-list li:last-child {
		border-bottom: 1px solid var(--line-strong);
	}

	.promise-list h3 {
		font-size: var(--text-body);
		font-weight: 700;
		color: var(--ink);
		margin-bottom: 0.3rem;
	}

	.promise-list p {
		font-size: var(--text-body);
		color: var(--ink-muted);
	}

	/* Section 5: Install, Release Notes & FAQ */
	.install-wrap {
		display: flex;
		flex-direction: column;
		gap: clamp(2rem, 4vw, 2.75rem);
	}

	.install-grid {
		list-style: none;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1.25rem;
	}

	.install-step {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		padding: 1.35rem;
		border-radius: var(--radius-lg);
		background-color: var(--surface);
		border: 1px solid var(--line);
	}

	.install-num {
		width: 36px;
		height: 36px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background-color: var(--aqua-soft);
		color: var(--aqua-ink);
		font-family: var(--font-display);
		font-size: var(--text-body);
	}

	.install-step h3 {
		font-size: var(--text-body);
		font-weight: 700;
		color: var(--ink);
	}

	.install-step p {
		font-size: var(--text-body);
		color: var(--ink-muted);
	}

	.release-notes {
		padding: 1.1rem 1.35rem;
		border-radius: var(--radius-lg);
		background-color: var(--bg-warm);
		border: 1px solid var(--line);
	}

	.release-notes summary {
		list-style: none;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		font-size: var(--text-body);
		font-weight: 700;
		color: var(--ink);
		cursor: pointer;
	}

	.release-notes summary::-webkit-details-marker {
		display: none;
	}

	.release-notes summary::after {
		content: '+';
		font-family: var(--font-display);
		font-size: 1.25rem;
		color: var(--aqua);
		flex-shrink: 0;
	}

	.release-notes[open] summary::after {
		content: '−';
	}

	.release-notes-body {
		margin-top: 0.85rem;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		color: var(--ink-muted);
		font-size: var(--text-body);
		line-height: 1.65;
		word-break: keep-all;
	}

	.release-notes-body p {
		margin: 0;
	}

	.faq-block {
		padding-top: 1rem;
		border-top: 1px solid var(--line);
	}

	.faq-block h3 {
		font-family: var(--font-display);
		font-size: var(--text-h2);
		color: var(--ink);
		margin-bottom: 1rem;
	}

	.faq-list {
		display: flex;
		flex-direction: column;
	}

	.faq-item {
		border-bottom: 1px solid var(--line);
	}

	.faq-item summary {
		list-style: none;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding-block: 1.15rem;
		font-size: var(--text-body);
		font-weight: 700;
		color: var(--ink);
		cursor: pointer;
	}

	.faq-item summary::-webkit-details-marker {
		display: none;
	}

	.faq-item summary::after {
		content: '+';
		font-family: var(--font-display);
		font-size: 1.35rem;
		color: var(--aqua);
		flex-shrink: 0;
	}

	.faq-item[open] summary::after {
		content: '−';
	}

	.faq-item p {
		padding-bottom: 1.25rem;
		color: var(--ink-muted);
		font-size: var(--text-body);
		max-width: 68ch;
	}

	/* Closing Band */
	.closing-band {
		padding-top: 0;
	}

	.closing-panel {
		position: relative;
		border-radius: var(--radius-xl);
		overflow: hidden;
		background-color: var(--bg-sky);
		border: 1px solid var(--line);
		padding: clamp(2.5rem, 6vw, 4.25rem) clamp(1.5rem, 4vw, 3rem);
		text-align: center;
	}

	.closing-bg {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}

	.closing-bg img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		opacity: 0.2;
	}

	.closing-content {
		position: relative;
		z-index: 2;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
		max-width: 640px;
		margin-inline: auto;
	}

	.closing-content p {
		color: var(--ink);
		font-size: var(--text-body);
	}

	.closing-content .cta-primary {
		margin-top: 0.5rem;
	}

	.closing-meta {
		color: var(--ink-muted) !important;
		font-size: var(--text-sm) !important;
	}

	/* Footer */
	.site-footer {
		padding-block: 2.5rem 3rem;
		border-top: 1px solid var(--line);
		background-color: var(--bg);
	}

	.footer-inner {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 1.5rem;
	}

	.footer-brand {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		max-width: 46ch;
	}

	.footer-brand p {
		font-size: var(--text-sm);
		color: var(--ink-muted);
	}

	.footer-links {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.75rem 1.25rem;
		font-size: var(--text-sm);
		color: var(--ink-muted);
	}

	.footer-links button {
		min-height: 44px;
		padding: 0 0.25rem;
		border: 0;
		background: transparent;
		font-weight: 700;
		color: var(--ink);
		text-decoration: underline;
		text-underline-offset: 4px;
		text-decoration-color: var(--line-strong);
		transition: color 150ms var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.footer-links button:hover {
			color: var(--aqua);
		}
	}

	/* Download confirmation toast (Sonner-style interruptible entrance) */
	.toast {
		position: fixed;
		right: 1.25rem;
		bottom: 1.25rem;
		z-index: 50;
		max-width: min(calc(100vw - 2.5rem), 420px);
		padding: 1rem 1.15rem;
		border-radius: var(--radius-lg);
		background-color: var(--ink);
		color: #fffbf0;
		box-shadow: 0 18px 40px rgba(34, 24, 16, 0.28);
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		opacity: 1;
		transform: translateY(0);
		transition:
			transform 320ms var(--ease-drawer),
			opacity 240ms var(--ease-out);
	}

	@starting-style {
		.toast {
			opacity: 0;
			transform: translateY(100%);
		}
	}

	.toast p {
		font-size: var(--text-sm);
		line-height: 1.5;
	}

	.toast-actions {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.toast-guide,
	.toast-close {
		min-height: 36px;
		padding: 0 0.9rem;
		border: 0;
		border-radius: var(--radius-pill);
		font-size: var(--text-sm);
		font-weight: 700;
		transition: transform 140ms var(--ease-out);
	}

	.toast-guide:active,
	.toast-close:active {
		transform: scale(0.96);
	}

	.toast-guide {
		background-color: var(--honey);
		color: var(--ink);
	}

	.toast-close {
		background-color: rgba(255, 255, 255, 0.14);
		color: #ffffff;
	}

	/* Responsive breakpoints */
	@media (max-width: 960px) {
		.dict-grid,
		.adventure-split,
		.stats-split,
		.parents-grid {
			grid-template-columns: 1fr;
		}

		.install-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.parents-art {
			aspect-ratio: 16 / 10;
			max-height: 360px;
		}
	}

	@media (max-width: 680px) {
		.nav-desktop {
			display: none;
		}

		.hero-actions {
			width: 100%;
			flex-direction: column;
		}

		.hero-actions .cta-primary {
			width: 100%;
		}

		.screen-battle {
			margin-top: 1rem;
		}

		.level-list li {
			grid-template-columns: 1fr;
			gap: 0.15rem;
		}

		.install-grid {
			grid-template-columns: 1fr;
		}

		.closing-content .cta-primary {
			width: 100%;
		}
	}
</style>
