<script lang="ts">
	const effectiveDate = '2026년 12월 31일';
	const contactEmail = 'support@fixpl.net';
</script>

<svelte:head>
	<title>개인정보처리방침 | 워디 (Wordy)</title>
	<meta
		name="description"
		content="워디(Wordy) 안드로이드 앱의 개인정보처리방침 안내입니다. 워디는 회원가입과 개인정보 수집 없이 오프라인으로 동작하는 영어 사전 학습 앱입니다."
	/>
	<link rel="canonical" href="https://wordy.fixpl.net/privacy" />
</svelte:head>

<div class="privacy-shell">
	<header class="privacy-top">
		<a href="/" class="back-link">← 워디 소개 페이지로 돌아가기</a>
		<span class="badge">Wordy · com.fixpl.wordy</span>
	</header>

	<main class="privacy-card">
		<h1>개인정보처리방침</h1>
		<p class="meta">시행일: {effectiveDate} · 운영자: 픽플 (FIXPL)</p>

		<p class="lead">
			픽플(FIXPL, 이하 "회사")이 제공하는 <strong>워디(Wordy, 패키지명: com.fixpl.wordy)</strong>는
			초등·중등 학습자와 보호자가 안심하고 사용할 수 있도록 설계된 무료 오프라인 영어 사전 및 학습
			앱입니다. 회사는 「개인정보 보호법」 및 Google Play 가족 정책을 포함한 관련 법령을 준수하며,
			이용자의 개인정보를 수집하거나 외부 서버로 전송하지 않습니다.
		</p>

		<section>
			<h2>1. 수집하는 개인정보 항목</h2>
			<p>
				워디 앱은 <strong>어떠한 개인정보도 수집하지 않습니다.</strong>
			</p>
			<ul>
				<li>회원가입, 로그인, 본인인증 절차가 없으며 이름·이메일·전화번호·계정 정보를 수집하지 않습니다.</li>
				<li>
					앱 안에서 입력하는 닉네임(학습자 호칭), 검색 기록, 단어장, 퀴즈 성적, 출석 기록, 펫 성장 및 방
					꾸미기 데이터는 모두 <strong>이용자의 기기 내부 저장소에만 보관</strong>되며 회사나 제3자의
					서버로 전송되지 않습니다.
				</li>
				<li>광고 SDK, 행동 분석·추적 도구(Analytics), 광고 ID(AD_ID), 인앱 결제 모듈을 포함하지 않습니다.</li>
			</ul>
		</section>

		<section>
			<h2>2. 기기 권한 사용 안내</h2>
			<p>워디 앱(Google Play 배포 버전)은 학습 기능 제공을 위해 최소한의 기기 권한만 사용합니다.</p>
			<ul>
				<li>
					<strong>알림(POST_NOTIFICATIONS, 선택)</strong>: 이용자가 설정에서 매일 학습 알림을 직접 켠
					경우에만 지정된 시각에 기기 내부에서 로컬 알림을 표시합니다.
				</li>
				<li>
					<strong>재부팅 시 알림 복원(RECEIVE_BOOT_COMPLETED)</strong>: 기기가 다시 켜진 뒤에도 설정해 둔
					학습 알림 일정을 유지하기 위해 사용합니다.
				</li>
				<li>
					<strong>진동(VIBRATE)</strong>: 퀴즈 정답·오답 및 펫 상호작용 시 선택적인 촉각 피드백을
					제공합니다.
				</li>
				<li>위치, 카메라, 마이크, 연락처, 사진/미디어, 통화 기록 등 민감한 기기 권한은 요구하지 않습니다.</li>
			</ul>
		</section>

		<section>
			<h2>3. 개인정보의 제3자 제공 및 처리 위탁</h2>
			<p>
				워디 앱은 개인정보를 수집하지 않으므로 제3자에게 개인정보를 제공하거나 처리를 위탁하지 않습니다.
				사전 데이터베이스와 발음 오디오가 앱 안에 내장되어 있어 네트워크 연결 없이도 모든 핵심 학습 기능을
				이용할 수 있습니다.
			</p>
		</section>

		<section>
			<h2>4. 아동의 개인정보 보호</h2>
			<p>
				워디는 만 13세 미만 아동을 포함한 전 연령 학습자가 안전하게 이용할 수 있는 교육 앱입니다. 아동의
				개인정보를 수집·저장·공유하지 않으며, 앱 내 광고나 외부 상업적 링크, 유료 결제를 제공하지 않습니다.
			</p>
		</section>

		<section>
			<h2>5. 로컬 데이터의 보관 및 삭제 방법</h2>
			<p>
				모든 학습 기록과 펫 데이터는 이용자 기기 내부에만 저장됩니다. 기기에서 워디 앱을 삭제하거나
				안드로이드 설정에서 앱 데이터를 지우면 저장된 모든 기록이 즉시 삭제됩니다.
			</p>
		</section>

		<section>
			<h2>6. 개인정보 보호 책임자 및 문의처</h2>
			<p>
				워디 앱의 개인정보 보호와 관련한 문의 사항은 아래 연락처로 보내 주시면 신속히 답변드리겠습니다.
			</p>
			<ul>
				<li>운영자: 픽플 (FIXPL)</li>
				<li>이메일: <a href={`mailto:${contactEmail}`}>{contactEmail}</a></li>
				<li>웹사이트: <a href="https://wordy.fixpl.net">https://wordy.fixpl.net</a></li>
			</ul>
		</section>

		<hr class="divider" />

		<section class="en-summary" lang="en">
			<h2>Privacy Policy Summary (English)</h2>
			<p>
				<strong>Wordy (com.fixpl.wordy)</strong>, developed by <strong>FIXPL</strong>, is a free,
				offline-first English dictionary and vocabulary learning app designed for learners of all ages,
				including children.
			</p>
			<ul>
				<li>
					<strong>No Data Collection:</strong> Wordy does not require sign-in and does not collect, store on
					external servers, or share any personal information or device identifiers.
				</li>
				<li>
					<strong>On-Device Only:</strong> Nicknames, vocabulary lists, quiz scores, study history, and 3D
					companion progress stay strictly on the user's device. Deleting the app removes all local data.
				</li>
				<li>
					<strong>No Ads or Tracking:</strong> Wordy contains no advertisements, no in-app purchases, and no
					third-party analytics or ad tracking SDKs.
				</li>
				<li>
					<strong>Permissions:</strong> Optional notification permission is used solely for local study
					reminders enabled by the user.
				</li>
				<li>
					<strong>Contact:</strong> <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
				</li>
			</ul>
		</section>
	</main>
</div>

<style>
	.privacy-shell {
		max-width: 780px;
		margin: 0 auto;
		padding: clamp(1.5rem, 4vw, 3rem) var(--gutter) 4rem;
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.privacy-top {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
	}

	.back-link {
		color: var(--aqua-ink);
		font-weight: 700;
		text-decoration: none;
		padding: 0.45rem 0.9rem;
		border-radius: var(--radius-pill);
		background-color: var(--aqua-soft);
	}

	.back-link:hover {
		background-color: #c2eaf2;
	}

	.badge {
		font-size: var(--text-sm);
		color: var(--ink-muted);
		padding: 0.35rem 0.8rem;
		border: 1px solid var(--line);
		border-radius: var(--radius-pill);
		background-color: var(--surface);
	}

	.privacy-card {
		background-color: var(--surface);
		border: 1px solid var(--line);
		border-radius: var(--radius-xl);
		padding: clamp(1.5rem, 4vw, 2.75rem);
		box-shadow: var(--shadow-soft);
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	h1 {
		font-family: var(--font-display);
		font-size: clamp(1.75rem, 3.5vw, 2.35rem);
		line-height: 1.2;
		margin: 0;
		color: var(--ink);
	}

	.meta {
		margin: -0.75rem 0 0;
		font-size: var(--text-sm);
		color: var(--ink-muted);
	}

	.lead {
		margin: 0;
		color: var(--ink);
		background-color: var(--bg-warm);
		border: 1px solid var(--line);
		border-radius: var(--radius-lg);
		padding: 1.1rem 1.25rem;
	}

	section {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}

	h2 {
		font-size: 1.15rem;
		font-weight: 700;
		margin: 0;
		color: var(--ink);
	}

	p {
		margin: 0;
		color: var(--ink-muted);
	}

	ul {
		margin: 0;
		padding-left: 1.3rem;
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		color: var(--ink-muted);
	}

	a {
		color: var(--aqua);
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.divider {
		border: 0;
		border-top: 1px solid var(--line);
		margin: 0.5rem 0;
	}

	.en-summary {
		word-break: normal;
	}
</style>
