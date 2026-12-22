import { env } from '$env/dynamic/public';
import syncedLatest from '$lib/content/latest.json';

/**
 * android-app/release.sh가 생성하고 앱(WebAppUpdateChecker.kt)이 직접 읽는
 * `static/latest.json`과 100% 동일한 스키마입니다. (docs/17-app-release.md)
 */
export interface LatestReleaseJson {
	versionCode: number;
	versionName: string;
	releasedAt?: string;
	notes?: string[];
	file?: string;
	sizeBytes?: number;
	sha256?: string;
	certSha256?: string;
	minSdk?: number;
	downloadUrl?: string;
}

export interface AppReleaseConfig {
	appName: string;
	appNameEn: string;
	version: string;
	versionCode: number;
	minSdk: number;
	minAndroid: string;
	apkFileName: string;
	apkUrl: string;
	apkSizeBytes: number;
	apkSizeLabel: string;
	updatedAt: string;
	releaseNotes: string[];
	apiBaseUrl: string;
}

const DEFAULT_GITHUB_REPO = 'fixpl/wordy-web';

const ANDROID_API_MAP: Record<number, string> = {
	24: 'Android 7.0',
	26: 'Android 8.0',
	28: 'Android 9.0',
	29: 'Android 10',
	30: 'Android 11',
	31: 'Android 12',
	33: 'Android 13',
	34: 'Android 14',
	35: 'Android 15'
};

function formatSizeLabel(sizeBytes: number): string {
	if (!sizeBytes || sizeBytes <= 0) return '사전·음성 내장';
	const mb = Math.round(sizeBytes / (1024 * 1024));
	return `약 ${mb}MB (사전·음성 내장)`;
}

function resolveApkUrl(version: string, fileName: string, jsonDownloadUrl?: string): string {
	const explicitUrl = env.PUBLIC_APK_URL?.trim();
	if (explicitUrl) return explicitUrl;

	if (jsonDownloadUrl?.trim()) return jsonDownloadUrl.trim();

	// 기본 저장소(fixpl/wordy-web) 또는 PUBLIC_GITHUB_REPO 기준으로 릴리즈 직링크 자동 생성
	const githubRepo = (env.PUBLIC_GITHUB_REPO?.trim() || DEFAULT_GITHUB_REPO).replace(
		/^\/+|\/+$/g,
		''
	);
	const tagPrefix = env.PUBLIC_GITHUB_TAG_PREFIX?.trim() ?? 'v';
	return `https://github.com/${githubRepo}/releases/download/${tagPrefix}${version}/${fileName}`;
}

function toReleaseConfig(raw: LatestReleaseJson): AppReleaseConfig {
	const version = env.PUBLIC_APP_VERSION?.trim() || raw.versionName;
	const apkFileName = env.PUBLIC_APK_FILENAME?.trim() || raw.file || `Wordy-${version}.apk`;
	const apkSizeBytes = raw.sizeBytes ?? 0;
	const apkSizeLabel = env.PUBLIC_APK_SIZE_LABEL?.trim() || formatSizeLabel(apkSizeBytes);
	const minSdk = raw.minSdk ?? 26;
	const minAndroid = `${ANDROID_API_MAP[minSdk] ?? `Android API ${minSdk}`} 이상`;
	const apiBaseUrl = env.PUBLIC_API_BASE_URL?.trim().replace(/\/+$/, '') || '';

	return {
		appName: '워디',
		appNameEn: 'Wordy',
		version,
		versionCode: raw.versionCode,
		minSdk,
		minAndroid,
		apkFileName,
		apkUrl: resolveApkUrl(version, apkFileName, raw.downloadUrl),
		apkSizeBytes,
		apkSizeLabel,
		updatedAt: raw.releasedAt || '',
		releaseNotes: Array.isArray(raw.notes) ? raw.notes : [],
		apiBaseUrl
	};
}

/**
 * 빌드 시점에 `latest.json`으로 초기값을 채워 SSR/정적 첫 화면이 즉시 표시됩니다.
 */
export function getReleaseConfig(): AppReleaseConfig {
	return toReleaseConfig(syncedLatest as LatestReleaseJson);
}

/**
 * 배포 후 `/latest.json`(또는 추후 site/backend)이 교체되면 프론트 재빌드 없이도 최신 버전이 반영됩니다.
 */
export async function fetchLatestRelease(fallback: AppReleaseConfig): Promise<AppReleaseConfig> {
	if (typeof window === 'undefined') return fallback;

	const endpoint = fallback.apiBaseUrl
		? `${fallback.apiBaseUrl}/api/releases/latest`
		: '/latest.json';

	try {
		const res = await fetch(endpoint, {
			headers: { Accept: 'application/json' },
			cache: 'no-cache'
		});
		if (!res.ok) return fallback;
		const remote = (await res.json()) as LatestReleaseJson;
		if (!remote.versionName || typeof remote.versionCode !== 'number') return fallback;
		return toReleaseConfig(remote);
	} catch {
		return fallback;
	}
}

/**
 * PUBLIC_API_BASE_URL이 설정되어 있을 때만 다운로드 클릭 통계를 비차단 방식으로 기록합니다.
 */
export function recordDownloadClick(source: 'hero' | 'nav' | 'bottom' | 'modal'): void {
	if (typeof window === 'undefined') return;
	const { apiBaseUrl, version } = getReleaseConfig();
	if (!apiBaseUrl) return;

	const payload = JSON.stringify({
		event: 'apk_download_click',
		source,
		version,
		platform: /android/i.test(navigator.userAgent) ? 'android' : 'other',
		timestamp: new Date().toISOString()
	});

	const endpoint = `${apiBaseUrl}/api/events/download`;
	try {
		if (navigator.sendBeacon) {
			const blob = new Blob([payload], { type: 'application/json' });
			navigator.sendBeacon(endpoint, blob);
		} else {
			void fetch(endpoint, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: payload,
				keepalive: true
			});
		}
	} catch {
		// 통계 전송 실패가 APK 다운로드를 방해하면 안 됩니다.
	}
}
